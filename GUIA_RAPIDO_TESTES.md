# Guia Rápido de Testes Automatizados - API Usuários

## 🚀 Início Rápido

### 1. Instalar Dependências
```bash
npm install
```

### 2. Executar Testes
```bash
# Opção 1: No terminal (mais rápido)
npm test

# Opção 2: Com relatório HTML (recomendado)
npm run test:report
```

### 3. Visualizar Relatório
Abra o arquivo `relatórios/relatorio.html` no navegador após executar `npm run test:report`

---

## 📋 Estrutura de Testes

```
57 Casos de Teste Total
├── 🔐 Autenticação (8 testes)
│   ├─ Login com sucesso
│   ├─ Login com credenciais inválidas
│   └─ Proteção de endpoints
│
├── ➕ Criação (23 testes)
│   ├─ Campos obrigatórios
│   ├─ Validação email
│   ├─ Validação senha
│   ├─ Validação salário
│   └─ Valores nulos/vazios
│
├── 🔍 Busca (11 testes)
│   ├─ Listar todos
│   ├─ Buscar por ID
│   └─ Buscar por nome
│
├── ✏️ Atualização (9 testes)
│   ├─ Edição com autenticação
│   ├─ Email único
│   └─ Atualizar múltiplos campos
│
└── 🗑️ Exclusão (6 testes)
    ├─ Deletar usuário
    ├─ Exclusão permanente
    └─ Reutilizar email
```

---

## 🎯 Técnicas de Teste Utilizadas

### 1️⃣ Particionamento de Equivalência
**Divide dados em classes:**
- ✓ Válidos: email com @, senha ≥8 caracteres
- ✗ Inválidos: email sem @, senha <8 caracteres
- ⚠️ Limites: valores mínimos e máximos

### 2️⃣ Análise de Valor Limite
**Testa nas bordas:**
- Senha 7 caracteres (inválida) vs 8 (válida)
- Salário 0 (inválido) vs 1 (válido)
- ID 0 (inválido) vs ID > 0 (válido)

### 3️⃣ Tabela de Decisão
**Mapeia combinações de entrada:**

| Email | Senha | Resultado |
|-------|-------|-----------|
| ✓ Válido | ✓ Válida | 200 OK |
| ✓ Válido | ✗ Inválida | 401 Erro |
| ✗ Inválido | Qualquer | 401 Erro |

---

## 🔧 Ferramentas Utilizadas

| Ferramenta | Versão | Função |
|-----------|--------|--------|
| **Mocha** | 10.2.0 | Framework de testes |
| **Chai** | 4.3.10 | Assertions (expect, should) |
| **Chai-HTTP** | 4.4.0 | Testes HTTP REST |
| **@faker-js/faker** | 8.0.2 | Dados aleatórios |
| **Mochawesome** | 7.1.3 | Relatórios HTML |

---

## 💡 Exemplos de Uso

### Exemplo 1: Criar Usuário (Independente)
```javascript
it('Criar usuário com sucesso', async () => {
  // Cada teste gera seus próprios dados
  const usuario = GeradorDadosFixture.gerarUsuarioValido();

  const resposta = await chai
    .request(app)
    .post('/api/users')
    .send(usuario);

  expect(resposta).to.have.status(201);
});
```

### Exemplo 2: Editar com Autenticação (Independente)
```javascript
it('Editar usuário com token válido', async () => {
  // Cada teste cria seu próprio usuário e token
  const { usuario, token } = await HelperAutenticacao
    .criarUsuarioEObterToken();

  const atualizacao = {
    name: GeradorDadosFixture.gerarNome(),
    email: GeradorDadosFixture.gerarEmail()
  };

  const resposta = await chai
    .request(app)
    .put(`/api/users/${usuario.id}`)
    .set('Authorization', `Bearer ${token}`)
    .send(atualizacao);

  expect(resposta).to.have.status(200);
});
```

---

## 📊 Relatório Mochawesome

O Mochawesome gera relatório com:

✅ **Testes aprovados** - Verde  
❌ **Testes falhados** - Vermelho  
⊙ **Testes ignorados** - Amarelo  
⏱️ **Tempo de execução** - Para cada teste  
📈 **Gráficos** - Taxa de sucesso/falha  
🔍 **Detalhes** - Stack trace de erros  

### Locais do Relatório:
```
relatórios/
└── relatorio.html  <- Abrir no navegador
```

---

## 🔑 Características Principais

### ✅ Independência
Cada teste:
- Cria seus próprios dados
- Não depende de outros testes
- Pode rodar em qualquer ordem
- Sem poluição de dados

### ✅ Data-Driven
Todos os testes:
- Geram dados aleatórios
- Email único cada execução
- Melhor cobertura de cenários
- Dados realistas com Faker

### ✅ Autenticação
Testes protegidos:
- `HelperAutenticacao.criarUsuarioEObterToken()`
- Retorna usuário + token em uma chamada
- Token Bearer automatizado
- Cada teste tem seu próprio token

---

## 📝 Documentação Completa

Para mais informações, consulte:

| Arquivo | Conteúdo |
|---------|----------|
| **README.md** | Overview do projeto |
| **TESTES_README.md** | Guia técnico dos testes |
| **REGRAS_DE_NEGOCIO.md** | Regras e casos em Gherkin |
| **IMPLEMENTACAO_RESUMO.md** | O que foi implementado |

---

## 🐛 Troubleshooting

### Testes travando?
```bash
# Aumentar timeout
MOCHA_TIMEOUT=10000 npm test
```

### Erro de módulo não encontrado?
```bash
# Reinstalar dependências
rm -rf node_modules package-lock.json
npm install
```

### Relatório não gerado?
```bash
# Criar diretório relatórios
mkdir -p relatórios

# Executar com force
npm run test:report
```

---

## 📦 Comandos Disponíveis

```bash
npm start               # Inicia servidor (produção)
npm run dev            # Inicia servidor (desenvolvimento com watch)
npm test               # Executa testes (terminal)
npm run test:report    # Executa testes com relatório HTML
npm install            # Instala dependências
npm audit fix          # Corrige vulnerabilidades
```

---

## ✨ Checklist de Implementação

- ✅ 57 casos de teste implementados
- ✅ Dados aleatórios com Faker
- ✅ Testes independentes um do outro
- ✅ Helper de autenticação
- ✅ Fixtures de dados
- ✅ Mochawesome para relatórios
- ✅ Mocha + Chai configurado
- ✅ Todas as regras de negócio testadas
- ✅ Técnicas de teste aplicadas
- ✅ Documentação em português

---

## 🎓 Regras de Negócio Cobertas

| RN | Descrição | Testes | Status |
|----|-----------|--------|--------|
| RN-001 | Login obrigatório | 5 | ✅ |
| RN-002 | Proteção endpoints | 3 | ✅ |
| RN-003 | Campos obrigatórios | 6 | ✅ |
| RN-004 | Email único | 2 | ✅ |
| RN-005 | Email válido | 3 | ✅ |
| RN-006 | Senha mínima 8 | 3 | ✅ |
| RN-007 | Salário válido | 3 | ✅ |
| RN-008 | Listar usuários | 2 | ✅ |
| RN-009 | Buscar por ID | 4 | ✅ |
| RN-010 | Buscar por nome | 5 | ✅ |
| RN-011 | Edição | 4 | ✅ |
| RN-012 | Email único atualização | 2 | ✅ |
| RN-013 | Atualizar campos | 3 | ✅ |
| RN-014 | Exclusão | 4 | ✅ |
| RN-015 | Exclusão permanente | 2 | ✅ |
| RN-016 | Valores nulos | 3 | ✅ |
| RN-017 | Valores vazios | 3 | ✅ |

---

## 🚦 Próximas Execuções

Cada vez que executar:
1. Novos dados aleatórios são gerados
2. Usuários anteriores não interferem
3. Testes passam/falham independentemente
4. Relatório atualizado com novo resultado

```bash
npm run test:report    # Gera novo relatório em relatórios/relatorio.html
```

---

**Última atualização**: Novembro 2025  
**Status**: 🎯 Pronto para Produção  
**Autor**: QA Week
