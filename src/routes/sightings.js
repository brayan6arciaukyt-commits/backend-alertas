const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', async (req, res) => {
  const { pet_id, lat, lng } = req.body;

  try {
    await db.query(
      `INSERT INTO sightings (pet_id, lat, lng)
       VALUES ($1, $2, $3)`,
      [pet_id, lat, lng]
    );

    res.json({ ok: true });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error' });
  }
});

router.get('/last/:petId', async (req, res) => {
  const { petId } = req.params;

  try {
    const result = await db.query(
      `SELECT * FROM sightings 
       WHERE pet_id = $1 
       ORDER BY created_at DESC 
       LIMIT 1`,
      [petId]
    );

    res.json(result.rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error' });
  }
});

router.get('/:petId', async (req, res) => {
  const { petId } = req.params;

  try {
    const result = await db.query(
      `SELECT * FROM sightings WHERE pet_id = $1`,
      [petId]
    );

    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error' });
  }
});



module.exports = router;