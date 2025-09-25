const db = require('./database.js');

db.serialize(() => {
  // Tabela Especialidades
  db.run(`
    CREATE TABLE IF NOT EXISTS Especialidades (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL UNIQUE
    )
  `, (err) => {
    if (err) {
      console.error('Erro ao criar tabela Especialidades:', err.message);
    } else {
      console.log('Tabela Especialidades criada ou já existente.');
    }
  });

  // Tabela Pacientes
  db.run(`
    CREATE TABLE IF NOT EXISTS Pacientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      cpf TEXT NOT NULL UNIQUE,
      data_nascimento TEXT,
      endereco TEXT,
      telefone TEXT
    )
  `, (err) => {
    if (err) {
      console.error('Erro ao criar tabela Pacientes:', err.message);
    } else {
      console.log('Tabela Pacientes criada ou já existente.');
    }
  });

  // Tabela Medicos
  db.run(`
    CREATE TABLE IF NOT EXISTS Medicos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      crm TEXT NOT NULL UNIQUE,
      especialidade_id INTEGER,
      FOREIGN KEY (especialidade_id) REFERENCES Especialidades(id)
    )
  `, (err) => {
    if (err) {
      console.error('Erro ao criar tabela Medicos:', err.message);
    } else {
      console.log('Tabela Medicos criada ou já existente.');
    }
  });

  // Tabela Agendamentos
  db.run(`
    CREATE TABLE IF NOT EXISTS Agendamentos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      paciente_id INTEGER NOT NULL,
      medico_id INTEGER NOT NULL,
      data_agendamento TEXT NOT NULL,
      status TEXT DEFAULT 'agendado',
      FOREIGN KEY (paciente_id) REFERENCES Pacientes(id),
      FOREIGN KEY (medico_id) REFERENCES Medicos(id)
    )
  `, (err) => {
    if (err) {
      console.error('Erro ao criar tabela Agendamentos:', err.message);
    } else {
      console.log('Tabela Agendamentos criada ou já existente.');
    }
  });
});

db.close((err) => {
  if (err) {
    console.error('Erro ao fechar o banco de dados', err.message);
  } else {
    console.log('Banco de dados fechado com sucesso.');
  }
});
