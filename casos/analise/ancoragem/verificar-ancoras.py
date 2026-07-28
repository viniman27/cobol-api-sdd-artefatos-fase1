#!/usr/bin/env python3
"""
Verificador de ancoragem — condição de gate do Stage 3 (Legacy Evidence).

Motivação (ver `casos/analise/baseline-rq2/resultados.md`): no braço de comparação de
RQ2, o executor sem pipeline afirmou um comportamento do legado que o código não
apresenta, e essa afirmação atravessou até o contrato. O Stage 3 exige que toda
evidência resolva para uma âncora `arquivo:linha`, mas até aqui a exigência era
verificada por inspeção humana. Este script a torna uma condição de gate mecânica.

O que verifica, para cada evidência `E-n` de um artefato de Legacy Evidence:

  A1. a evidência declara ao menos uma âncora no formato `arquivo:linha` ou
      `arquivo:inicio-fim`;
  A2. o arquivo referenciado existe no diretório do legado congelado;
  A3. o intervalo de linhas está dentro dos limites do arquivo;
  A4. a citação entre crases, quando reconhecível como código, ocorre no intervalo
      indicado. **Não bloqueia o gate**: artefatos legitimamente condensam trechos
      (`LINKAGE PASSED-OPERATION PIC X(6)` para duas linhas do fonte), e exigir
      literalidade produziria falso positivo. Reportado como aviso para inspeção.

O que NÃO verifica: se a interpretação da evidência é correta. Ancoragem é condição
necessária, não suficiente — o julgamento semântico permanece humano, no gate.

Uso:
    python3 verificar-ancoras.py <spec-de-evidencia.md> <dir-legacy-cobol> [--json saida.json]

Código de saída: 0 se todas as evidências passam; 1 caso contrário (falha o gate).
"""

import argparse
import json
import os
import re
import sys

# `E-12` no início de linha, item de lista ou célula de tabela.
RE_EVIDENCIA = re.compile(r"(?:^|\|\s*|[-*]\s+|\*\*)\s*(E-\d+)\b")
# `arquivo.cob:12` ou `arquivo.cbl:12-30`
RE_ANCORA = re.compile(r"\b([A-Za-z0-9_.\-]+\.(?:cob|cbl|cpy|CBL|COB|CPY)):(\d+)(?:-(\d+))?\b")
# Âncora com arquivo implícito pelo contexto: `:69` ou `:71-78`
RE_ANCORA_CURTA = re.compile(r"`:(\d+)(?:-(\d+))?`")
# Menção a arquivo sem linha: estabelece o contexto corrente do documento
RE_ARQUIVO = re.compile(r"`?\b([A-Za-z0-9_.\-]+\.(?:cob|cbl|cpy|CBL|COB|CPY))\b`?")
# Citação literal entre crases
RE_CITACAO = re.compile(r"`([^`\n]{4,})`")


def blocos_por_evidencia(texto):
    """Fatia o documento em blocos, um por evidência E-n, com o arquivo de contexto.

    Artefatos podem declarar o arquivo uma vez (no cabeçalho ou na primeira âncora
    da seção) e usar âncoras curtas `:69` nas linhas seguintes. O contexto corrente
    é o último arquivo mencionado antes do bloco.
    """
    marcas = [(m.start(), m.group(1)) for m in RE_EVIDENCIA.finditer(texto)]
    if not marcas:
        return {}
    blocos = {}
    for i, (pos, eid) in enumerate(marcas):
        fim = marcas[i + 1][0] if i + 1 < len(marcas) else len(texto)
        anteriores = RE_ARQUIVO.findall(texto[:fim])
        contexto = anteriores[-1] if anteriores else None
        if eid in blocos:
            blocos[eid] = (blocos[eid][0] + texto[pos:fim], blocos[eid][1] or contexto)
        else:
            blocos[eid] = (texto[pos:fim], contexto)
    return blocos


def carregar_fontes(dir_legado):
    fontes = {}
    for raiz, _, arquivos in os.walk(dir_legado):
        for nome in arquivos:
            if nome.lower().endswith((".cob", ".cbl", ".cpy")):
                caminho = os.path.join(raiz, nome)
                with open(caminho, encoding="utf-8", errors="replace") as fh:
                    fontes[nome] = fh.read().split("\n")
    return fontes


def verificar(spec_path, dir_legado):
    texto = open(spec_path, encoding="utf-8").read()
    fontes = carregar_fontes(dir_legado)
    blocos = blocos_por_evidencia(texto)

    resultados = []
    for eid, (bloco, contexto) in sorted(blocos.items(), key=lambda kv: int(kv[0].split("-")[1])):
        falhas, avisos = [], []
        ancoras = list(RE_ANCORA.findall(bloco))
        # Âncoras curtas herdam o arquivo do contexto da seção.
        if contexto:
            ancoras += [(contexto, i, f) for i, f in RE_ANCORA_CURTA.findall(bloco)]

        if not ancoras:
            falhas.append("A1: nenhuma âncora arquivo:linha declarada")
        trechos = []
        for arquivo, ini, fim in ancoras:
            ini_i = int(ini)
            fim_i = int(fim) if fim else ini_i
            if arquivo not in fontes:
                falhas.append(f"A2: arquivo inexistente no legado congelado ({arquivo})")
                continue
            total = len(fontes[arquivo])
            if ini_i < 1 or fim_i > total or ini_i > fim_i:
                falhas.append(
                    f"A3: intervalo fora dos limites ({arquivo}:{ini_i}-{fim_i}; o arquivo tem {total} linhas)"
                )
                continue
            trechos.append(re.sub(r"\s+", " ", "\n".join(fontes[arquivo][ini_i - 1:fim_i]).lower()))

        # A4: a citação precisa ocorrer em ALGUM dos intervalos da evidência.
        uniao = " || ".join(trechos)
        if uniao:
            for cit in RE_CITACAO.findall(bloco):
                alvo = re.sub(r"\s+", " ", cit.strip().lower())
                if alvo.startswith(":"):
                    continue  # é âncora curta, não citação de código
                if not re.search(r"\b(pic|compute|move|call|accept|perform|value|linkage)\b", alvo):
                    continue  # prosa ou identificador solto: fora do escopo de A4
                if alvo not in uniao:
                    avisos.append(f"A4: citação não literal nos intervalos (possível condensação): `{cit[:52]}`")

        resultados.append({
            "evidencia": eid,
            "ancoras": [f"{a}:{i}" + (f"-{f}" if f else "") for a, i, f in ancoras],
            "falhas": falhas,
            "avisos": avisos,
            "ok": not falhas,
        })
    return resultados


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("spec")
    ap.add_argument("legado")
    ap.add_argument("--json", dest="json_out")
    args = ap.parse_args()

    resultados = verificar(args.spec, args.legado)
    if not resultados:
        print("NENHUMA evidência E-n encontrada no artefato. Gate NÃO satisfeito.")
        return 1

    ok = [r for r in resultados if r["ok"]]
    ruins = [r for r in resultados if not r["ok"]]

    print(f"Artefato : {args.spec}")
    print(f"Legado   : {args.legado}")
    print(f"Evidências verificadas: {len(resultados)}\n")

    for r in resultados:
        marca = "ok  " if r["ok"] else "FALHA"
        print(f"  [{marca}] {r['evidencia']:6} {', '.join(r['ancoras']) or '(sem âncora)'}")
        for f in r["falhas"]:
            print(f"           -> {f}")
        for a in r.get("avisos", []):
            print(f"           .. {a}")

    n_avisos = sum(len(r.get("avisos", [])) for r in resultados)
    print(f"\nAncoradas: {len(ok)}/{len(resultados)}   avisos A4 (não bloqueiam): {n_avisos}")
    if args.json_out:
        json.dump(resultados, open(args.json_out, "w", encoding="utf-8"),
                  indent=2, ensure_ascii=False)
        print(f"JSON: {args.json_out}")

    if ruins:
        print(f"\nGATE NÃO SATISFEITO: {len(ruins)} evidência(s) sem ancoragem verificável.")
        return 1
    print("\nGATE SATISFEITO: toda evidência resolve para âncora existente e válida.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
