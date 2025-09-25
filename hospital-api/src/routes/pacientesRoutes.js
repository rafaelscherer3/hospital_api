const express = require('express');
const router = express.Router();
const pacienteController = require('../controllers/pacienteController');

// Rota para listar todos os pacientes
router.get('/', pacienteController.getAllPacientes);

// Rota para buscar um paciente por ID
router.get('/:id', pacienteController.getPacienteById);

// Rota para criar um novo paciente
router.post('/', pacienteController.createPaciente);

// Rota para atualizar um paciente
router.put('/:id', pacienteController.updatePaciente);

// Rota para deletar um paciente
router.delete('/:id', pacienteController.deletePaciente);

module.exports = router;
