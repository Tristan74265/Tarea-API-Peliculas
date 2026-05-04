const Pelicula = require('../models/model-peliculas');

const getAll = async () => {
  return await Pelicula.findAll();
};

const getById = async (id) => {
  return await Pelicula.findByPk(id);
};

const create = async (data) => {
  return await Pelicula.create(data);
};

const update = async (id, data) => {
  await Pelicula.update(data, { where: { id } });
  return await Pelicula.findByPk(id);
};

const remove = async (id) => {
  return await Pelicula.destroy({ where: { id } });
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};


