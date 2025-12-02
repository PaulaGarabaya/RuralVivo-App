const express = require('express');
const authorsController = require("../controllers/authors.controller");
const router = express.Router();

router.get('/eventos', getEventos);           // Listar eventos
router.get('/eventos/:id', getEventoById);    // Detalle de evento
router.post('/eventos', authMiddleware, createEvento);      // Crear evento
router.put('/eventos/:id', authMiddleware, updateEvento);   // Editar evento
router.delete('/eventos/:id', authMiddleware, deleteEvento);// Eliminar evento

module.exports = router;