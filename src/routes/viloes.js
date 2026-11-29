var express = require("express");
var router = express.Router();

var viloesController = require("../controllers/viloesController");

//Buscando dados no banco para mostrar no html utilizando a função listar de viloesController.js
router.get("/", function (req, res) {
    viloesController.listarViloes(req, res);
})

module.exports = router;