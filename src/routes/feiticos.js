var express = require("express");
var router = express.Router();

var feiticosController = require("../controllers/feiticosController");


//Buscando dados no banco para mostrar no html utilizando a função listar de feiticosController.js
router.get("/vilao/:idVilao", function (req, res) {
    feiticosController.listarFeiticosVilao(req, res);
})

module.exports = router;