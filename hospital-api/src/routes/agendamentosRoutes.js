const express = require('express');
const router = express.Router();
const agendamentoController = require('../controllers/agendamentoController');

// Rota para listar todos os agendamentos
router.get('/', agendamentoController.getAllAgendamentos);

// Rota para buscar um agendamento por ID
router.get('/:id', agendamentoController.getAgendamentoById);

// Rota para criar um novo agendamento
router.post('/', agendamentoController.createAgendamento);

// Rota para atualizar um agendamento
router.put('/:id', agendamentoController.updateAgendamento);

// Rota para deletar um agendamento
router.delete('/:id', agendamentoController.deleteAgendamento);

module.exports = router;
