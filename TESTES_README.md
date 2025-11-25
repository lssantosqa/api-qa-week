# Testes Automatizados - API de Cadastro de Usuários

## Visão Geral

Este projeto implementa uma suíte completa de testes automatizados para a API REST de cadastro e gerenciamento de usuários, utilizando **Mocha**, **Chai** e **Mochawesome** para geração de relatórios dinâmicos.

## Estrutura do Projeto

```
tests/
├── setup.js                          # Configuração inicial dos testes
├── fixtures/
│   └── GeradorDadosFixture.js       # Gerador de dados aleatórios para testes
├── helpers/
│   └── HelperAutenticacao.js        # Helpers para autenticação e login
└── specs/
    ├── testes_autenticacao.js        # Testes de login e autenticação
    ├── testes_criacao_usuario.js     # Testes de criação de usuários
    ├── testes_busca_usuario.js       # Testes de busca e listagem
    ├── testes_atualizacao_usuario.js # Testes de atualização
    └── testes_exclusao_usuario.js    # Testes de exclusão

relatórios/                            # Diretório de saída dos relatórios
```

## Dependências

- **mocha**: Framework de testes
- **chai**: Biblioteca de assertions
- **chai-http**: Extensão Chai para testes HTTP
- **@faker-js/faker**: Gerador de dados aleatórios
- **mochawesome**: Reporter visual com HTML

## Instalação

```bash
npm install
```

## Como Executar os Testes

### Testes com Reporter Padrão
```bash
npm test
```

### Testes com Relatório Mochawesome
```bash
npm run test:report
```

O relatório será gerado em `relatórios/relatorio.html`

## Técnicas de Teste Implementadas

### 1. Particionamento de Equivalência
Divide as entradas em classes equivalentes:
- **Dados Válidos**: Email com @, senha ≥ 8 caracteres, salário > 0
- **Dados Inválidos**: Email sem @, senha < 8 caracteres, salário ≤ 0
- **Casos Limite**: Exatamente 8 caracteres na senha, ID zero

### 2. Análise de Valor Limite (Boundary Value Analysis)
Testa valores nos limites das condições:
- Senha com 7 caracteres (inválida) vs 8 caracteres (válida)
- Salário 0 (inválida) vs 1 (válida)
- ID 0 (inválida) vs ID positivo

### 3. Tabela de Decisão
Aplicada para combinações de login:

| Email | Senha | Resultado |
|-------|-------|-----------|
| Válido | Válida | 200 ✓ |
| Válido | Inválida | 401 ✗ |
| Inválido | Qualquer | 401 ✗ |
| Vazio | Qualquer | 400/401 ✗ |

## Dados Aleatórios (Fixtures)

A classe `GeradorDadosFixture` fornece:

- `gerarNome()` - Nome completo aleatório
- `gerarEmail()` - Email único aleatório
- `gerarSenha()` - Senha válida (8+ caracteres)
- `gerarCargo()` - Cargo aleatório
- `gerarSalario()` - Salário entre R$ 1.000 e R$ 20.000
- `gerarUsuarioValido()` - Usuário completo e válido
- `gerarEmailInvalido()` - Email com erro de formato
- `gerarSenhaInvalida()` - Senha curta (< 8 caracteres)
- `gerarSalarioInvalido()` - Salário negativo
- `gerarIdInexistente()` - ID muito alto (improvável de existir)

## Helpers de Autenticação

A classe `HelperAutenticacao` fornece:

- `obterToken(email, password)` - Realiza login e retorna token JWT
- `criarUsuarioEObterToken()` - Cria usuário e retorna usuário + token
- `adicionarAutenticacao(requisicao, token)` - Adiciona header Authorization
- `requisicaoComAutenticacao(token, metodo, endereco)` - Cria requisição autenticada

### Exemplo de Uso

```javascript
const { usuario, token } = await HelperAutenticacao.criarUsuarioEObterToken();

const resposta = await chai
  .request(app)
  .put(`/api/users/${usuario.id}`)
  .set('Authorization', `Bearer ${token}`)
  .send({ name: 'Novo Nome' });
```

## Regras de Negócio Testadas

### Autenticação (RN-001, RN-002)
- ✓ Login com credenciais válidas
- ✓ Login com credenciais inválidas
- ✓ Proteção de endpoints PUT e DELETE
- ✓ Endpoints GET públicos

### Criação (RN-003 a RN-007, RN-016, RN-017)
- ✓ Campos obrigatórios (name, email, password, role, salary)
- ✓ Email único e válido
- ✓ Senha mínima 8 caracteres
- ✓ Salário positivo
- ✓ Valores não nulos
- ✓ Valores não vazios

### Busca (RN-008, RN-009, RN-010)
- ✓ Listar todos os usuários
- ✓ Buscar por ID existente e inexistente
- ✓ Buscar por nome completo e parcial
- ✓ Validação de parâmetros obrigatórios

### Atualização (RN-011, RN-012, RN-013)
- ✓ Edição com autenticação válida
- ✓ Email único na atualização
- ✓ Atualização de campos específicos
- ✓ Proteção contra acesso não autorizado

### Exclusão (RN-014, RN-015)
- ✓ Exclusão com autenticação válida
- ✓ Exclusão permanente (verificação de 404 após delete)
- ✓ Reutilização de email após exclusão
- ✓ Proteção contra acesso não autorizado

## Características dos Testes

### Independência de Testes
Cada teste é **completamente independente**:
- Cria seus próprios dados (usuários, etc.)
- Não reutiliza dados de outros testes
- Não depende de ordem de execução
- Limpa automaticamente após execução

### Dados Data-Driven
Todos os testes utilizam dados aleatórios gerados pelo `GeradorDadosFixture`:
- Email único a cada teste
- Dados variados em execuções diferentes
- Melhor cobertura de cenários

### Relatórios Profissionais
O Mochawesome gera relatórios com:
- ✓ Testes que passaram
- ✗ Testes que falharam
- ⊙ Testes ignorados
- ⏱ Tempo de execução
- 📊 Estatísticas gerais
- 🔍 Stack traces de erros

## Casos de Teste por Categoria

### Autenticação (8 testes)
- CT-001 a CT-008

### Criação (23 testes)
- CT-009 a CT-031

### Busca (11 testes)
- CT-032 a CT-042

### Atualização (9 testes)
- CT-043 a CT-051

### Exclusão (6 testes)
- CT-052 a CT-057

**Total: 57 casos de teste**

## Exemplos de Testes

### Teste Simples - Criação com Sucesso
```javascript
it('CT-009: Criar usuário com todos os campos válidos', async () => {
  const usuarioValido = GeradorDadosFixture.gerarUsuarioValido();

  const resposta = await chai
    .request(app)
    .post('/api/users')
    .send(usuarioValido);

  expect(resposta).to.have.status(201);
  expect(resposta.body.email).to.equal(usuarioValido.email);
});
```

### Teste com Autenticação - Edição de Usuário
```javascript
it('CT-043: Editar usuário com token válido', async () => {
  const { usuario, token } = await HelperAutenticacao
    .criarUsuarioEObterToken();

  const novoNome = GeradorDadosFixture.gerarNome();

  const resposta = await chai
    .request(app)
    .put(`/api/users/${usuario.id}`)
    .set('Authorization', `Bearer ${token}`)
    .send({ name: novoNome, ... });

  expect(resposta).to.have.status(200);
  expect(resposta.body.name).to.equal(novoNome);
});
```

### Teste de Valor Limite - Senha Mínima
```javascript
it('CT-020: Criar com senha 7 caracteres - Retorna 400', async () => {
  const usuario = GeradorDadosFixture.gerarUsuarioValido();
  usuario.password = '1234567'; // Exatamente 7 caracteres

  const resposta = await chai
    .request(app)
    .post('/api/users')
    .send(usuario);

  expect(resposta).to.have.status(400);
});
```

## Configuração de Timeout

Timeout padrão: **5 segundos**

Pode ser alterado em `.mocharc.json`:
```json
{
  "timeout": 10000
}
```

Ou via variável de ambiente:
```bash
MOCHA_TIMEOUT=10000 npm test
```

## Debugging

Para rodar teste específico:
```bash
npx mocha tests/specs/testes_autenticacao.js --require tests/setup.js
```

Para modo verbose:
```bash
npx mocha tests/specs/*.js --require tests/setup.js --reporter tap
```

## Estrutura de Resposta Esperada

### Sucesso - 201 (Criação)
```json
{
  "id": 1,
  "name": "João Silva",
  "email": "joao@exemplo.com",
  "role": "Desenvolvedor",
  "salary": 5000
}
```

### Sucesso - 200 (Login)
```json
{
  "message": "Login realizado com sucesso",
  "user": { ... },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Erro - 401 (Não Autorizado)
```json
{
  "message": "Email ou senha inválidos"
}
```

### Erro - 400 (Dados Inválidos)
```json
{
  "message": "Dados inválidos ou email já em uso"
}
```

## Contribuição

Para adicionar novos testes:

1. Crie arquivo em `tests/specs/testes_*.js`
2. Use `GeradorDadosFixture` para dados aleatórios
3. Use `HelperAutenticacao` para operações autenticadas
4. Siga padrão de nomenclatura: `CT-XXX: Descrição`
5. Execute `npm test` para validar

## Documentação Adicional

Consulte `REGRAS_DE_NEGOCIO.md` para:
- Descrição completa de cada regra de negócio
- Casos de teste em linguagem Gherkin
- Técnicas de teste aplicadas (particionamento, análise de limite, etc.)
- Mapa de cobertura de testes

## Notas Importantes

- ⚠️ Os testes inicializam a API automaticamente
- ⚠️ Dados são isolados por teste (sem persistência entre testes)
- ⚠️ Recomenda-se executar `npm test:report` antes de commits
- ⚠️ Relatórios em `relatórios/relatorio.html` ficam disponíveis após execução

---

**Autor**: QA Week  
**Data**: Novembro 2025  
**Versão**: 1.0.0
