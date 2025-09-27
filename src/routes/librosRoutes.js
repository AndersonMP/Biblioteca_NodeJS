const express = require("express");
const router = express.Router();
const {verificarToken} = require('../middlewares/authMiddleware');
const libroController = require("../controllers/librosController");

router.get('/libros', verificarToken,libroController.getLibros);

module.exports = router;