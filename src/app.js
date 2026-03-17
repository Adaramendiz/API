// Importar librerías
const express = require('express');

// Inicializar app
const app = express();

// Middleware para leer JSON
app.use(express.json());

// Importar rutas
const authRoutes = require('./routes/auth.routes');

// Usar rutas
app.use('/api', authRoutes);

// Puerto
const PORT = 3000;

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});