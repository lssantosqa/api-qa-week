/**
 * Testes da Funcionalidade de Criação de Usuário
 * Feature: Criação de Usuário
 */

const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../../src/app');
const GeradorDadosFixture = require('../fixtures/GeradorDadosFixture');

chai.use(chaiHttp);
const expect = chai.expect;

describe('Criação de Usuário', () => {
  // RN-003: Campos Obrigatórios
  describe('RN-003: Campos Obrigatórios', () => {
    it('CT-009: Criar usuário com todos os campos válidos - Deve retornar 201', async () => {
      const usuarioValido = GeradorDadosFixture.gerarUsuarioValido();

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuarioValido);

      expect(resposta).to.have.status(201);
      expect(resposta.body).to.have.property('id');
      expect(resposta.body.name).to.equal(usuarioValido.name);
      expect(resposta.body.email).to.equal(usuarioValido.email);
    });

    it('CT-010: Criar usuário sem campo name - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      delete usuario.name;

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });

    it('CT-011: Criar usuário sem campo email - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      delete usuario.email;

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });

    it('CT-012: Criar usuário sem campo password - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      delete usuario.password;

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });

    it('CT-013: Criar usuário sem campo role - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      delete usuario.role;

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });

    it('CT-014: Criar usuário sem campo salary - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      delete usuario.salary;

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });
  });

  // RN-004: Validação de Email Único
  describe('RN-004: Validação de Email Único', () => {
    it('CT-015: Criar usuário com email novo - Deve retornar 201', async () => {
      const usuarioValido = GeradorDadosFixture.gerarUsuarioValido();

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuarioValido);

      expect(resposta).to.have.status(201);
    });

    it('CT-016: Criar usuário com email duplicado - Deve retornar 400', async () => {
      const usuario1 = GeradorDadosFixture.gerarUsuarioValido();

      // Primeiro usuário
      await chai
        .request(app)
        .post('/api/users')
        .send(usuario1);

      // Segundo usuário com mesmo email
      const usuario2 = GeradorDadosFixture.gerarUsuarioValido();
      usuario2.email = usuario1.email;

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario2);

      expect(resposta).to.have.status(400);
    });
  });

  // RN-005: Validação de Email
  describe('RN-005: Validação de Email', () => {
    it('CT-017: Criar usuário com email inválido (sem @) - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.email = 'emailsemarroba.com';

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });

    it('CT-018: Criar usuário com email inválido (sem domínio) - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.email = 'usuario@';

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });

    it('CT-019: Criar usuário com email formato válido - Deve retornar 201', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.email = `teste_${Date.now()}@exemplo.com.br`;

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(201);
    });
  });

  // RN-006: Validação de Senha Mínima
  describe('RN-006: Validação de Senha Mínima', () => {
    it('CT-020: Criar usuário com senha de 7 caracteres - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.password = '1234567';

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });

    it('CT-021: Criar usuário com senha de 8 caracteres - Deve retornar 201', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.password = '12345678';

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(201);
    });

    it('CT-022: Criar usuário com senha de 12 caracteres - Deve retornar 201', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.password = '123456789012';

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(201);
    });
  });

  // RN-007: Validação de Salário
  describe('RN-007: Validação de Salário', () => {
    it('CT-023: Criar usuário com salário positivo válido - Deve retornar 201', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.salary = 5000;

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(201);
    });

    it('CT-024: Criar usuário com salário negativo - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.salary = -1000;

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });

    it('CT-025: Criar usuário com salário zero - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.salary = 0;

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });
  });

  // RN-016: Valores Nulos
  describe('RN-016: Valores Nulos', () => {
    it('CT-026: Criar usuário com name nulo - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.name = null;

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });

    it('CT-027: Criar usuário com email nulo - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.email = null;

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });

    it('CT-028: Criar usuário com password nulo - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.password = null;

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });
  });

  // RN-017: Valores Vazios
  describe('RN-017: Valores Vazios', () => {
    it('CT-029: Criar usuário com name vazio - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.name = '';

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });

    it('CT-030: Criar usuário com email vazio - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.email = '';

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });

    it('CT-031: Criar usuário com password vazio - Deve retornar 400', async () => {
      const usuario = GeradorDadosFixture.gerarUsuarioValido();
      usuario.password = '';

      const resposta = await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      expect(resposta).to.have.status(400);
    });
  });
});
