const express = require('express');
const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Rota raiz
app.get('/', (req, res) => {
  res.send('API do Sistema de Gerenciamento Hospitalar no ar!');
});

// Importar rotas
const especialidadesRoutes = require('./routes/especialidadesRoutes');

// Usar rotas
app.use('/especialidades', especialidadesRoutes);

const pacientesRoutes = require('./routes/pacientesRoutes');

app.use('/pacientes', pacientesRoutes);

const medicosRoutes = require('./routes/medicosRoutes');

app.use('/medicos', medicosRoutes);

const agendamentosRoutes = require('./routes/agendamentosRoutes');

app.use('/agendamentos', agendamentosRoutes);

module.exports = app;
