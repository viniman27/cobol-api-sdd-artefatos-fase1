identification division.
program-id. authGenHarness.

*> Harness de validação (andaime de teste, NÃO faz parte do legado).
*> Análogo ao createAuthCodeTest.cbl que já acompanha o repositório: apenas
*> CHAMA o subprograma createAuthCode NÃO MODIFICADO e emite os códigos gerados,
*> um por linha, para que a camada Node os analise por propriedade (V-1/V-2/V-3).
*>
*> Modos (via variáveis de ambiente):
*>   GEN_MODE = "BURST"  -> chamadas consecutivas sem esperar o relógio avançar
*>                          (mesmo centésimo de segundo -> mesma semente -> colisão A-1)
*>   GEN_MODE = "SPREAD" -> espera o tick do relógio mudar entre chamadas
*>                          (sementes distintas -> códigos variados; alimenta V-1/V-2)
*>   GEN_COUNT = quantidade de códigos a gerar (default 1).

environment division.

data division.
working-storage section.
01 WS-Mode      pic x(8)  value spaces.
01 WS-CountText pic x(9)  value spaces.
01 WS-Count     pic 9(6)  value zero.
01 WS-Index     pic 9(6)  value zero.
01 AuthCode     pic x(6)  value spaces.
01 LastTick     pic 9(8)  value zero.
01 CurrTick     pic 9(8)  value zero.

procedure division.
    accept WS-Mode      from environment "GEN_MODE"
    accept WS-CountText from environment "GEN_COUNT"
    move function numval(WS-CountText) to WS-Count
    if WS-Count = zero
        move 1 to WS-Count
    end-if

    if WS-Mode = "SPREAD"
        accept LastTick from time
    end-if

    perform varying WS-Index from 1 by 1 until WS-Index > WS-Count
        if WS-Mode = "SPREAD"
            perform until CurrTick not equal to LastTick
                accept CurrTick from time
            end-perform
            move CurrTick to LastTick
        end-if
        call "createAuthCode" using by reference AuthCode
        display AuthCode
    end-perform

    stop run
    .
end program authGenHarness.
