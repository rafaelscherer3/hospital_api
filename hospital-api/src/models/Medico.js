const Pessoa = require('./Pessoa');

// A classe Medico herda da classe Pessoa
class Medico extends Pessoa {
  constructor(nome, crm, especialidade) {
    super(nome); // Chama o construtor de Pessoa
    this._crm = crm;
    this._especialidade = especialidade; // Pode ser um objeto da classe Especialidade
  }

  // Getters e Setters
  get crm() {
    return this._crm;
  }

  set crm(novoCrm) {
    this._crm = novoCrm;
  }

  get especialidade() {
    return this._especialidade;
  }

  set especialidade(novaEspecialidade) {
    this._especialidade = novaEspecialidade;
  }

  // Polimorfismo: Sobrescrevendo o método apresentar
  apresentar() {
    return `Médico: ${this.nome}, CRM: ${this.crm}, Especialidade: ${this.especialidade.nome}.`;
  }
}

module.exports = Medico;
