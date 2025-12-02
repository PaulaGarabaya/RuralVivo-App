const express = require('express');
const authorsController = require("../controllers/authors.controller");
const router = express.Router();

router.get('/pueblos', getPueblos);          // Listar pueblos
router.get('/pueblos/:id', getPuebloById);   // Detalle de un pueblo

module.exports = router;