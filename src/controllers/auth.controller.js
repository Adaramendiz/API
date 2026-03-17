// Simulación de base de datos en memoria
const usuarios = [];

/**
 * Registrar usuario
 */
exports.registro = (req, res) => {
    const { usuario, password } = req.body;

    // Validar datos
    if (!usuario || !password) {
        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        });
    }

    // Verificar si ya existe
    const existe = usuarios.find(u => u.usuario === usuario);

    if (existe) {
        return res.status(400).json({
            mensaje: 'El usuario ya existe'
        });
    }

    // Guardar usuario
    usuarios.push({ usuario, password });

    res.status(200).json({
        mensaje: 'Usuario registrado correctamente'
    });
};

/**
 * Login de usuario
 */
exports.login = (req, res) => {
    const { usuario, password } = req.body;

    // Validar datos
    if (!usuario || !password) {
        return res.status(400).json({
            mensaje: 'Datos incompletos'
        });
    }

    // Buscar usuario
    const user = usuarios.find(u => u.usuario === usuario && u.password === password);

    if (!user) {
        return res.status(401).json({
            mensaje: 'Error en la autenticación'
        });
    }

    res.status(200).json({
        mensaje: 'Autenticación satisfactoria'
    });
};