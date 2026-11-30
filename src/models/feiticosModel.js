var database = require("../database/config");

function listarFeiticosVilao(idVilao) {
    // busca o feitico para inserir no jogo de acordo com o vilao
    var instrucaoSql = `
        SELECT f.idFeitico, f.nome, f.descricao, f.tipo,
            f.imagem, f.valorHp, f.valorMagia, f.valorEnergia, f.efeitoDano,
            f.requisitoHp, f.requisitoMagia, f.requisitoEnergia
        FROM feitico f
        JOIN vilaoFeitico vf ON vf.fkFeitico = f.idFeitico
        WHERE vf.fkVilao = ${idVilao}`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    listarFeiticosVilao
};