var feiticosModel = require("../models/feiticosModel");

function listarFeiticosVilao(req, res) {
    var idVilao = Number(req.params.idVilao);

    if(!Number.isInteger(idVilao) || idVilao <= 0) {
        res.status(400).send("O id do vilão precisa ser um número válido.");
        return;
    }

    feiticosModel.listarFeiticosVilao(idVilao)
        .then(function (resultadoFeiticosVilao) {
            console.log(`\nResultados encontrados: ${resultadoFeiticosVilao.length}`);

            if (resultadoFeiticosVilao.length > 0) {
                res.status(200).json(resultadoFeiticosVilao);
            } else {
                // mensagem genérica: caso nao encontrar o resultado esperado
                res.status(204).send("Acesso ao banco está OK, mas nenhum feitiço foi encontrado");
            }
            })
        .catch(function (erro) {
                console.log(erro);
                console.log("\nHouve um erro ao buscar feitiços! Não foi possível acessar o banco de dados. Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
        }


module.exports = {
    listarFeiticosVilao
}