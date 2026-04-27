const express = require('express');
const app = express();

const db = require('./models/db');
const peliculasRoutes = require('./routes/ruta-peliculas');
const logger = require('./middlewares/logger');
const apiKey = require('./middlewares/apiKey');

app.use(express.json());
app.use(logger);
app.use(apiKey);

app.use('/peliculas', peliculasRoutes);

db.sync()
  .then(() => {
    console.log('Tablas creadas');
    app.listen(3000, () => {
      console.log('Servidor en http://localhost:3000');
    });
  })
  .catch(err => console.log(err));
