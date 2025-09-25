const db = require('../../database/database');
const Medico = require('../models/Medico');

// Listar todos os médicos com suas especialidades
exports.getAllMedicos = (req, res) => {
  try {
    const sql = `
      SELECT m.id, m.nome, m.crm, e.nome as especialidade
      FROM Medicos m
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

// Obter um médico por ID
exports.getMedicoById = (req, res) => {
  const { id } = req.params;
  try {
    const sql = `
      SELECT m.id, m.nome, m.crm, e.nome as especialidade
      FROM Medicos m
      LEFT JOIN Especialidades e ON m.especialidade_id = e.id
      WHERE m.id = ?
    `;
    db.get(sql, [id], (err, row) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (!row) {
        return res.status(404).json({ error: 'Médico não encontrado' });
      }
      res.json({ data: row });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Criar um novo médico
exports.createMedico = (req, res) => {
  const { nome, crm, especialidade_id } = req.body;

  if (!nome || !crm) {
    return res.status(400).json({ error: 'Nome e CRM são obrigatórios' });
  }

  const novoMedico = new Medico(nome, crm, { id: especialidade_id }); // Simplificado para o BD

  try {
    const sql = 'INSERT INTO Medicos (nome, crm, especialidade_id) VALUES (?, ?, ?)';
    const params = [novoMedico.nome, novoMedico.crm, especialidade_id];
    
    db.run(sql, params, function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ id: this.lastID, nome, crm, especialidade_id });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Atualizar um médico
exports.updateMedico = (req, res) => {
  const { id } = req.params;
  const { nome, crm, especialidade_id } = req.body;

  if (!nome || !crm) {
    return res.status(400).json({ error: 'Nome e CRM são obrigatórios' });
  }

  try {
    const sql = 'UPDATE Medicos SET nome = ?, crm = ?, especialidade_id = ? WHERE id = ?';
    const params = [nome, crm, especialidade_id, id];

    db.run(sql, params, function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Médico não encontrado' });
      }
      res.json({ message: 'Médico atualizado com sucesso' });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Deletar um médico
exports.deleteMedico = (req, res) => {
  const { id } = req.params;

  try {
    db.run('DELETE FROM Medicos WHERE id = ?', [id], function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Médico não encontrado' });
      }
      res.json({ message: 'Médico deletado com sucesso' });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};
