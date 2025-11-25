/**
 * Testes da Funcionalidade de Busca de Usuários
 * Feature: Busca de Usuários
 */

const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../../src/app');
const GeradorDadosFixture = require('../fixtures/GeradorDadosFixture');

chai.use(chaiHttp);
const expect = chai.expect;

describe('Busca de Usuários', () => {
  let usuarioCriado;

  beforeEach(async () => {
    // Criar um usuário para testes de busca
    usuarioCriado = GeradorDadosFixture.gerarUsuarioValido();
    
    const resposta = await chai
      .request(app)
      .post('/api/users')
      .send(usuarioCriado);

    usuarioCriado.id = resposta.body.id;
  });

  // RN-008: Listagem de Usuários
  describe('RN-008: Listagem de Usuários', () => {
    it('CT-032: Listar todos os usuários - Deve retornar 200 com array', async () => {
      const resposta = await chai
        .request(app)
        .get('/api/users');

      expect(resposta).to.have.status(200);
      expect(resposta.body).to.be.an('array');
      expect(resposta.body.length).to.be.greaterThan(0);
    });

    it('CT-033: Listar usuários - Array contém usuário criado', async () => {
      const resposta = await chai
        .request(app)
        .get('/api/users');

      expect(resposta).to.have.status(200);
      const usuarioEncontrado = resposta.body.find(u => u.id === usuarioCriado.id);
      expect(usuarioEncontrado).to.exist;
      expect(usuarioEncontrado.email).to.equal(usuarioCriado.email);
    });
  });

  // RN-009: Busca por ID
  describe('RN-009: Busca por ID', () => {
    it('CT-034: Buscar usuário por ID existente - Deve retornar 200 com usuário', async () => {
      const resposta = await chai
        .request(app)
        .get(`/api/users/${usuarioCriado.id}`);

      expect(resposta).to.have.status(200);
      expect(resposta.body).to.have.property('id');
      expect(resposta.body.id).to.equal(usuarioCriado.id);
      expect(resposta.body.email).to.equal(usuarioCriado.email);
    });

    it('CT-035: Buscar usuário por ID inexistente - Deve retornar 404', async () => {
      const idInexistente = GeradorDadosFixture.gerarIdInexistente();

      const resposta = await chai
        .request(app)
        .get(`/api/users/${idInexistente}`);

      expect(resposta).to.have.status(404);
    });

    it('CT-036: Buscar usuário por ID zero - Deve retornar 404 ou 400', async () => {
      const resposta = await chai
        .request(app)
        .get('/api/users/0');

      expect(resposta).to.have.status.oneOf([400, 404]);
    });

    it('CT-037: Buscar usuário por ID negativo - Deve retornar 404 ou 400', async () => {
      const resposta = await chai
        .request(app)
        .get('/api/users/-1');

      expect(resposta).to.have.status.oneOf([400, 404]);
    });
  });

  // RN-010: Busca por Nome
  describe('RN-010: Busca por Nome', () => {
    it('CT-038: Buscar por nome completo - Deve retornar usuário encontrado', async () => {
      const resposta = await chai
        .request(app)
        .get('/api/users/search')
        .query({ name: usuarioCriado.name });

      expect(resposta).to.have.status(200);
      expect(resposta.body).to.be.an('array');
      const encontrado = resposta.body.find(u => u.name === usuarioCriado.name);
      expect(encontrado).to.exist;
    });

    it('CT-039: Buscar por nome parcial - Deve retornar usuários correspondentes', async () => {
      const nomeParcial = usuarioCriado.name.split(' ')[0]; // Primeiro nome
      
      const resposta = await chai
        .request(app)
        .get('/api/users/search')
        .query({ name: nomeParcial });

      expect(resposta).to.have.status(200);
      expect(resposta.body).to.be.an('array');
    });

    it('CT-040: Buscar sem parâmetro name - Deve retornar 400', async () => {
      const resposta = await chai
        .request(app)
        .get('/api/users/search');

      expect(resposta).to.have.status(400);
    });

    it('CT-041: Buscar com name vazio - Deve retornar 400', async () => {
      const resposta = await chai
        .request(app)
        .get('/api/users/search')
        .query({ name: '' });

      expect(resposta).to.have.status(400);
    });

    it('CT-042: Buscar nome que não existe - Deve retornar array vazio', async () => {
      const nomeInexistente = `NomeImpossivel_${Date.now()}`;

      const resposta = await chai
        .request(app)
        .get('/api/users/search')
        .query({ name: nomeInexistente });

      expect(resposta).to.have.status(200);
      expect(resposta.body).to.be.an('array');
      expect(resposta.body.length).to.equal(0);
    });
  });
});
