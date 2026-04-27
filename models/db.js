const { Sequelize } = require('sequelize');

const db = new Sequelize({
  dialect: 'sqlite',
  storage: 'Peliculas.sqlite'
});

db.authenticate()
  .then(() => console.log('DB conectada'))
  .catch(err => console.log('Error:', err));

module.exports = db;
