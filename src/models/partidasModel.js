var database = require("../database/config");

function iniciarPartida(idUsuario, idVilao) {
    console.log("PARTIDA INICIADA: - usuário:", idUsuario, "vilão:", idVilao);

    var instrucaoSql = `
        INSERT INTO partida (fkUsuario, fkVilao)
        VALUES (${idUsuario}, ${idVilao});`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function finalizarPartida(idPartida, vitoria, pontosExp) {
    console.log("PARTIDA FINALIZADA:", idPartida, "vitória:", vitoria, "pontos:", pontosExp);

    var instrucaoSql = `
        UPDATE partida
        SET vitoria = ${vitoria}, pontosExp = ${pontosExp}, dtHoraFinal = NOW()
        WHERE idPartida = ${idPartida} AND dtHoraFinal IS NULL;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function registrarUsoFeitico(idPartida, usos) {
    console.log("Registrando uso dos feitiços da partida:", idPartida, usos);

    var linhas = usos.map(function (uso) {
        return `(${idPartida}, ${uso.idFeitico}, ${uso.quantidade})`;
    })

    var instrucaoSql = `
        INSERT INTO usoFeitico (fkPartida, fkFeitico, quantidade) VALUES ${linhas.join(", ")};
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    iniciarPartida,
    finalizarPartida,
    registrarUsoFeitico
};