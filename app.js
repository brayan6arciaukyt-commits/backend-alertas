require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use('/sightings', require('./src/routes/sightings'));// Ruta de prueba
app.get('/', (req, res) => {
  res.send('API funcionando 🚀');
});

// Rutas (las crearemos después)
const petRoutes = require('./src/routes/pets');
app.use('/pets', petRoutes);

// Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
  
});