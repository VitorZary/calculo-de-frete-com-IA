# Simulador de Frete

Aplicação front-end para simular o preço de uma entrega a partir da região de destino, do peso da encomenda e da modalidade de entrega. O projeto usa Node.js para servir os arquivos estáticos e Cypress para os testes automatizados de ponta a ponta.

## Requisitos

- Node.js 22.16.0 ou compatível.
- Google Chrome instalado para abrir ou executar os testes Cypress nos scripts configurados.

## Regras de cálculo

- **Sul e Sudeste:** frete base de R$ 10,00.
- **Centro-Oeste:** frete base de R$ 15,00.
- **Norte e Nordeste:** frete base de R$ 20,00.
- **Peso:** até 5 kg, inclusive, não há adicional. Acima de 5 kg, são cobrados R$ 2,00 por quilo excedente.
- **Entrega normal:** modalidade padrão, sem adicional de velocidade.
- **Entrega expressa:** acréscimo de 50% sobre o subtotal (frete base mais adicional por peso).

O simulador apresenta o valor total e o detalhamento do cálculo. O peso informado deve ser maior que zero.

## Como executar a aplicação

No terminal, na pasta do projeto, instale as dependências e inicie o servidor:

```bash
npm install
npm start
```

Abra [http://localhost:3000](http://localhost:3000) no navegador. Para encerrar o servidor, use `Ctrl+C` no terminal em que ele está rodando.

## Como executar os testes Cypress

Os testes usam o Chrome e cobrem as 12 combinações da tabela de decisão: três faixas de frete base, duas classes de peso e duas modalidades de entrega. Eles verificam o valor total e os componentes do cálculo. Os casos e resultados esperados estão documentados em [`cypress/tabela-de-decisao.md`](cypress/tabela-de-decisao.md), e os testes ficam em [`cypress/e2e/frete-decision-table.cy.js`](cypress/e2e/frete-decision-table.cy.js).

Primeiro, deixe a aplicação rodando em um terminal:

```bash
npm start
```

Em outro terminal, na pasta do projeto, escolha uma das formas de executar os testes:

```bash
# Abrir a interface do Cypress no Chrome
npm run cy:open:chrome

# Executar os testes no Chrome em modo headless
npm run cy:run:chrome
```

O Google Chrome precisa estar instalado e disponível para o Cypress. Os scripts de teste utilizam o servidor em `http://localhost:3000`; mantenha `npm start` rodando durante a execução.

## Prompt usado para criar a aplicação

> O projeto será um simulador de frete, entradas: o usuário que quiser usar o cálculo de frete terá que informar a quantidade de quilos do frete que vai ser realizado, informar também qual a região: Sul, Sudeste, Centro-Oeste, Norte, Nordeste e também vai ter que informar o tipo de entrega: que vai ser normal ou expressa.
>
> Também será colocadas algumas regras na aplicação: o frete vai depender da região, Sul e Sudeste será R$10,00, Centro-Oeste R$15,00 Norte ou Nordeste R$20,00. E então haverá um adicional por peso, até 5kg não tem adicional de peso, acima de 5kg: R$ 2,00 por quilo excedente. Também vai ter a opção do tipo de entrega: normal(valor padrão), expressa: acréscimo de 50% sobre o valor total.
>
> Essa aplicação deve ser front-end e rodar com o Nodejs e o layout fica a seu critério.
