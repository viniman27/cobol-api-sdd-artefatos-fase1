#!/usr/bin/env python3
"""
Instrumentação retrospectiva de custo (RQ7) — Fase 1.

Reconstrói o consumo de tokens por caso e por estágio do pipeline a partir do
transcript de sessão do Claude Code (`~/.claude/projects/<slug>/<sessionId>.jsonl`).

LIMITAÇÃO METODOLÓGICA (declarar sempre que os números forem citados):
a atribuição por estágio é uma HEURÍSTICA RETROSPECTIVA baseada nos caminhos de
arquivo tocados pelas chamadas de ferramenta, não instrumentação ao vivo. Um turno
é atribuído ao último (caso, estágio) observado nos caminhos. Turnos anteriores ao
primeiro marcador, ou de trabalho transversal (framework, dissertação), caem em
buckets próprios e não são somados aos estágios.

Uso:
    python3 extrair-custo.py <caminho-do-transcript.jsonl> [--json saida.json]
"""

import json
import sys
import argparse
from collections import defaultdict

# Mapeamento diretório-de-spec -> estágio do pipeline
STAGE_MARKERS = [
    ("pipeline-scope",          "S1 Pipeline Scope"),
    ("capability-selection",    "S2 Capability Selection"),
    ("legacy-evidence",         "S3 Legacy Evidence"),
    ("capability-semantics",    "S4 Capability Semantics"),
    ("canonical-data-boundary", "S5 Canonical Data Boundary"),
    ("api-contract",            "S6 API Contract"),
    ("adapter-behavior",        "S7 Adapter Behavior"),
    ("semantic-validation",     "S8 Semantic Validation"),
    ("operationalization",      "S7-S8 Operacionalização"),
]

# Marcadores de caso. Propositalmente permissivos: durante a execução as pastas
# viviam na raiz do workspace (`payroll/`, `bams/`) e só depois foram movidas para
# `casos/`. Os nomes também aparecem nos diretórios de spec
# (ex.: `capability-semantics-payroll-processing`), o que reforça a atribuição.
CASE_MARKERS = [
    ("monografia",       "(dissertação)"),
    ("account-balance",  "account-balance"),
    ("accounting",       "account-balance"),
    ("payroll",          "payroll"),
    ("bams",             "bams"),
    ("auth-code",        "bams"),
]

USAGE_FIELDS = ("input_tokens", "output_tokens",
                "cache_creation_input_tokens", "cache_read_input_tokens")


def texts_of(msg):
    """Todos os caminhos de arquivo plausíveis citados nas chamadas de ferramenta."""
    out = []
    content = msg.get("content")
    if not isinstance(content, list):
        return out
    for block in content:
        if isinstance(block, dict) and block.get("type") == "tool_use":
            out.append(json.dumps(block.get("input", ""), ensure_ascii=False))
    return out


def _last_match(blob, markers, default):
    """Marcador cuja ÚLTIMA ocorrência está mais à direita no blob.

    Aproxima "caminho tocado mais recentemente" dentro do turno, o que importa
    quando um único turno lê artefatos de vários casos/estágios.
    """
    best_pos, best_name = -1, default
    for marker, name in markers:
        pos = blob.rfind(marker)
        if pos > best_pos:
            best_pos, best_name = pos, name
    return best_name


def classify(blob, cur_case, cur_stage):
    """Atualiza (caso, estágio) correntes a partir dos caminhos de um turno."""
    case = _last_match(blob, CASE_MARKERS, cur_case)
    # A 1a execução (account-balance) rodou no .sdd/ da raiz, antes da pasta casos/.
    if case is None and "/Mestrado com spec/.sdd/" in blob:
        case = "account-balance"
    stage = _last_match(blob, STAGE_MARKERS, cur_stage)
    return case, stage


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("transcript")
    ap.add_argument("--json", dest="json_out")
    args = ap.parse_args()

    by_case = defaultdict(lambda: defaultdict(int))
    by_stage = defaultdict(lambda: defaultdict(int))
    by_case_stage = defaultdict(lambda: defaultdict(int))
    by_model = defaultdict(lambda: defaultdict(int))
    turns = defaultdict(int)
    total = defaultdict(int)
    first_ts = last_ts = None

    cur_case = cur_stage = None

    with open(args.transcript, encoding="utf-8") as fh:
        for line in fh:
            try:
                d = json.loads(line)
            except json.JSONDecodeError:
                continue

            ts = d.get("timestamp")
            if ts:
                first_ts = ts if first_ts is None or ts < first_ts else first_ts
                last_ts = ts if last_ts is None or ts > last_ts else last_ts

            if d.get("type") != "assistant":
                continue
            msg = d.get("message")
            if not isinstance(msg, dict):
                continue

            blob = " ".join(texts_of(msg))
            if blob:
                cur_case, cur_stage = classify(blob, cur_case, cur_stage)

            usage = msg.get("usage") or {}
            model = msg.get("model", "?")
            case = cur_case or "(pré-execução / framework)"
            stage = cur_stage or "(sem marcador)"

            for k in USAGE_FIELDS:
                v = usage.get(k, 0) or 0
                total[k] += v
                by_case[case][k] += v
                by_stage[stage][k] += v
                by_case_stage[(case, stage)][k] += v
                by_model[model][k] += v
            turns[case] += 1

    def row(d):
        billed_in = d["input_tokens"] + d["cache_creation_input_tokens"]
        return (d["input_tokens"], d["cache_creation_input_tokens"],
                d["cache_read_input_tokens"], d["output_tokens"], billed_in)

    def show(title, table, keyfmt=str):
        print(f"\n=== {title} ===")
        print(f"{'':<34}{'in':>11}{'cache_w':>12}{'cache_r':>13}{'out':>11}")
        for k in sorted(table, key=lambda x: -table[x]["output_tokens"]):
            i, cw, cr, o, _ = row(table[k])
            print(f"{keyfmt(k):<34}{i:>11,}{cw:>12,}{cr:>13,}{o:>11,}")

    print(f"Transcript : {args.transcript}")
    print(f"Janela     : {first_ts}  ->  {last_ts}")
    print(f"Turnos assistant contabilizados: {sum(turns.values()):,}")

    show("Por caso", by_case)
    show("Por estágio (todos os casos)", by_stage)
    show("Por modelo", by_model)
    show("Por caso x estágio", by_case_stage, keyfmt=lambda k: f"{k[0]} | {k[1]}")

    i, cw, cr, o, billed = row(total)
    print("\n=== TOTAL ===")
    print(f"  input (não-cache) : {i:,}")
    print(f"  cache write       : {cw:,}")
    print(f"  cache read        : {cr:,}")
    print(f"  output            : {o:,}")
    print(f"  entrada faturável : {billed:,}  (input + cache write)")

    if args.json_out:
        payload = {
            "transcript": args.transcript,
            "janela": {"inicio": first_ts, "fim": last_ts},
            "total": dict(total),
            "por_caso": {k: dict(v) for k, v in by_case.items()},
            "por_estagio": {k: dict(v) for k, v in by_stage.items()},
            "por_modelo": {k: dict(v) for k, v in by_model.items()},
            "por_caso_estagio": {f"{k[0]} | {k[1]}": dict(v)
                                 for k, v in by_case_stage.items()},
        }
        with open(args.json_out, "w", encoding="utf-8") as fh:
            json.dump(payload, fh, indent=2, ensure_ascii=False)
        print(f"\nJSON escrito em {args.json_out}")


if __name__ == "__main__":
    main()
