describe("Produtos", () => {
  let produtoId;
  let token;

  // Limpeza: apaga o produto criado, mesmo que o teste tenha falhado
  after(() => {
    if (!produtoId) return;

    cy.request({
      method: "DELETE",
      url: `https://serverest.dev/produtos/${produtoId}`,
      headers: { Authorization: token },
    }).then((resposta) => {
      expect(resposta.status).to.eq(200);
      expect(resposta.body.message).to.eq("Registro excluído com sucesso");
    });
  });

  it("admin cadastra produto e ele aparece na listagem", () => {
    const produto = {
      nome: `ProdutoE2E-${Date.now()}`,
      preco: "150",
      descricao: "Produto criado pelo teste E2E",
      quantidade: "10",
    };

    // Arrange
    cy.loginAdmin().then((tokenAdmin) => {
      token = tokenAdmin;
    });

    // Act
    cy.visit("/admin/cadastrarprodutos");
    cy.get('[data-testid="nome"]').type(produto.nome);
    cy.get('[data-testid="preco"]').type(produto.preco);
    cy.get('[data-testid="descricao"]').type(produto.descricao);
    cy.get('[data-testid="quantity"]').type(produto.quantidade);
    cy.get('[data-testid="cadastarProdutos"]').click();

    // Assert 1: a tela
    cy.url().should("include", "listarprodutos");
    cy.contains(produto.nome).should("be.visible");

    // Assert 2: o back
    cy.request("GET", `https://serverest.dev/produtos?nome=${produto.nome}`).then((resposta) => {
      expect(resposta.body.quantidade).to.eq(1);
      expect(resposta.body.produtos[0].preco).to.eq(150);
      produtoId = resposta.body.produtos[0]._id;
    });
  });

});
