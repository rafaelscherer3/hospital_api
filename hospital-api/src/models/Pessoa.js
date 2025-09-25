// Usando a sintaxe de classes do ES6 para definir a classe Pessoa
class Pessoa {
  // O construtor é usado para inicializar as propriedades do objeto
  constructor(nome) {
    // Encapsulamento: usamos um underscore para indicar que a propriedade é "privada"
    this._nome = nome;
  }

  // Getter para acessar a propriedade nome
  get nome() {
    return this._nome;
  }

  // Setter para modificar a propriedade nome
  set nome(novoNome) {
    this._nome = novoNome;
  }

  // Método que pode ser sobrescrito (Polimorfismo)
  apresentar() {
    return `Olá, meu nome é ${this._nome}.`;
  }
}

// Exportando a classe para que possa ser usada em outros arquivos
module.exports = Pessoa;
