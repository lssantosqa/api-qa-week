/**
 * Setup dos Testes
 * Configuração inicial para testes da API de Usuários
 */

const chai = require('chai');
const chaiHttp = require('chai-http');

chai.use(chaiHttp);

// Variáveis globais para testes
global.expect = chai.expect;
global.assert = chai.assert;

// Configurar timeout para testes
if (process.env.MOCHA_TIMEOUT) {
  global.MOCHA_TIMEOUT = parseInt(process.env.MOCHA_TIMEOUT);
} else {
  global.MOCHA_TIMEOUT = 5000;
}
