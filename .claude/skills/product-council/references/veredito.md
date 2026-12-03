# Formato do veredito

Arquivo: `<diretório da rodada>/veredito.md`

```markdown
# Veredito — <pergunta em uma linha>

> **<Recomendação acionável em uma frase.>**
> Confiança: alta | média | baixa · Modo: rápido | completo · Data: AAAA-MM-DD

## Por que
Os 3 a 5 argumentos que mais pesaram, cada um com o agente de origem e a etiqueta.

## Placar do conselho
| Agente | Onda | Posição | Confiança | Ponto central |
|---|---|---|---|---|
(uma linha por agente acionado; "pulado" com motivo para os não acionados)

## Matriz de gap
| Item | Produto CASE | Concorrente A | Concorrente B | Gap | Prioridade |
|---|---|---|---|---|---|
(só quando a pergunta envolve comparação competitiva; valores vindos de pi-concorrencia)

## Business case: 6 dimensões de viabilidade
| Dimensão | Avaliação | Agente(s) | Confiança |
|---|---|---|---|
| Técnica | | mecânica, hidráulica, elétrica, pneumática, arquitetura | |
| Industrial | | industrial | |
| Financeira | | indicadores financeiros, plataforma | |
| Mercado | | mercado, concorrência, regional | |
| Fornecimento | | fornecedores | |
| Qualidade e uso real | | qualidade, telemetria | |

## Horizonte
Curto prazo (0–1 ano), médio (1–3 anos), longo (3–10 anos): o que fazer em cada um, se aplicável.

## Divergências
Onde o conselho não chegou a consenso e qual posição prevaleceu, com o motivo.

## Condições e dados a confirmar
As [HIPÓTESE]s críticas e o dado exato que as confirmaria ou derrubaria.

## Arquivos da rodada
Links para pergunta.md, deliberacao.md e cada pi-*.md.
```
