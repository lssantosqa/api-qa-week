/**
 * Testes da Funcionalidade de Exclusão de Usuário
 * Feature: Exclusão de Usuário
 */

const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../../src/app');
const GeradorDadosFixture = require('../fixtures/GeradorDadosFixture');
const HelperAutenticacao = require('../helpers/HelperAutenticacao');

chai.use(chaiHttp);
const expect = chai.expect;

describe('Exclusão de Usuário', () => {
  // RN-014: Exclusão de Usuário
  describe('RN-014: Exclusão de Usuário', () => {
    it('CT-052: Deletar usuário com autenticação válida - Deve retornar 200', async () => {
      // Criar usuário
      const usuarioParaDeletar = GeradorDadosFixture.gerarUsuarioValido();
      const respPostagem = await chai
        .request(app)
        .post('/api/users')
        .send(usuarioParaDeletar);

      const id = respPostagem.body.id;

      // Fazer login para obter token
      const respLogin = await chai
        .request(app)
        .post('/api/users/login')
        .send({
          email: usuarioParaDeletar.email,
          password: usuarioParaDeletar.password
        });

      const token = respLogin.body.token;

      // Deletar usuário
      const resposta = await chai
        .request(app)
        .delete(`/api/users/${id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(resposta).to.have.status(200);
    });

    it('CT-053: Deletar usuário sem autenticação - Deve retornar 401', async () => {
      const resposta = await chai
        .request(app)
        .delete(`/api/users/${Math.floor(Math.random() * 10000)}`);

      expect(resposta).to.have.status(401);
    });

    it('CT-054: Deletar usuário com ID inexistente - Deve retornar 404', async () => {
      // Criar usuário e fazer login para obter token
      const resultado = await HelperAutenticacao.criarUsuarioEObterToken();
      const token = resultado.token;
      const idInexistente = GeradorDadosFixture.gerarIdInexistente();

      const resposta = await chai
        .request(app)
        .delete(`/api/users/${idInexistente}`)
        .set('Authorization', `Bearer ${token}`);

      expect(resposta).to.have.status(404);
    });

    it('CT-055: Deletar usuário com token inválido - Deve retornar 401', async () => {
      const usuarioParaDeletar = GeradorDadosFixture.gerarUsuarioValido();
      const respPostagem = await chai
        .request(app)
        .post('/api/users')
        .send(usuarioParaDeletar);

      const id = respPostagem.body.id;

      const resposta = await chai
        .request(app)
        .delete(`/api/users/${id}`)
        .set('Authorization', 'Bearer tokeninvalido123');

      expect(resposta).to.have.status(401);
    });
  });

  // RN-015: Exclusão Permanente
  describe('RN-015: Exclusão Permanente', () => {
    it('CT-056: Verificar usuário após exclusão - Deve retornar 404', async () => {
      // Criar usuário
      const usuarioParaDeletar = GeradorDadosFixture.gerarUsuarioValido();
      const respPostagem = await chai
        .request(app)
        .post('/api/users')
        .send(usuarioParaDeletar);

      const id = respPostagem.body.id;

      // Fazer login para obter token
      const respLogin = await chai
        .request(app)
        .post('/api/users/login')
        .send({
          email: usuarioParaDeletar.email,
          password: usuarioParaDeletar.password
        });

      const token = respLogin.body.token;

      // Deletar usuário
      await chai
        .request(app)
        .delete(`/api/users/${id}`)
        .set('Authorization', `Bearer ${token}`);

      // Tentar buscar usuário deletado
      const respBusca = await chai
        .request(app)
        .get(`/api/users/${id}`);

      expect(respBusca).to.have.status(404);
    });

    it('CT-057: Email liberado após exclusão pode ser reutilizado', async () => {
      const emailReutilizavel = `reutilizavel_${Date.now()}@teste.com`;

      // Criar primeiro usuário
      const usuario1 = GeradorDadosFixture.gerarUsuarioValido();
      usuario1.email = emailReutilizavel;

      const respPostagem1 = await chai
        .request(app)
        .post('/api/users')
        .send(usuario1);

      const id1 = respPostagem1.body.id;

      // Fazer login para obter token
      const respLogin1 = await chai
        .request(app)
        .post('/api/users/login')
        .send({
          email: usuario1.email,
          password: usuario1.password
        });

      const token1 = respLogin1.body.token;

      // Deletar primeiro usuário
      await chai
        .request(app)
        .delete(`/api/users/${id1}`)
        .set('Authorization', `Bearer ${token1}`);

      // Criar novo usuário com mesmo email
      const usuario2 = GeradorDadosFixture.gerarUsuarioValido();
      usuario2.email = emailReutilizavel;

      const respPostagem2 = await chai
        .request(app)
        .post('/api/users')
        .send(usuario2);

      expect(respPostagem2).to.have.status(201);
      expect(respPostagem2.body.email).to.equal(emailReutilizavel);
    });
  });
});
