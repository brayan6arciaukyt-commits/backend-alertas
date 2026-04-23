const db = require('../db');

const createPet = async (req, res) => {
  const { nombre, descripcion, telefono } = req.body;

  try {
    const user = await db.query(
      `INSERT INTO users (nombre, telefono)
       VALUES ($1, $2)
       RETURNING id`,
      [nombre, telefono]
    );

    const userId = user.rows[0].id;

    const pet = await db.query(
      `INSERT INTO pets (user_id, nombre, descripcion)
       VALUES ($1, $2, $3)
       RETURNING id`,
      [userId, nombre, descripcion]
    );

    res.json({ petId: pet.rows[0].id });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error creando mascota" });
  }
};

const getPublicPet = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await db.query(
      `SELECT pets.nombre, pets.descripcion, users.telefono
       FROM pets
       JOIN users ON pets.user_id = users.id
       WHERE pets.id = $1`,
      [id]
    );

    res.json(result.rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error obteniendo mascota" });
  }
};

module.exports = {
  createPet,
  getPublicPet
};