var express = require("express");
var router = express.Router();

var viloesController = require("../controllers/viloesController");

router.get("/", function (req, res) {
    viloesController.listarViloes(req, res);
})

module.exports = router;