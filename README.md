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
- **Mocha** e **Chai** (para testes automatizados)
- **Mochawesome** (para relatórios de testes)
- **@faker-js/faker** (para dados aleatórios em testes)

## Como instalar

1. Clone este repositório
```bash
git clone https://github.com/seu-usuario/user-api.git
cd user-api
```

2. Instale as dependências
```bash
npm install
```

## Como executar

Para iniciar o servidor em modo de desenvolvimento:
```bash
npm run dev
```

Para iniciar o servidor em modo de produção:
```bash
npm start
```

O servidor será iniciado na porta 3000 por padrão. Você pode alterar isso definindo a variável de ambiente PORT.

## Documentação da API

A documentação completa da API está disponível através do Swagger UI:
http://localhost:3000/api-docs

## Usuário administrador padrão

A API já vem com um usuário administrador cadastrado:
- Email: admqa@dotgroup.com.br
- Senha: !Qa54321

## Endpoints

### Usuários
- GET /api/users - Lista todos os usuários
- GET /api/users/:id - Busca um usuário pelo ID
- GET /api/users/search?name=termo - Busca usuários pelo nome
- POST /api/users - Cria um novo usuário
- PUT /api/users/:id - Atualiza um usuário existente (requer autenticação)
- DELETE /api/users/:id - Exclui um usuário (requer autenticação)

### Autenticação
- POST /api/users/login - Efetua login e retorna um token JWT

## Modelo de dados

Usuário:
```json
{
  "id": 1,
  "name": "Nome do Usuário",
  "email": "usuario@exemplo.com",
  "role": "Desenvolvedor",
  "salary": 5000
}
```

## Testes Automatizados

### Executar Testes
```bash
# Testes com reporter spec (saída no terminal)
npm test

# Testes com relatório HTML Mochawesome
npm run test:report
```

O relatório HTML será gerado em `relatórios/relatorio.html`

### Documentação dos Testes

Para documentação completa dos testes automatizados, consulte:
- **TESTES_README.md** - Guia técnico dos testes (como rodar, estrutura, fixtures)
- **REGRAS_DE_NEGOCIO.md** - Regras de negócio e casos de teste em Gherkin
- **IMPLEMENTACAO_RESUMO.md** - Resumo do que foi implementado

### Características dos Testes

✅ **57 casos de teste** cobrindo todos os endpoints CRUD  
✅ **Testes independentes** - cada teste cria seus próprios dados  
✅ **Dados aleatórios** - usando @faker-js/faker para massa de dados  
✅ **Autenticação automática** - helpers para login em testes protegidos  
✅ **Relatórios visuais** - Mochawesome gera HTML profissional  
✅ **Técnicas de teste** - Particionamento de equivalência, análise de limite, tabela de decisão  

### Estrutura de Testes

```
tests/
├── setup.js                              # Configuração inicial
├── fixtures/
│   └── GeradorDadosFixture.js           # Gerador de dados aleatórios
├── helpers/
│   └── HelperAutenticacao.js            # Helpers de autenticação
└── specs/
    ├── testes_autenticacao.js            # 8 testes
    ├── testes_criacao_usuario.js         # 23 testes
    ├── testes_busca_usuario.js           # 11 testes
    ├── testes_atualizacao_usuario.js     # 9 testes
    └── testes_exclusao_usuario.js        # 6 testes
```

### Cobertura de Testes

- **Autenticação**: Login, proteção de endpoints, validação de token
- **Criação**: Campos obrigatórios, validação de email, senha e salário
- **Busca**: Listagem, busca por ID e busca por nome
- **Atualização**: Edição com autenticação, email único, múltiplos campos
- **Exclusão**: Remoção de usuários, exclusão permanente, reutilização de email
