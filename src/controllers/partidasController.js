var partidasModel = require("../models/partidasModel");


function idValido(valor) {
    return Number.isInteger(valor) && valor > 0;
}

function calcularPontos(vitoria, hpRestante) {
    if (vitoria == 0) {
        return 0;
    }
    return 100 + hpRestante;
}


function iniciarPartida(req, res) {
    var idUsuario = Number(req.body.idUsuario);
    var idVilao = Number(req.body.idVilao);

    if (!idValido(idUsuario) || !idValido(idVilao)) {
        res.status(400).send("idUsuario e idVilao precisam ser números válidos.");
        return;
    }

        partidasModel.iniciarPartida(idUsuario, idVilao)
            .then(function (resultadoIniciar) {
                console.log(`\nResultados encontrados: ${resultadoIniciar.length}`);

                res.status(201).json({ idPartida: resultadoIniciar.insertId});
            })
            .catch(function (erro) {
                console.log(erro);
                console.log("\nHouve um erro ao iniciar partida! Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
    }


function finalizarPartida(req, res) {
    var idPartida = Number(req.body.idPartida);
    var vitoria = Number(req.body.vitoria);
    var hpRestante = Number(req.body.hpRestante);
    var usos = req.body.usos;

    if (!idValido(idPartida)) {
        res.status(400).send("idPartida precisa ser um número válido.");
        return;
    }
    if (vitoria != 0 && vitoria != 1) {
        res.status(400).send("vitoria precisa ser 0 ou 1.");
        return;
    }
    if (!Number.isInteger(hpRestante) || hpRestante < 0 || hpRestante > 100) {
        res.status(400).send("hpRestante precisa ser um número inteiro de 0 a 100.");
        return;
    }
    if (!Array.isArray(usos)) {
        res.status(400).send("usos precisa ser uma lista.");
        return;
    }
    for (var i = 0; i < usos.length; i++) {
        usos[i].idFeitico = Number(usos[i].idFeitico);
        usos[i].quantidade = Number(usos[i].quantidade);
        if (!idValido(usos[i].idFeitico) || !idValido(usos[i].quantidade)) {
            res.status(400).send("Cada uso precisa ter idFeitico e quantidade válidos.");
            return;
        }
    }

    var pontosExp = calcularPontos(vitoria, hpRestante);  

    partidasModel.finalizarPartida(idPartida, vitoria, pontosExp)
        .then(function (resultado) {
            // affectedRows = 0: a partida não existe ou já tinha sido finalizada
            if (resultado.affectedRows == 0) {
                res.status(404).send("Partida não encontrada ou já finalizada.");
                return;
            }
            if (usos.length == 0) {
                res.status(200).json({ pontosExp: pontosExp });
                return;
            }
            return partidasModel.registrarUsoFeitico(idPartida, usos)
                .then(function () {
                    res.status(200).json({ pontosExp: pontosExp }); 
                });
        })
        .catch(function (erro) {
            console.log("\nHouve um erro ao finalizar a partida! Erro: ", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });

}


module.exports = {
    iniciarPartida,
    finalizarPartida
}