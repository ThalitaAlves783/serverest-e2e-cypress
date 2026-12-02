describe("Login", () => {
  it("exibe o formulário de login", () => {
    cy.visit("/login");

    cy.get('[data-testid="email"]').should("be.visible");
    cy.get('[data-testid="senha"]').should("be.visible");
    cy.get('[data-testid="entrar"]').should("be.visible");
  });
});
