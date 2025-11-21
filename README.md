# API REST de Cadastro de Usuários

Esta API permite o gerenciamento de usuários, com operações de cadastro, leitura, atualização e exclusão, além de autenticação via JWT.

## Tecnologias utilizadas

- Node.js
- Express
- JWT (JSON Web Token)
- bcryptjs (para hash de senhas)
- express-validator (para validação de dados)
- node-cache (para armazenamento de tokens)
- swagger-jsdoc e swagger-ui-express (para documentação da API)
- Jest e SuperTest (para testes)

## Como instalar

1. Clone este repositório
```bash
git clone https://github.com/seu-usuario/user-api.git
cd user-api

Instale as dependências
npm install
Como executarPara iniciar o servidor em modo de desenvolvimento:npm run dev
Para iniciar o servidor em modo de produção:npm start
O servidor será iniciado na porta 3000 por padrão. Você pode alterar isso definindo a variável de ambiente PORT.Documentação da APIA documentação completa da API está disponível através do Swagger UI:http://localhost:3000/api-docsUsuário administrador padrãoA API já vem com um usuário administrador cadastrado:
Email: admqa@dotgroup.com.br
Senha: !Qa54321
EndpointsUsuários
GET /api/users - Lista todos os usuários
GET /api/users/:id - Busca um usuário pelo ID
GET /api/users/search?name=termo - Busca usuários pelo nome
POST /api/users - Cria um novo usuário
PUT /api/users/:id - Atualiza um usuário existente (requer autenticação)
DELETE /api/users/:id - Exclui um usuário (requer autenticação)
Autenticação
POST /api/users/login - Efetua login e retorna um token JWT
Modelo de dadosUsuário{
  "id": 1,
  "name": "Nome do Usuário",
  "email": "usuario@exemplo.com",
  "role": "Desenvolvedor",
  "salary": 5000
}
TestesPara executar os testes:npm test
