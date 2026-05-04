const express = require('express');
const app = express();
const jwt = require('jsonwebtoken');

const db = require('./models/db');
const peliculasRoutes = require('./routes/ruta-peliculas');
const logger = require('./middlewares/logger');
const apiKey = require('./middlewares/apiKey');
const validarToken = require('./middlewares/auth');

const SECRET = 'mi_clave_secreta';

app.use(express.json());
app.use(logger);

// LOGIN (NO lleva token ni API KEY)
app.post('/login', (req, res) => {
  const { usuario, password } = req.body;

  if (usuario === 'admin' && password === '1234') {
    const token = jwt.sign(
      { usuario },
      SECRET,
      { expiresIn: '1h' }
    );

    console.log('TOKEN GENERADO:', token); // 👈 DEBUG

    return res.json({ token });
  }

  res.status(401).json({ error: 'Credenciales inválidas' });
});

// PROTEGER RUTAS
app.use('/peliculas', apiKey, validarToken, peliculasRoutes);

// DB + servidor
db.sync()
  .then(() => {
    console.log('Tablas creadas');
    app.listen(3000, () => {
      console.log('Servidor en http://localhost:3000');
    });
  })
  .catch(err => console.log(err));


  