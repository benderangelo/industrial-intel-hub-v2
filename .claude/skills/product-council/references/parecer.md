# Formato do parecer de um agente

Arquivo: `<diretório da rodada>/pi-<slug>.md`

```markdown
# Parecer — <Agente> (onda N)

## Resumo para o orquestrador
- **Posição:** FAVORÁVEL | CONTRÁRIO | CONDICIONAL | NÃO APLICÁVEL
- **Conclusão em uma frase:** ...
- **Confiança:** alta | média | baixa — motivo em meia linha
- **3 pontos principais:** (cada um com etiqueta [DADO]/[INFERÊNCIA]/[HIPÓTESE])
- **Premissa da qual a conclusão depende:** ...
- **Pergunta para outro agente (opcional):** `pi-<slug>`: ...

## Análise
Responda às perguntas da sua especialidade aplicadas à pergunta da rodada.
Toda afirmação com etiqueta:
- [DADO] `src/data/caseData.ts:123` ou URL (data de acesso)
- [INFERÊNCIA] raciocínio a partir de dados citados
- [HIPÓTESE] sem dado; dê faixa, não número único

## Entregáveis
Os entregáveis do seu papel (tabela, ranking, mapa, estimativa), em markdown.

## Lacunas de dados
O que faltou, e qual dado exato resolveria (fonte e formato).

## Concordâncias e divergências
Com quais pareceres anteriores você concorda ou discorda, e por quê.

## Réplica
(preenchida apenas se o orquestrador pedir na deliberação)
```

Nomes válidos para "Pergunta para outro agente" (use só estes): `pi-produto`, `pi-concorrencia`, `pi-mercado`, `pi-telemetria`, `pi-mecanica`, `pi-hidraulica`, `pi-eletrica-eletronica`, `pi-pneumatica`, `pi-arquitetura-produto`, `pi-qualidade`, `pi-plataforma-desenvolvimento`, `pi-indicadores-financeiros`, `pi-industrial`, `pi-fornecedores`, `pi-regional`, `pi-inovacao`.

Escala de confiança:
- **alta**: conclusão apoiada principalmente em [DADO].
- **média**: mistura de [DADO] e [INFERÊNCIA], nenhuma [HIPÓTESE] crítica.
- **baixa**: a conclusão depende de pelo menos uma [HIPÓTESE].
