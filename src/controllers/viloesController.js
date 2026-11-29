var viloesModel = require("../models/viloesModel");

function listarViloes(req, res) {

    viloesModel.listarViloes()
        .then(function (resultadoViloes) {
            console.log(`\nResultados encontrados: ${resultadoViloes.length}`);

            if (resultadoViloes.length > 0) {
                res.status(200).json(resultadoViloes);
            } else {
                // mensagem genérica: caso nao encontrar o resultado esperado
                res.status(204).send("Acesso ao banco está OK, mas nenhum vilão foi encontrado");
            }
            })
        .catch(function (erro) {
                console.log(erro);
                console.log("\nHouve um erro ao buscar vilões! Não foi possível acessar o banco de dados. Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
        }


module.exports = {
    listarViloes
}