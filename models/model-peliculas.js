const { DataTypes } = require('sequelize');
const db = require('./db');

const Pelicula = db.define('Pelicula', {
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  genero: {
    type: DataTypes.STRING
  },
  año: {
    type: DataTypes.INTEGER
  }
});

module.exports = Pelicula;
