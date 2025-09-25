const express = require('express');
const router = express.Router();
const especialidadeController = require('../controllers/especialidadeController');

// Rota para listar todas as especialidades
router.get('/', especialidadeController.getAllEspecialidades);

// Rota para buscar uma especialidade por ID
router.get('/:id', especialidadeController.getEspecialidadeById);

// Rota para criar uma nova especialidade
router.post('/', especialidadeController.createEspecialidade);

// Rota para atualizar uma especialidade
router.put('/:id', especialidadeController.updateEspecialidade);

// Rota para deletar uma especialidade
router.delete('/:id', especialidadeController.deleteEspecialidade);

module.exports = router;
