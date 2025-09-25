const db = require('../../database/database');
const Agendamento = require('../models/Agendamento');

// Listar todos os agendamentos
exports.getAllAgendamentos = (req, res) => {
  try {
    const sql = `
      SELECT 
        a.id, 
        a.data_agendamento, 
        a.status,
        p.nome as paciente_nome,
        m.nome as medico_nome,
        e.nome as especialidade
      FROM Agendamentos a
      JOIN Pacientes p ON a.paciente_id = p.id
      JOIN Medicos m ON a.medico_id = m.id
      LEFT JOIN Especialidades e ON m.especialidade_id = e.id
    `;
    db.all(sql, [], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ data: rows });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Obter um agendamento por ID
exports.getAgendamentoById = (req, res) => {
  const { id } = req.params;
  try {
    const sql = `
      SELECT 
        a.id, 
        a.data_agendamento, 
        a.status,
        p.nome as paciente_nome,
        m.nome as medico_nome,
        e.nome as especialidade
      FROM Agendamentos a
      JOIN Pacientes p ON a.paciente_id = p.id
      JOIN Medicos m ON a.medico_id = m.id
      LEFT JOIN Especialidades e ON m.especialidade_id = e.id
      WHERE a.id = ?
    `;
    db.get(sql, [id], (err, row) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (!row) {
        return res.status(404).json({ error: 'Agendamento não encontrado' });
      }
      res.json({ data: row });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Criar um novo agendamento
exports.createAgendamento = (req, res) => {
  const { paciente_id, medico_id, data_agendamento } = req.body;

  if (!paciente_id || !medico_id || !data_agendamento) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
  }

  try {
    const sql = 'INSERT INTO Agendamentos (paciente_id, medico_id, data_agendamento) VALUES (?, ?, ?)';
    const params = [paciente_id, medico_id, data_agendamento];
    
    db.run(sql, params, function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ id: this.lastID, paciente_id, medico_id, data_agendamento });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Atualizar um agendamento
exports.updateAgendamento = (req, res) => {
  const { id } = req.params;
  const { paciente_id, medico_id, data_agendamento, status } = req.body;

  if (!paciente_id || !medico_id || !data_agendamento || !status) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
  }

  try {
    const sql = 'UPDATE Agendamentos SET paciente_id = ?, medico_id = ?, data_agendamento = ?, status = ? WHERE id = ?';
    const params = [paciente_id, medico_id, data_agendamento, status, id];

    db.run(sql, params, function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Agendamento não encontrado' });
      }
      res.json({ message: 'Agendamento atualizado com sucesso' });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Deletar um agendamento
exports.deleteAgendamento = (req, res) => {
  const { id } = req.params;

  try {
    db.run('DELETE FROM Agendamentos WHERE id = ?', [id], function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Agendamento não encontrado' });
      }
      res.json({ message: 'Agendamento deletado com sucesso' });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};
