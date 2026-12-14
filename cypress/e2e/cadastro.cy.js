describe("Cadastro de usuário", () => {

  it("cadastra administrador pela tela e confirma via API", () => {
    const usuario = {
      nome: "Cadastro Pela Tela",
      email: `cadastro.${Date.now()}@e2e.qa.com.br`,
      password: "teste123",
    };

    // Act: cadastro pela interface
    cy.visit("/cadastrarusuarios");
    cy.get('[data-testid="nome"]').type(usuario.nome);
    cy.get('[data-testid="email"]').type(usuario.email);
    cy.get('[data-testid="password"]').type(usuario.password);
    cy.get('[data-testid="checkbox"]').check();
    cy.get('[data-testid="cadastrar"]').click();
    cy.contains("Cadastro realizado com sucesso").should("be.visible");

    // Assert 1: a tela reagiu
    cy.url({ timeout: 10000 }).should("include", "admin/home");

    // Assert 2: o back gravou de verdade
    cy.request("GET", `https://serverest.dev/usuarios?email=${usuario.email}`).then((resposta) => {
      expect(resposta.status).to.eq(200);
      expect(resposta.body.quantidade).to.eq(1);
      expect(resposta.body.usuarios[0].nome).to.eq(usuario.nome);
      expect(resposta.body.usuarios[0].administrador).to.eq("true");
    });
  });

});
