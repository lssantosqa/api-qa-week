/**
 * Testes da Funcionalidade de Atualização de Usuário
 * Feature: Atualização de Usuário
 */

const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../../src/app');
const GeradorDadosFixture = require('../fixtures/GeradorDadosFixture');
const HelperAutenticacao = require('../helpers/HelperAutenticacao');

chai.use(chaiHttp);
const expect = chai.expect;

describe('Atualização de Usuário', () => {
  let usuarioParaEditar;
  let token;

  beforeEach(async () => {
    // Criar usuário e fazer login
    const resultado = await HelperAutenticacao.criarUsuarioEObterToken();
    usuarioParaEditar = resultado.usuario;
    token = resultado.token;

    // Obter ID do usuário criado
    const resposta = await chai
      .request(app)
      .post('/api/users')
      .send(usuarioParaEditar);

    usuarioParaEditar.id = resposta.body.id;

    // Fazer login novamente para obter token válido
    const loginResp = await chai
      .request(app)
      .post('/api/users/login')
      .send({
        email: usuarioParaEditar.email,
        password: usuarioParaEditar.password
      });

    token = loginResp.body.token;
  });

  // RN-011: Edição de Usuário Existente
  describe('RN-011: Edição de Usuário Existente', () => {
    it('CT-043: Editar usuário com token válido e ID existente - Deve retornar 200', async () => {
      const usuarioAtualizado = {
        name: GeradorDadosFixture.gerarNome(),
        email: GeradorDadosFixture.gerarEmail(),
        role: GeradorDadosFixture.gerarCargo(),
        salary: GeradorDadosFixture.gerarSalario()
      };

      const resposta = await chai
        .request(app)
        .put(`/api/users/${usuarioParaEditar.id}`)
        .set('Authorization', `Bearer ${token}`)
        .send(usuarioAtualizado);

      expect(resposta).to.have.status(200);
      expect(resposta.body.name).to.equal(usuarioAtualizado.name);
    });

    it('CT-044: Editar usuário sem token - Deve retornar 401', async () => {
      const usuarioAtualizado = {
        name: GeradorDadosFixture.gerarNome(),
        email: GeradorDadosFixture.gerarEmail(),
        role: GeradorDadosFixture.gerarCargo(),
        salary: GeradorDadosFixture.gerarSalario()
      };

      const resposta = await chai
        .request(app)
        .put(`/api/users/${usuarioParaEditar.id}`)
        .send(usuarioAtualizado);

      expect(resposta).to.have.status(401);
    });

    it('CT-045: Editar usuário com ID inexistente - Deve retornar 404', async () => {
      const idInexistente = GeradorDadosFixture.gerarIdInexistente();
      const usuarioAtualizado = {
        name: GeradorDadosFixture.gerarNome(),
        email: GeradorDadosFixture.gerarEmail(),
        role: GeradorDadosFixture.gerarCargo(),
        salary: GeradorDadosFixture.gerarSalario()
      };

      const resposta = await chai
        .request(app)
        .put(`/api/users/${idInexistente}`)
        .set('Authorization', `Bearer ${token}`)
        .send(usuarioAtualizado);

      expect(resposta).to.have.status(404);
    });

    it('CT-046: Editar usuário com token inválido - Deve retornar 401', async () => {
      const usuarioAtualizado = {
        name: GeradorDadosFixture.gerarNome(),
        email: GeradorDadosFixture.gerarEmail(),
        role: GeradorDadosFixture.gerarCargo(),
        salary: GeradorDadosFixture.gerarSalario()
      };

      const resposta = await chai
        .request(app)
        .put(`/api/users/${usuarioParaEditar.id}`)
        .set('Authorization', 'Bearer tokeninvalido123')
        .send(usuarioAtualizado);

      expect(resposta).to.have.status(401);
    });
  });

  // RN-012: Atualização de Email Único
  describe('RN-012: Atualização de Email Único', () => {
    it('CT-047: Atualizar email para valor novo - Deve retornar 200', async () => {
      const novoEmail = GeradorDadosFixture.gerarEmail();

      const resposta = await chai
        .request(app)
        .put(`/api/users/${usuarioParaEditar.id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          name: usuarioParaEditar.name,
          email: novoEmail,
          role: usuarioParaEditar.role,
          salary: usuarioParaEditar.salary
        });

      expect(resposta).to.have.status(200);
      expect(resposta.body.email).to.equal(novoEmail);
    });

    it('CT-048: Atualizar email para valor já em uso - Deve retornar 400', async () => {
      // Criar outro usuário
      const usuario2 = GeradorDadosFixture.gerarUsuarioValido();
      const resp2 = await chai
        .request(app)
        .post('/api/users')
        .send(usuario2);

      // Tentar atualizar usuário 1 com email do usuário 2
      const resposta = await chai
        .request(app)
        .put(`/api/users/${usuarioParaEditar.id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          name: usuarioParaEditar.name,
          email: usuario2.email,
          role: usuarioParaEditar.role,
          salary: usuarioParaEditar.salary
        });

      expect(resposta).to.have.status(400);
    });
  });

  // RN-013: Atualização de Campos Específicos
  describe('RN-013: Atualização de Campos Específicos', () => {
    it('CT-049: Atualizar apenas name - Deve retornar 200', async () => {
      const novoNome = GeradorDadosFixture.gerarNome();

      const resposta = await chai
        .request(app)
        .put(`/api/users/${usuarioParaEditar.id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          name: novoNome,
          email: usuarioParaEditar.email,
          role: usuarioParaEditar.role,
          salary: usuarioParaEditar.salary
        });

      expect(resposta).to.have.status(200);
      expect(resposta.body.name).to.equal(novoNome);
    });

    it('CT-050: Atualizar apenas role - Deve retornar 200', async () => {
      const novoRole = GeradorDadosFixture.gerarCargo();

      const resposta = await chai
        .request(app)
        .put(`/api/users/${usuarioParaEditar.id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          name: usuarioParaEditar.name,
          email: usuarioParaEditar.email,
          role: novoRole,
          salary: usuarioParaEditar.salary
        });

      expect(resposta).to.have.status(200);
      expect(resposta.body.role).to.equal(novoRole);
    });

    it('CT-051: Atualizar múltiplos campos - Deve retornar 200 com todas as mudanças', async () => {
      const atualizacao = {
        name: GeradorDadosFixture.gerarNome(),
        email: GeradorDadosFixture.gerarEmail(),
        role: GeradorDadosFixture.gerarCargo(),
        salary: GeradorDadosFixture.gerarSalario()
      };

      const resposta = await chai
        .request(app)
        .put(`/api/users/${usuarioParaEditar.id}`)
        .set('Authorization', `Bearer ${token}`)
        .send(atualizacao);

      expect(resposta).to.have.status(200);
      expect(resposta.body.name).to.equal(atualizacao.name);
      expect(resposta.body.email).to.equal(atualizacao.email);
      expect(resposta.body.role).to.equal(atualizacao.role);
      expect(resposta.body.salary).to.equal(atualizacao.salary);
    });
  });
});
