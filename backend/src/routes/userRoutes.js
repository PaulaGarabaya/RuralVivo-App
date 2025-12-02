const express = require('express');
const authorsController = require("../controllers/authors.controller");
const router = express.Router();

router.get('/usuarios/:id', authMiddleware, getUser);        // Ver perfil (propietario/admin)
router.put('/usuarios/:id', authMiddleware, updateUser);    // Editar perfil (propietario/admin)

module.exports = router;