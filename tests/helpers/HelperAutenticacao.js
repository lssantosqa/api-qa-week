/**
 * Helper de Autenticação
 * Funções auxiliares para login e obtenção de tokens
 */

const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../../src/app');
const GeradorDadosFixture = require('../fixtures/GeradorDadosFixture');

chai.use(chaiHttp);

class HelperAutenticacao {
  /**
   * Realiza login e retorna token
   * @param {string} email - Email do usuário
   * @param {string} password - Senha do usuário
   * @returns {Promise<string>} Token JWT
   */
  static async obterToken(email, password) {
    const resposta = await chai
      .request(app)
      .post('/api/users/login')
      .send({ email, password });

    if (resposta.status === 200 && resposta.body.token) {
      return resposta.body.token;
    }

    throw new Error(`Falha ao fazer login: ${resposta.status}`);
  }

  /**
   * Cria um usuário e faz login para obter token
   * @returns {Promise<{usuario: Object, token: string}>} Usuário criado e token
   */
  static async criarUsuarioEObterToken() {
    const usuario = GeradorDadosFixture.gerarUsuarioValido();

    try {
      // Criar usuário
      await chai
        .request(app)
        .post('/api/users')
        .send(usuario);

      // Fazer login
      const token = await this.obterToken(usuario.email, usuario.password);

      return {
        usuario,
        token
      };
    } catch (erro) {
      throw new Error(`Erro ao criar usuário e obter token: ${erro.message}`);
    }
  }

  /**
   * Adiciona header de autenticação a uma requisição
   * @param {Request} requisicao - Requisição Chai
   * @param {string} token - Token JWT
   * @returns {Request} Requisição com autenticação
   */
  static adicionarAutenticacao(requisicao, token) {
    return requisicao.set('Authorization', `Bearer ${token}`);
  }

  /**
   * Faz requisição com autenticação automaticamente
   * @param {string} token - Token JWT
   * @param {string} metodo - GET, POST, PUT, DELETE
   * @param {string} endereco - Caminho do endpoint
   * @returns {Request} Requisição configurada
   */
  static requisicaoComAutenticacao(token, metodo, endereco) {
    const requisicao = chai.request(app)[metodo.toLowerCase()](endereco);
    return this.adicionarAutenticacao(requisicao, token);
  }
}

module.exports = HelperAutenticacao;
