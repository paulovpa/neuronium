var express = require("express");
var router = express.Router();

var partidasController = require("../controllers/partidasController");

router.post("/iniciarPartida", function (req, res) {
    partidasController.iniciarPartida(req, res);
})

router.post("/finalizarPartida", function (req, res) {
    partidasController.finalizarPartida(req, res);
});

module.exports = router;