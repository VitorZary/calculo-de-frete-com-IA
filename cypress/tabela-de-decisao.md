# Tabela de decisão do frete

As entradas correlacionadas geram `3 × 2 × 2 = 12` combinações. Cada combinação abaixo tem um caso automatizado em `e2e/frete-decision-table.cy.js`.

| Caso | Região representativa / frete base | Peso | Entrega | Adicional de peso | Adicional expresso | Total esperado |
| --- | --- | ---: | --- | ---: | ---: | ---: |
| CT01 | Sul / Sudeste — R$ 10,00 | Até 5 kg (5 kg) | Normal | R$ 0,00 | R$ 0,00 | R$ 10,00 |
| CT02 | Sul / Sudeste — R$ 10,00 | Até 5 kg (5 kg) | Expressa | R$ 0,00 | R$ 5,00 | R$ 15,00 |
| CT03 | Sul / Sudeste — R$ 10,00 | Acima de 5 kg (6 kg) | Normal | R$ 2,00 | R$ 0,00 | R$ 12,00 |
| CT04 | Sul / Sudeste — R$ 10,00 | Acima de 5 kg (6 kg) | Expressa | R$ 2,00 | R$ 6,00 | R$ 18,00 |
| CT05 | Centro-Oeste — R$ 15,00 | Até 5 kg (5 kg) | Normal | R$ 0,00 | R$ 0,00 | R$ 15,00 |
| CT06 | Centro-Oeste — R$ 15,00 | Até 5 kg (5 kg) | Expressa | R$ 0,00 | R$ 7,50 | R$ 22,50 |
| CT07 | Centro-Oeste — R$ 15,00 | Acima de 5 kg (6 kg) | Normal | R$ 2,00 | R$ 0,00 | R$ 17,00 |
| CT08 | Centro-Oeste — R$ 15,00 | Acima de 5 kg (6 kg) | Expressa | R$ 2,00 | R$ 8,50 | R$ 25,50 |
| CT09 | Norte / Nordeste — R$ 20,00 | Até 5 kg (5 kg) | Normal | R$ 0,00 | R$ 0,00 | R$ 20,00 |
| CT10 | Norte / Nordeste — R$ 20,00 | Até 5 kg (5 kg) | Expressa | R$ 0,00 | R$ 10,00 | R$ 30,00 |
| CT11 | Norte / Nordeste — R$ 20,00 | Acima de 5 kg (6 kg) | Normal | R$ 2,00 | R$ 0,00 | R$ 22,00 |
| CT12 | Norte / Nordeste — R$ 20,00 | Acima de 5 kg (6 kg) | Expressa | R$ 2,00 | R$ 11,00 | R$ 33,00 |

O frete expresso acrescenta 50% ao subtotal (frete base mais adicional de peso). Sul representa a faixa de R$ 10,00 e Norte representa a faixa de R$ 20,00; as duas regiões dentro de cada faixa compartilham a mesma regra de preço.
