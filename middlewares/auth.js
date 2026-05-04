const jwt = require('jsonwebtoken');

const SECRET = 'mi_clave_secreta';

const validarToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  // 1. Validar que exista
  if (!authHeader) {
    return res.status(401).json({ error: 'Token requerido' });
  }

  // 2. Validar formato Bearer
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(400).json({ error: 'Formato inválido (Bearer requerido)' });
  }

  // 3. Obtener token
  const token = authHeader.split(' ')[1];

  try {
    // 4. Verificar token
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    console.log('ERROR JWT:', error.message); // 👈 DEBUG
    return res.status(403).json({ error: 'Token inválido' });
  }
};

module.exports = validarToken;

