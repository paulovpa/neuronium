var express = require("express");
var router = express.Router();

var partidasController = require("../controllers/partidasController");

//Recebendo os dados do html e direcionando para a função inserir de partidasController.js
router.post("/iniciarPartida", function (req, res) {
    partidasController.iniciarPartida(req, res);
})

router.post("/finalizarPartida", function (req, res) {
    partidasController.finalizarPartida(req, res);
});

module.exports = router;