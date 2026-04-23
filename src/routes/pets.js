const express = require('express');
const router = express.Router();
const controller = require('../controllers/petsController');

router.post('/', controller.createPet);
router.get('/:id/public', controller.getPublicPet);

module.exports = router;
console.log(controller);