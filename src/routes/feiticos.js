var express = require("express");
var router = express.Router();

var feiticosController = require("../controllers/feiticosController");


router.get("/vilao/:idVilao", function (req, res) {
    feiticosController.listarFeiticosVilao(req, res);
})

module.exports = router;