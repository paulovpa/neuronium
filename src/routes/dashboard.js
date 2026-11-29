var express = require("express");
var router = express.Router();

var dashboardController = require("../controllers/dashboardController");

router.get("/resumo/:idUsuario", function (req, res) {
    dashboardController.buscarResumo(req, res);
});

router.get("/vilaoMaisEnfrentado/:idUsuario", function (req, res) {
    dashboardController.buscarVilaoMaisEnfrentado(req, res);
});

router.get("/feiticosMaisUsados/:idUsuario", function (req, res) {
    dashboardController.buscarFeiticosMaisUsados(req, res);
});

module.exports = router;