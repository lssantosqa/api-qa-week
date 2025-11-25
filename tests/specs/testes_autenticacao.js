/**
 * Testes da Funcionalidade de Autenticação
 * Feature: Autenticação de Usuário
 */

const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../../src/app');
const GeradorDadosFixture = require('../fixtures/GeradorDadosFixture');

chai.use(chaiHttp);
const expect = chai.expect;

describe('Autenticação de Usuário', () => {
  let usuarioCadastrado;

  beforeEach(async () => {
    // Criar um usuário para testes de login
    usuarioCadastrado = GeradorDadosFixture.gerarUsuarioValido();
    
    await chai
      .request(app)
      .post('/api/users')
      .send(usuarioCadastrado);
  });

  // RN-001: Login Obrigatório
  describe('RN-001: Login Obrigatório', () => {
    // Caso: Login com email e senha válidos
    it('CT-001: Login com sucesso - Deve retornar 200 e token JWT', async () => {
      const resposta = await chai
        .request(app)
        .post('/api/users/login')
        .send({
          email: usuarioCadastrado.email,
          password: usuarioCadastrado.password
        });

      expect(resposta).to.have.status(200);
      expect(resposta.body).to.have.property('token');
      expect(resposta.body.token).to.be.a('string');
      expect(resposta.body).to.have.property('user');
      expect(resposta.body.user.email).to.equal(usuarioCadastrado.email);
    });

    // Caso: Email válido, senha inválida
    it('CT-002: Login com email válido e senha inválida - Deve retornar 401', async () => {
      const resposta = await chai
        .request(app)
        .post('/api/users/login')
        .send({
          email: usuarioCadastrado.email,
          password: GeradorDadosFixture.gerarSenhaInvalida()
        });

      expect(resposta).to.have.status(401);
      expect(resposta.body).to.not.have.property('token');
    });

    // Caso: Email inválido, senha válida
    it('CT-003: Login com email inválido - Deve retornar 401', async () => {
      const resposta = await chai
        .request(app)
        .post('/api/users/login')
        .send({
          email: 'naoexiste@teste.com',
          password: usuarioCadastrado.password
        });

      expect(resposta).to.have.status(401);
    });

    // Caso: Email vazio
    it('CT-004: Login com email vazio - Deve retornar 400 ou 401', async () => {
      const resposta = await chai
        .request(app)
        .post('/api/users/login')
        .send({
          email: '',
          password: usuarioCadastrado.password
        });

      expect(resposta).to.have.status.oneOf([400, 401]);
    });

    // Caso: Senha vazia
    it('CT-005: Login com senha vazia - Deve retornar 400 ou 401', async () => {
      const resposta = await chai
        .request(app)
        .post('/api/users/login')
        .send({
          email: usuarioCadastrado.email,
          password: ''
        });

      expect(resposta).to.have.status.oneOf([400, 401]);
    });
  });

  // RN-002: Proteção de Endpoints (verificado indiretamente nos testes de PUT e DELETE)
  describe('RN-002: Proteção de Endpoints', () => {
    it('CT-006: Requisição sem token para PUT - Deve retornar 401', async () => {
      const usuarioParaEditar = GeradorDadosFixture.gerarUsuarioValido();
      
      await chai
        .request(app)
        .post('/api/users')
        .send(usuarioParaEditar);

      const resposta = await chai
        .request(app)
        .put(`/api/users/${Math.floor(Math.random() * 1000)}`)
        .send({ name: 'Novo Nome' });

      expect(resposta).to.have.status(401);
    });

    it('CT-007: Requisição sem token para DELETE - Deve retornar 401', async () => {
      const resposta = await chai
        .request(app)
        .delete(`/api/users/${Math.floor(Math.random() * 1000)}`);

      expect(resposta).to.have.status(401);
    });

    it('CT-008: Requisição GET sem token - Deve retornar 200 (público)', async () => {
      const resposta = await chai
        .request(app)
        .get('/api/users');

      expect(resposta).to.have.status(200);
      expect(resposta.body).to.be.an('array');
    });
  });
});
