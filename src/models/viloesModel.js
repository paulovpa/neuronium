var database = require("../database/config");

function listarViloes() {
    var instrucaoSql = `
        SELECT idVilao, nome, poder, descricao, inicialHp, 
        danoHp, danoMagia, danoEnergia, dialogoVilao, imagem FROM vilao`;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    listarViloes
};