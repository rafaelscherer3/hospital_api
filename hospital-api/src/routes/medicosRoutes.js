const express = require('express');
const router = express.Router();
const medicoController = require('../controllers/medicoController');

// Rota para listar todos os médicos
router.get('/', medicoController.getAllMedicos);

// Rota para buscar um médico por ID
router.get('/:id', medicoController.getMedicoById);

// Rota para criar um novo médico
router.post('/', medicoController.createMedico);

// Rota para atualizar um médico
router.put('/:id', medicoController.updateMedico);

// Rota para deletar um médico
router.delete('/:id', medicoController.deleteMedico);

module.exports = router;
