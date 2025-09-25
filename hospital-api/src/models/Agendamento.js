class Agendamento {
  constructor(paciente, medico, dataAgendamento, status = 'agendado') {
    this._paciente = paciente; // Objeto da classe Paciente
    this._medico = medico;     // Objeto da classe Medico
    this._dataAgendamento = dataAgendamento;
    this._status = status;
  }

  // Getters e Setters
  get paciente() {
    return this._paciente;
  }

  set paciente(novoPaciente) {
    this._paciente = novoPaciente;
  }

  get medico() {
    return this._medico;
  }

  set medico(novoMedico) {
    this._medico = novoMedico;
  }

  get dataAgendamento() {
    return this._dataAgendamento;
  }

  set dataAgendamento(novaData) {
    this._dataAgendamento = novaData;
  }

  get status() {
    return this._status;
  }

  set status(novoStatus) {
    this._status = novoStatus;
  }

  // Método para exibir detalhes do agendamento
  detalhes() {
    return `Agendamento:\n  Paciente: ${this.paciente.nome}\n  Médico: ${this.medico.nome} (${this.medico.especialidade.nome})\n  Data: ${this.dataAgendamento}\n  Status: ${this.status}`;
  }
}

module.exports = Agendamento;
