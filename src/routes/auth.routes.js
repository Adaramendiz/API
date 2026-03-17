// Importar express
const express = require('express');

// Crear router
const router = express.Router();

// Importar controlador
const authController = require('../controllers/auth.controller');

// Ruta de registro
router.post('/registro', authController.registro);

// Ruta de login
router.post('/login', authController.login);

// Exportar rutas
module.exports = router;