# Testes E2E · ServeRest 🧪

Testes end-to-end do front-end da [ServeRest](https://front.serverest.dev) com **Cypress**.

O diferencial deste projeto: ele testa o **mesmo sistema** do meu projeto [serverest-api-tests](https://github.com/ThalitaAlves783/serverest-api-tests), agora pela **interface**, e combina as duas camadas. Os dados de teste são **criados pela API** e o comportamento é **verificado pela tela**, deixando os testes mais rápidos e estáveis.

Sou analista de QA certificada **ISTQB® CTFL v4.0**, em transição para automação de testes.

## Cenários

| Funcionalidade | Cenário | Situação |
|---|---|---|
| Login | Exibe o formulário de login | ✅ Automatizado |
| Login | Login com usuário administrador (usuário criado via API) | ✅ Automatizado |
| Login | Login com senha inválida (usuário criado via API, senha errada na tela) | ✅ Automatizado |
| Usuários | Cadastro pela tela, confirmado pela API | 🔜 Próximo |
| Produtos | Admin cadastra produto e ele aparece na listagem | 🔜 Próximo |

## Decisões de teste

- **Seletores estáveis:** os elementos são encontrados por `data-testid`, atributo próprio para testes, que não muda quando o visual da página muda.
- **Preparação pela API:** em vez de clicar em telas para criar o usuário, o teste usa `cy.request` e cadastra direto pela API. A interface é usada só para o que está sendo testado.
- **Dados únicos a cada execução:** e-mails gerados com `Date.now()`, para os testes não dependerem de dados que já existem numa aplicação pública e compartilhada.
- **Arrange → Act → Assert:** cada teste prepara o próprio cenário, executa a ação e verifica o resultado.

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org/) 18 ou superior.

```bash
git clone https://github.com/ThalitaAlves783/serverest-e2e-cypress.git
cd serverest-e2e-cypress
npm install
npm run cy:open   # abre a interface do Cypress
npm test          # roda todos os testes no terminal
```

## Próximos passos

- [x] Configuração do Cypress e primeiro teste
- [x] Login com usuário criado via API
- [x] Login inválido
- [ ] Cadastro de usuário e de produto
- [ ] Testes rodando no GitHub Actions a cada commit

## Contato

**Thalita Alves** · Analista de QA | ISTQB® CTFL v4.0
[LinkedIn](https://www.linkedin.com/in/thalita-alves-qa/) · [GitHub](https://github.com/ThalitaAlves783)
