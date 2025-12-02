const express = require('express');
const authorsController = require("../controllers/authors.controller");
const router = express.Router();

router.get('/usuarios/:id/favoritos/eventos', authMiddleware, (req, res) => getFavoritos(req, res, 'evento'));
router.post('/usuarios/:id/favoritos/eventos', authMiddleware, (req, res) => addFavorito(req, res, 'evento'));
router.delete('/usuarios/:id/favoritos/eventos/:item_id', authMiddleware, (req, res) => removeFavorito(req, res, 'evento'));

module.exports = router;