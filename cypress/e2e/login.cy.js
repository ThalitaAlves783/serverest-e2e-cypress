describe("Login", () => {
  it("exibe o formulário de login", () => {
    cy.visit("/login");

    cy.get('[data-testid="email"]').should("be.visible");
    cy.get('[data-testid="senha"]').should("be.visible");
    cy.get('[data-testid="entrar"]').should("be.visible");
  });

  it("faz login com um usuário administrador", () => {
    const usuario = {
      nome: "Admin E2E",
      email: `admin.${Date.now()}@e2e.qa.com.br`,
      password: "teste123",
      administrador: "true",
    };

    cy.request("POST", "https://serverest.dev/usuarios", usuario);

    cy.visit("/login");
    cy.get('[data-testid="email"]').type(usuario.email);
    cy.get('[data-testid="senha"]').type(usuario.password);
    cy.get('[data-testid="entrar"]').click();

    cy.url().should("include", "admin/home");
    cy.contains("Este é seu sistema para administrar seu ecommerce.").should("be.visible");
  });
});
