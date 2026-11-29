var database = require("../database/config");

function iniciarPartida(idUsuario, idVilao) {
    console.log("PARTIDA INICIADA: - usuário:", idUsuario, "vilão:", idVilao);

    // insere na tabela partida a fk do usuario logado e fk do vilao carregado pelo viloes.js
    var instrucaoSql = `
        INSERT INTO partida (fkUsuario, fkVilao)
        VALUES (${idUsuario}, ${idVilao});`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

// a linha da partida já existe, entao essa funcao da um update com id da partida, se teve vitoria e pontos xp
function finalizarPartida(idPartida, vitoria, pontosExp) {
    console.log("PARTIDA FINALIZADA:", idPartida, "vitória:", vitoria, "pontos:", pontosExp);

    // mysql.escape() coloca as aspas e protege a query contra SQL Injection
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

    // map transforma cada objetos no texto no formato correto que o INSERT aceita para poder inserir no banco
    var linhas = usos.map(function (uso) {
        return `(${idPartida}, ${uso.idFeitico}, ${uso.quantidade})`;
    })

    // no INSERT o join pega a variavel lista e 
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