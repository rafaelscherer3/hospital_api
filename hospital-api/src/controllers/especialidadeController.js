const db = require('../../database/database');
const Especialidade = require('../models/Especialidade');

// Listar todas as especialidades
exports.getAllEspecialidades = (req, res) => {
  try {
    db.all('SELECT * FROM Especialidades', [], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ data: rows });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Obter uma especialidade por ID
exports.getEspecialidadeById = (req, res) => {
  const { id } = req.params;
  try {
    db.get('SELECT * FROM Especialidades WHERE id = ?', [id], (err, row) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (!row) {
        return res.status(404).json({ error: 'Especialidade não encontrada' });
      }
      res.json({ data: row });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Criar uma nova especialidade
exports.createEspecialidade = (req, res) => {
  const { nome } = req.body;
  if (!nome) {
    return res.status(400).json({ error: 'O nome da especialidade é obrigatório' });
  }

  const novaEspecialidade = new Especialidade(nome);

  try {
    const sql = 'INSERT INTO Especialidades (nome) VALUES (?)';
    db.run(sql, [novaEspecialidade.nome], function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ id: this.lastID, nome: novaEspecialidade.nome });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Atualizar uma especialidade
exports.updateEspecialidade = (req, res) => {
  const { id } = req.params;
  const { nome } = req.body;

  if (!nome) {
    return res.status(400).json({ error: 'O nome da especialidade é obrigatório' });
  }

  try {
    const sql = 'UPDATE Especialidades SET nome = ? WHERE id = ?';
    db.run(sql, [nome, id], function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Especialidade não encontrada' });
      }
      res.json({ message: 'Especialidade atualizada com sucesso' });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Deletar uma especialidade
exports.deleteEspecialidade = (req, res) => {
  const { id } = req.params;

  try {
    const sql = 'DELETE FROM Especialidades WHERE id = ?';
    db.run(sql, [id], function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Especialidade não encontrada' });
      }
      res.json({ message: 'Especialidade deletada com sucesso' });
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};
