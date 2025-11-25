# Regras de Negócio - API de Cadastro de Usuários

## 1. Autenticação e Autorização

### RN-001: Login Obrigatório
- **Descrição**: Usuários precisam se autenticar fornecendo email e senha válidos
- **Critério de Aceitação**: 
  - Login com credenciais válidas retorna token JWT
  - Login com credenciais inválidas retorna 401 Unauthorized
  - Token permite acesso a endpoints protegidos

### RN-002: Proteção de Endpoints
- **Descrição**: Endpoints de edição e exclusão requerem autenticação via token Bearer
- **Critério de Aceitação**:
  - PUT /api/users/:id requer token
  - DELETE /api/users/:id requer token
  - GET endpoints são públicos
  - POST /api/users (criação) é público

## 2. Criação de Usuário

### RN-003: Campos Obrigatórios
- **Descrição**: Criação de usuário requer todos os campos especificados
- **Campos Obrigatórios**: name, email, password, role, salary
- **Critério de Aceitação**:
  - Criação com todos campos válidos retorna 201 Created
  - Criação faltando campo obrigatório retorna 400 Bad Request

### RN-004: Validação de Email Único
- **Descrição**: Email deve ser único no sistema
- **Critério de Aceitação**:
  - Criação com email novo retorna 201
  - Criação com email duplicado retorna 400 Bad Request

### RN-005: Validação de Email
- **Descrição**: Email deve estar em formato válido
- **Critério de Aceitação**:
  - Email sem @ retorna 400
  - Email sem domínio retorna 400
  - Email válido é aceito

### RN-006: Validação de Senha Mínima
- **Descrição**: Senha deve ter mínimo 8 caracteres
- **Critério de Aceitação**:
  - Senha com 7 caracteres retorna 400
  - Senha com 8+ caracteres é aceita

### RN-007: Salário Válido
- **Descrição**: Salário deve ser número positivo
- **Critério de Aceitação**:
  - Salário negativo retorna 400
  - Salário zero retorna 400 ou aceita (depende regra)
  - Salário positivo é aceito

## 3. Leitura/Busca de Usuários

### RN-008: Listagem de Usuários
- **Descrição**: Endpoint GET retorna todos os usuários cadastrados
- **Critério de Aceitação**:
  - GET /api/users retorna array JSON com código 200
  - Array contém todos os usuários

### RN-009: Busca por ID
- **Descrição**: Buscar usuário por ID específico
- **Critério de Aceitação**:
  - ID existente retorna usuário com 200
  - ID inexistente retorna 404 Not Found

### RN-010: Busca por Nome
- **Descrição**: Buscar usuários por nome (parcial ou completo)
- **Critério de Aceitação**:
  - Busca com termo válido retorna usuários correspondentes com 200
  - Busca sem parâmetro name retorna 400 Bad Request
  - Busca sem resultados retorna array vazio com 200

## 4. Atualização de Usuário

### RN-011: Edição de Usuário Existente
- **Descrição**: Usuário autenticado pode editar um usuário
- **Critério de Aceitação**:
  - Edição com token válido e ID existente retorna 200
  - Edição sem token retorna 401
  - Edição de ID inexistente retorna 404

### RN-012: Atualização de Email Único
- **Descrição**: Email atualizado não pode ser duplicado
- **Critério de Aceitação**:
  - Atualizar para email novo retorna 200
  - Atualizar para email já usado retorna 400

### RN-013: Atualização Parcial/Completa
- **Descrição**: Permitir atualização de campos específicos do usuário
- **Critério de Aceitação**:
  - Atualizar name, email, role, salary é permitido
  - Atualizar password é permitido

## 5. Exclusão de Usuário

### RN-014: Exclusão de Usuário
- **Descrição**: Usuário autenticado pode deletar um usuário
- **Critério de Aceitação**:
  - Exclusão com token válido e ID existente retorna 200
  - Exclusão sem token retorna 401
  - Exclusão de ID inexistente retorna 404

### RN-015: Exclusão Permanente
- **Descrição**: Usuário deletado não pode ser recuperado
- **Critério de Aceitação**:
  - Após deletar, GET do ID retorna 404
  - Email liberado pode ser usado novamente

## 6. Validação de Dados

### RN-016: Valores Nulos
- **Descrição**: Campos obrigatórios não podem ser null
- **Critério de Aceitação**:
  - name null retorna 400
  - email null retorna 400
  - password null retorna 400

### RN-017: Valores Vazios
- **Descrição**: Campos obrigatórios não podem estar vazios
- **Critério de Aceitação**:
  - name vazio ("") retorna 400
  - email vazio retorna 400
  - password vazio retorna 400

---

## Técnicas de Teste Utilizadas

### 1. Particionamento de Equivalência
- **Dados Válidos**: Valores que seguem as regras (email válido, senha 8+ caracteres)
- **Dados Inválidos**: Valores que violam as regras (email inválido, senha curta)
- **Valores Limite**: Mínimos e máximos (senha com exatamente 8 caracteres)

### 2. Análise de Valor Limite
- Email válido vs email sem domínio
- Senha com 7 caracteres vs 8 caracteres
- Salário 0 vs salário positivo
- ID 0 vs ID válido

### 3. Tabela de Decisão
Aplicada para validação de login:

| Email | Senha | Status |
|-------|-------|--------|
| Válido | Válida | 200 - Login OK |
| Válido | Inválida | 401 - Falha |
| Inválido | Qualquer | 401 - Falha |
| Vazio | Qualquer | 400/401 - Falha |

---

## Casos de Teste em Gherkin

### Feature: Autenticação de Usuário
```gherkin
Funcionalidade: Autenticação de Usuário
  Como um usuário
  Quero me autenticar na API
  Para acessar endpoints protegidos

  Cenário: Login com sucesso
    Dado que existe um usuário cadastrado com email "usuario@teste.com" e senha "senha123456"
    Quando faço login com email "usuario@teste.com" e senha "senha123456"
    Então recebo status 200
    E recebo um token JWT válido

  Cenário: Login com email inválido
    Quando faço login com email "invalido@teste.com" e senha "senha123456"
    Então recebo status 401
    E não recebo token

  Cenário: Login com senha incorreta
    Dado que existe um usuário cadastrado com email "usuario@teste.com" e senha "senha123456"
    Quando faço login com email "usuario@teste.com" e senha "senhaerrada"
    Então recebo status 401

  Cenário: Login com email vazio
    Quando faço login com email "" e senha "senha123456"
    Então recebo status 400 ou 401

  Cenário: Login com senha vazia
    Quando faço login com email "usuario@teste.com" e senha ""
    Então recebo status 400 ou 401
```

### Feature: Criação de Usuário
```gherkin
Funcionalidade: Criação de Usuário
  Como o sistema
  Quero validar dados ao criar usuário
  Para garantir integridade dos dados

  Cenário: Criar usuário com sucesso
    Quando crio um usuário com dados válidos
    Então recebo status 201
    E o usuário é armazenado no sistema

  Cenário: Criar usuário com email duplicado
    Dado que existe um usuário com email "duplicado@teste.com"
    Quando crio um novo usuário com email "duplicado@teste.com"
    Então recebo status 400
    E o usuário não é criado

  Cenário: Criar usuário com email inválido
    Quando crio um usuário com email "emailinvalido"
    Então recebo status 400

  Cenário: Criar usuário com email sem domínio
    Quando crio um usuário com email "usuario@"
    Então recebo status 400

  Cenário: Criar usuário com senha curta
    Quando crio um usuário com senha "123456" (6 caracteres)
    Então recebo status 400

  Cenário: Criar usuário com senha mínima válida
    Quando crio um usuário com senha "12345678" (8 caracteres)
    Então recebo status 201

  Cenário: Criar usuário faltando campo obrigatório
    Quando crio um usuário sem o campo "name"
    Então recebo status 400

  Cenário: Criar usuário com name null
    Quando crio um usuário com name: null
    Então recebo status 400

  Cenário: Criar usuário com name vazio
    Quando crio um usuário com name: ""
    Então recebo status 400

  Cenário: Criar usuário com salário negativo
    Quando crio um usuário com salary: -1000
    Então recebo status 400

  Cenário: Criar usuário com salário zero
    Quando crio um usuário com salary: 0
    Então recebo status 400 ou 201 (depende implementação)
```

### Feature: Busca de Usuários
```gherkin
Funcionalidade: Busca de Usuários
  Como cliente da API
  Quero buscar usuários por diferentes critérios
  Para localizar informações específicas

  Cenário: Listar todos os usuários com sucesso
    Quando faço requisição GET para listar usuários
    Então recebo status 200
    E recebo um array de usuários

  Cenário: Buscar usuário por ID existente
    Dado que existe um usuário com ID 1
    Quando busco usuário por ID 1
    Então recebo status 200
    E recebo os dados do usuário

  Cenário: Buscar usuário por ID inexistente
    Quando busco usuário por ID 99999
    Então recebo status 404

  Cenário: Buscar usuário por ID zero
    Quando busco usuário por ID 0
    Então recebo status 404 ou 400

  Cenário: Buscar usuário por nome completo
    Dado que existe um usuário com nome "João Silva"
    Quando busco por nome "João Silva"
    Então recebo status 200
    E recebo usuário com nome "João Silva"

  Cenário: Buscar usuário por nome parcial
    Dado que existe um usuário com nome "João Silva"
    Quando busco por nome "João"
    Então recebo status 200
    E recebo usuário contendo "João"

  Cenário: Buscar usuário sem termo de busca
    Quando busco por nome vazio
    Então recebo status 400

  Cenário: Buscar usuário sem resultado
    Quando busco por nome "NomeQueNaoExiste"
    Então recebo status 200
    E recebo array vazio
```

### Feature: Atualização de Usuário
```gherkin
Funcionalidade: Atualização de Usuário
  Como usuário autenticado
  Quero atualizar dados de um usuário
  Para manter informações atualizadas

  Cenário: Atualizar usuário com autenticação válida
    Dado que tenho um token válido de autenticação
    E existe um usuário com ID 1
    Quando atualizo o usuário ID 1 com dados válidos
    Então recebo status 200
    E os dados são atualizados

  Cenário: Atualizar usuário sem autenticação
    Dado que não tenho token de autenticação
    Quando atualizo um usuário
    Então recebo status 401

  Cenário: Atualizar usuário inexistente
    Dado que tenho um token válido
    Quando atualizo usuário com ID 99999
    Então recebo status 404

  Cenário: Atualizar email para valor duplicado
    Dado que tenho um token válido
    E existe usuário A com email "email1@teste.com"
    E existe usuário B com email "email2@teste.com"
    Quando atualizo usuário B para email "email1@teste.com"
    Então recebo status 400

  Cenário: Atualizar email para valor único
    Dado que tenho um token válido
    E existe um usuário com ID 1
    Quando atualizo email para "novoemail@teste.com"
    Então recebo status 200

  Cenário: Atualizar múltiplos campos simultaneamente
    Dado que tenho um token válido
    E existe um usuário com ID 1
    Quando atualizo name, email, role e salary
    Então recebo status 200
    E todos os campos são atualizados
```

### Feature: Exclusão de Usuário
```gherkin
Funcionalidade: Exclusão de Usuário
  Como usuário autenticado
  Quero deletar um usuário
  Para remover registros do sistema

  Cenário: Deletar usuário com autenticação válida
    Dado que tenho um token válido de autenticação
    E existe um usuário com ID 1
    Quando deleto o usuário com ID 1
    Então recebo status 200
    E o usuário é removido

  Cenário: Deletar usuário sem autenticação
    Dado que não tenho token de autenticação
    Quando deleto um usuário
    Então recebo status 401

  Cenário: Deletar usuário inexistente
    Dado que tenho um token válido
    Quando deleto usuário com ID 99999
    Então recebo status 404

  Cenário: Verificar usuário após exclusão
    Dado que tenho um token válido
    E deleto um usuário
    Quando busco esse usuário pelo ID
    Então recebo status 404

  Cenário: Reutilizar email após exclusão
    Dado que tenho um token válido
    E deletei um usuário com email "email@teste.com"
    Quando crio novo usuário com email "email@teste.com"
    Então recebo status 201
    E o novo usuário é criado
```

---

## Mapa de Testes por Categoria

### Testes de Criação (POST /api/users)
- RN-003: Campos obrigatórios (5 testes)
- RN-004: Email único (2 testes)
- RN-005: Email válido (3 testes)
- RN-006: Senha mínima (2 testes)
- RN-007: Salário válido (2 testes)
- RN-016: Valores nulos (3 testes)
- RN-017: Valores vazios (3 testes)
**Total: ~20 testes**

### Testes de Autenticação (POST /api/users/login)
- RN-001: Login obrigatório (5 testes)
- RN-002: Proteção endpoints (verificação com testes de edição/exclusão)
**Total: ~5 testes**

### Testes de Leitura (GET endpoints)
- RN-008: Listagem (2 testes)
- RN-009: Busca por ID (3 testes)
- RN-010: Busca por nome (5 testes)
**Total: ~10 testes**

### Testes de Atualização (PUT /api/users/:id)
- RN-011: Edição (3 testes)
- RN-012: Email único (2 testes)
- RN-013: Atualização campos (3 testes)
**Total: ~8 testes**

### Testes de Exclusão (DELETE /api/users/:id)
- RN-014: Exclusão (3 testes)
- RN-015: Exclusão permanente (2 testes)
**Total: ~5 testes**

---

**Total de Casos de Teste: ~48 casos**
