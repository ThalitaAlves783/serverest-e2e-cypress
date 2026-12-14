Cypress.Commands.add("loginAdmin", () => {
  const admin = {
    nome: "Admin Produtos",
    email: `admin.${Date.now()}@e2e.qa.com.br`,
    password: "teste123",
    administrador: "true",
  };

  cy.request("POST", "https://serverest.dev/usuarios", admin);

  cy.visit("/login");
  cy.get('[data-testid="email"]').type(admin.email);
  cy.get('[data-testid="senha"]').type(admin.password);
  cy.get('[data-testid="entrar"]').click();
  cy.url().should("include", "admin/home");
});
