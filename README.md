# Teste Técnico – Analista de Testes

## Sobre

Esse projeto foi desenvolvido como parte do teste técnico para a vaga de Analista de Testes.

Escolhi o site SauceDemo porque ele possui fluxos simples e bons cenários para automação, principalmente login e finalização de compra.

A ideia foi criar uma automação simples, organizada e fácil de entender.

---

# História do Usuário

## Login

Como usuário do sistema,  
quero realizar login na plataforma,  
para acessar os produtos disponíveis.

---

## Compra

Como usuário autenticado,  
quero adicionar um produto ao carrinho e finalizar a compra,  
para concluir meu pedido com sucesso.

---

# Critérios de Aceite

## Login

- O usuário deve conseguir realizar login com dados válidos.
- Após o login, o sistema deve direcionar para a página de produtos.
- O sistema deve exibir erro para login inválido.

---

## Compra

- O usuário deve conseguir adicionar produto ao carrinho.
- O usuário deve conseguir finalizar a compra.
- O sistema deve exibir mensagem de sucesso ao finalizar o pedido.

---

# Casos de Teste

## CT01 – Login com sucesso

### Passos
1. Acessar o site
2. Informar usuário e senha válidos
3. Clicar em login

### Resultado esperado
Usuário acessa a página de produtos.

---

## CT02 – Finalizar compra

### Passos
1. Realizar login
2. Adicionar produto ao carrinho
3. Preencher checkout
4. Finalizar compra

### Resultado esperado
Sistema exibe mensagem de sucesso.

---

# Estimativa

| Atividade | Tempo |
|---|---|
| Levantamento dos cenários | 30 min |
| Escrita dos casos de teste | 1h |
| Desenvolvimento da automação | 2h |
| Configuração da pipeline | 30 min |
| Revisão final | 30 min |

Tempo total estimado: 4h30

---

# Tecnologias utilizadas

- Cypress
- Javascript
- Node.js
- Github Actions

---

# Como executar

Instalar dependências:

```bash
npm install
```

Executar Cypress:

```bash
npx cypress open
```