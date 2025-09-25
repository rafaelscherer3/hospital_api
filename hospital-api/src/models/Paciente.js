const Pessoa = require('./Pessoa');

// A classe Paciente herda da classe Pessoa
class Paciente extends Pessoa {
  // O construtor da classe filha chama o construtor da classe pai (super)
  constructor(nome, cpf, dataNascimento, endereco, telefone) {
    super(nome); // Chama o construtor de Pessoa
    this._cpf = cpf;
    this._dataNascimento = dataNascimento;
    this._endereco = endereco;
    this._telefone = telefone;
  }

  // Getters e Setters para as propriedades específicas de Paciente
  get cpf() {
    return this._cpf;
  }

  set cpf(novoCpf) {
    this._cpf = novoCpf;
  }

  get dataNascimento() {
    return this._dataNascimento;
  }

  set dataNascimento(novaData) {
    this._dataNascimento = novaData;
  }

  get endereco() {
    return this._endereco;
  }

  set endereco(novoEndereco) {
    this._endereco = novoEndereco;
  }

  get telefone() {
    return this._telefone;
  }

  set telefone(novoTelefone) {
    this._telefone = novoTelefone;
  }

  // Polimorfismo: Sobrescrevendo o método apresentar da classe Pessoa
  apresentar() {
    return `Paciente: ${this.nome}, CPF: ${this.cpf}.`;
  }
}

module.exports = Paciente;
