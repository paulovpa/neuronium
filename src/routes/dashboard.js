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

router.get("/ranking/:idUsuario", function (req, res) {
    dashboardController.buscarRankingViloes(req, res);
});

router.get("/vilao/:idUsuario/:idVilao", function (req, res) {
    dashboardController.buscarResumoVilao(req, res);
});

router.get("/vilao/:idUsuario/:idVilao/feiticos", function (req, res) {
    dashboardController.buscarFeiticosContraVilao(req, res);
});

router.get("/partidas/:idUsuario", function (req, res) {
    dashboardController.buscarPartidas(req, res);
});

module.exports = router;