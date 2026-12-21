# Testes E2E · ServeRest 🧪

[![Teste E2E Cypress](https://github.com/ThalitaAlves783/serverest-e2e-cypress/actions/workflows/cypress.yml/badge.svg)](https://github.com/ThalitaAlves783/serverest-e2e-cypress/actions/workflows/cypress.yml)

Testes end-to-end do front-end da [ServeRest](https://front.serverest.dev) com **Cypress**.

O diferencial deste projeto: ele testa o **mesmo sistema** do meu projeto [serverest-api-tests](https://github.com/ThalitaAlves783/serverest-api-tests), agora pela **interface**, e combina as duas camadas. Os dados de teste são **criados pela API** e o comportamento é **verificado pela tela**, deixando os testes mais rápidos e estáveis.

Sou analista de QA certificada **ISTQB® CTFL v4.0**, em transição para automação de testes.

## Cenários

| Funcionalidade | Cenário | Situação |
|---|---|---|
| Login | Exibe o formulário de login | ✅ Automatizado |
| Login | Login com usuário administrador (usuário criado via API) | ✅ Automatizado |
| Login | Login com senha inválida (usuário criado via API, senha errada na tela) | ✅ Automatizado |
| Usuários | Cadastro de administrador pela tela, confirmado pela API (GET /usuarios?email=) | ✅ Automatizado |
| Produtos | Admin cadastra produto, ele aparece na listagem e é confirmado pela API | ✅ Automatizado |

## Decisões de teste

- **Seletores estáveis:** os elementos são encontrados por `data-testid`, atributo próprio para testes, que não muda quando o visual da página muda.
- **Preparação pela API:** em vez de clicar em telas para criar o usuário, o teste usa `cy.request` e cadastra direto pela API. A interface é usada só para o que está sendo testado.
- **Dados únicos a cada execução:** e-mails gerados com `Date.now()`, para os testes não dependerem de dados que já existem numa aplicação pública e compartilhada.
- **Verificação em duas camadas:** no cadastro pela tela, o teste não confia só na mensagem de sucesso; consulta a API para confirmar que o usuário foi gravado com os dados certos.
- **Espera ajustada só onde precisa:** o redirecionamento após o cadastro passa dos 4 s padrão do Cypress (o front faz login automático antes). O timeout foi aumentado apenas nessa asserção, depois de confirmar a causa pelas requisições no time travel.
- **Comando customizado `cy.loginAdmin()`:** cria um administrador via API e faz login pela tela. Fica em `cypress/support/commands.js` e evita repetir o mesmo login em todo teste que precisa de admin.
- **Limpeza dos dados de teste:** o produto criado é apagado pela API num bloco `after()`, que roda mesmo se o teste falhar. A limpeza confere a mensagem e não só o status, porque a ServeRest devolve 200 também quando nada é excluído.
- **Integração contínua:** os testes rodam no GitHub Actions a cada push e pull request. Quando algum falha, os prints tirados pelo Cypress são salvos como artefato da execução, para investigar a falha sem precisar reproduzi-la.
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
- [x] Cadastro de usuário pela tela, confirmado pela API
- [x] Cadastro de produto pelo admin
- [x] Testes rodando no GitHub Actions a cada commit

## Contato

**Thalita Alves** · Analista de QA | ISTQB® CTFL v4.0
[LinkedIn](https://www.linkedin.com/in/thalita-alves-qa/) · [GitHub](https://github.com/ThalitaAlves783)
