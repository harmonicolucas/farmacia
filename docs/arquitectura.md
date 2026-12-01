# Arquitectura

| Pasta | Papel |
| --- | --- |
| `src/dominio/datas.js` | Diferenca em dias entre duas datas ISO. |
| `src/dados/medicamentos.js` | Lote de exemplo. Nao e um inventario real. |
| `src/dominio/estoque.js` | Estado, venda, pesquisa e ordenacao por validade. |
| `web` | Lista ordenada pela validade quando a pesquisa esta vazia. |
| `test` | Regras de venda no Node. |

A venda recusa dois estados: `esgotado` e `expirado`. `a-expirar` ainda pode ser vendido. O aviso existe para o balcao ver o prazo, nao para bloquear.

O stock muda no objecto em memoria. Nao ha ficheiro de movimentos.
