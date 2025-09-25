const db = require('../../database/database');
const Paciente = require('../models/Paciente');

// Listar todos os pacientes
exports.getAllPacientes = (req, res) => {
  try {
    db.all('SELECT * FROM Pacientes', [], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ data: rows });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Obter um paciente por ID
exports.getPacienteById = (req, res) => {
  const { id } = req.params;
  try {
    db.get('SELECT * FROM Pacientes WHERE id = ?', [id], (err, row) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (!row) {
        return res.status(404).json({ error: 'Paciente não encontrado' });
      }
      res.json({ data: row });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Criar um novo paciente
exports.createPaciente = (req, res) => {
  const { nome, cpf, data_nascimento, endereco, telefone } = req.body;

  if (!nome || !cpf) {
    return res.status(400).json({ error: 'Nome e CPF são obrigatórios' });
  }

  const novoPaciente = new Paciente(nome, cpf, data_nascimento, endereco, telefone);

  try {
    const sql = 'INSERT INTO Pacientes (nome, cpf, data_nascimento, endereco, telefone) VALUES (?, ?, ?, ?, ?)';
    const params = [novoPaciente.nome, novoPaciente.cpf, novoPaciente.dataNascimento, novoPaciente.endereco, novoPaciente.telefone];
    
    db.run(sql, params, function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ id: this.lastID, ...novoPaciente });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Atualizar um paciente
exports.updatePaciente = (req, res) => {
  const { id } = req.params;
  const { nome, cpf, data_nascimento, endereco, telefone } = req.body;

  if (!nome || !cpf) {
    return res.status(400).json({ error: 'Nome e CPF são obrigatórios' });
  }

  try {
    const sql = 'UPDATE Pacientes SET nome = ?, cpf = ?, data_nascimento = ?, endereco = ?, telefone = ? WHERE id = ?';
    const params = [nome, cpf, data_nascimento, endereco, telefone, id];

    db.run(sql, params, function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Paciente não encontrado' });
      }
      res.json({ message: 'Paciente atualizado com sucesso' });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Deletar um paciente
exports.deletePaciente = (req, res) => {
  const { id } = req.params;

  try {
    db.run('DELETE FROM Pacientes WHERE id = ?', [id], function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Paciente não encontrado' });
      }
      res.json({ message: 'Paciente deletado com sucesso' });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};
