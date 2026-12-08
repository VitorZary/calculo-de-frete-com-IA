const decisionCases = [
  // Frete base de R$ 10,00: Sul / Sudeste
  { id: 'Sul/Sudeste, até 5 kg, normal', region: 'sul', weight: 5, delivery: 'normal', base: 10, weightCharge: 0, expressCharge: 0, total: 10 },
  { id: 'Sul/Sudeste, até 5 kg, expressa', region: 'sul', weight: 5, delivery: 'expressa', base: 10, weightCharge: 0, expressCharge: 5, total: 15 },
  { id: 'Sul/Sudeste, acima de 5 kg, normal', region: 'sul', weight: 6, delivery: 'normal', base: 10, weightCharge: 2, expressCharge: 0, total: 12 },
  { id: 'Sul/Sudeste, acima de 5 kg, expressa', region: 'sul', weight: 6, delivery: 'expressa', base: 10, weightCharge: 2, expressCharge: 6, total: 18 },

  // Frete base de R$ 15,00: Centro-Oeste
  { id: 'Centro-Oeste, até 5 kg, normal', region: 'centro-oeste', weight: 5, delivery: 'normal', base: 15, weightCharge: 0, expressCharge: 0, total: 15 },
  { id: 'Centro-Oeste, até 5 kg, expressa', region: 'centro-oeste', weight: 5, delivery: 'expressa', base: 15, weightCharge: 0, expressCharge: 7.5, total: 22.5 },
  { id: 'Centro-Oeste, acima de 5 kg, normal', region: 'centro-oeste', weight: 6, delivery: 'normal', base: 15, weightCharge: 2, expressCharge: 0, total: 17 },
  { id: 'Centro-Oeste, acima de 5 kg, expressa', region: 'centro-oeste', weight: 6, delivery: 'expressa', base: 15, weightCharge: 2, expressCharge: 8.5, total: 25.5 },

  // Frete base de R$ 20,00: Norte / Nordeste
  { id: 'Norte/Nordeste, até 5 kg, normal', region: 'norte', weight: 5, delivery: 'normal', base: 20, weightCharge: 0, expressCharge: 0, total: 20 },
  { id: 'Norte/Nordeste, até 5 kg, expressa', region: 'norte', weight: 5, delivery: 'expressa', base: 20, weightCharge: 0, expressCharge: 10, total: 30 },
  { id: 'Norte/Nordeste, acima de 5 kg, normal', region: 'norte', weight: 6, delivery: 'normal', base: 20, weightCharge: 2, expressCharge: 0, total: 22 },
  { id: 'Norte/Nordeste, acima de 5 kg, expressa', region: 'norte', weight: 6, delivery: 'expressa', base: 20, weightCharge: 2, expressCharge: 11, total: 33 },
];

const brl = (value) => new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
}).format(value);

describe('Tabela de decisão do cálculo de frete', () => {
  decisionCases.forEach((testCase) => {
    it(`CT: ${testCase.id}`, () => {
      cy.visit('/');
      cy.get('#weight').type(String(testCase.weight));
      cy.get('#region').select(testCase.region);
      cy.get(`input[name="delivery"][value="${testCase.delivery}"]`).check();
      cy.get('.calculate-button').click();

      cy.get('#result-details').should('be.visible');
      cy.get('#total-value').should('have.text', brl(testCase.total));
      cy.get('#base-value').should('have.text', brl(testCase.base));
      cy.get('#weight-value').should('have.text', brl(testCase.weightCharge));

      if (testCase.delivery === 'expressa') {
        cy.get('#express-row').should('be.visible');
        cy.get('#express-value').should('have.text', brl(testCase.expressCharge));
      } else {
        cy.get('#express-value').should('have.text', brl(testCase.expressCharge));
      }
    });
  });
});
