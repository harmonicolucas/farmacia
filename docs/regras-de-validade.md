# Regras de validade

A data de referencia entra como `AAAA-MM-DD`. A pagina usa o dia local do browser.

| Estado | Condicao |
| --- | --- |
| esgotado | stock menor ou igual a zero. Ganha a outros estados. |
| expirado | stock positivo e validade anterior a hoje. |
| a-expirar | faltam 0 a 30 dias, inclusive. |
| ok | faltam mais de 30 dias. |

Ordenacao de prateleira: validade mais antiga primeiro. A pesquisa por nome substitui essa ordem enquanto houver texto.

Uma venda de uma unidade pode fazer o estado passar de `ok` para `esgotado` se era a ultima caixa.
