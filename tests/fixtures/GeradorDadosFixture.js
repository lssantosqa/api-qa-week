/**
 * Gerador de Dados Aleatórios
 * Fixtures para testes com dados randomizados
 */

const { faker } = require('@faker-js/faker');

class GeradorDadosFixture {
  /**
   * Gera nome aleatório
   * @returns {string} Nome aleatório
   */
  static gerarNome() {
    return faker.person.fullName();
  }

  /**
   * Gera email aleatório e único
   * @returns {string} Email aleatório
   */
  static gerarEmail() {
    return faker.internet.email();
  }

  /**
   * Gera senha válida (mínimo 8 caracteres)
   * @returns {string} Senha aleatória
   */
  static gerarSenha() {
    return faker.internet.password({ length: 12, memorable: false });
  }

  /**
   * Gera cargo aleatório
   * @returns {string} Cargo
   */
  static gerarCargo() {
    const cargos = [
      'Desenvolvedor',
      'Analista de Sistemas',
      'Gerente de Projetos',
      'Designer',
      'QA Engineer',
      'DevOps',
      'Data Scientist',
      'Arquiteto de Software'
    ];
    return cargos[Math.floor(Math.random() * cargos.length)];
  }

  /**
   * Gera salário aleatório válido
   * @returns {number} Salário entre 1000 e 20000
   */
  static gerarSalario() {
    return Math.floor(Math.random() * 19000) + 1000;
  }

  /**
   * Gera objeto de usuário completo e válido
   * @returns {Object} Usuário com todos os campos obrigatórios
   */
  static gerarUsuarioValido() {
    return {
      name: this.gerarNome(),
      email: this.gerarEmail(),
      password: this.gerarSenha(),
      role: this.gerarCargo(),
      salary: this.gerarSalario()
    };
  }

  /**
   * Gera credenciais de login válidas
   * @returns {Object} Email e senha
   */
  static gerarCredenciais() {
    return {
      email: this.gerarEmail(),
      password: this.gerarSenha()
    };
  }

  /**
   * Gera email inválido
   * @returns {string} Email sem @ ou incompleto
   */
  static gerarEmailInvalido() {
    const tipos = ['semArroba', 'semDominio', 'vazio'];
    const tipo = tipos[Math.floor(Math.random() * tipos.length)];

    switch (tipo) {
      case 'semArroba':
        return 'usuarioteste.com';
      case 'semDominio':
        return 'usuario@';
      case 'vazio':
        return '';
      default:
        return 'invalido';
    }
  }

  /**
   * Gera senha inválida (menos de 8 caracteres)
   * @returns {string} Senha curta
   */
  static gerarSenhaInvalida() {
    return faker.internet.password({ length: 6, memorable: false });
  }

  /**
   * Gera salário inválido (negativo)
   * @returns {number} Salário negativo
   */
  static gerarSalarioInvalido() {
    return -Math.floor(Math.random() * 5000) - 1;
  }

  /**
   * Gera ID aleatório muito alto (provavelmente não existe)
   * @returns {number} ID inexistente
   */
  static gerarIdInexistente() {
    return Math.floor(Math.random() * 1000000) + 999999;
  }
}

module.exports = GeradorDadosFixture;
