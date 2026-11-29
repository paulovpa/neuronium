var database = require("../database/config");

function montarFiltroPeriodo(periodo, data) {
    if (periodo == "dia") {
        return `AND DATE(p.dtHoraInicio) = '${data}'`;
    } else if (periodo == "hoje") {
        return `AND DATE(p.dtHoraInicio) = CURDATE()`;
    } else if (periodo == "7" || periodo == "15" || periodo == "30") {
        return `AND DATE(p.dtHoraInicio) >= CURDATE() - INTERVAL ${Number(periodo) - 1} DAY`;
    } else {
        return "";
    }
}

function buscarResumo(idUsuario, periodo, data) {
    var instrucaoSql = `
        SELECT
            COUNT(*) AS partidasJogadas,
            SEC_TO_TIME(IFNULL(SUM(TIMESTAMPDIFF(SECOND, p.dtHoraInicio, p.dtHoraFinal)), 0)) AS tempoJogado,
            IFNULL(SUM(p.pontosExp), 0) AS pontosGanhos,
            IFNULL(SUM(p.vitoria), 0) AS vitorias,
            COUNT(*) - IFNULL(SUM(p.vitoria), 0) AS derrotas
        FROM partida p
        WHERE p.fkUsuario = ${idUsuario} AND p.dtHoraFinal IS NOT NULL
        ${montarFiltroPeriodo(periodo, data)};`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarVilaoMaisEnfrentado(idUsuario, periodo, data) {
    var instrucaoSql = `
        SELECT v.idVilao, v.nome AS vilao, COUNT(*) AS vezesEnfrentado
        FROM partida p
        JOIN vilao v ON v.idVilao = p.fkVilao
        WHERE p.fkUsuario = ${idUsuario} AND p.dtHoraFinal IS NOT NULL
        ${montarFiltroPeriodo(periodo, data)}
        GROUP BY v.idVilao, v.nome
        ORDER BY vezesEnfrentado DESC
        LIMIT 1;`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}


function buscarFeiticosMaisUsados(idUsuario, periodo, data) {
    var instrucaoSql = `
        SELECT f.nome AS feitico, SUM(uf.quantidade) AS vezesUsado
        FROM usoFeitico uf
        JOIN partida p ON p.idPartida = uf.fkPartida
        JOIN feitico f ON f.idFeitico = uf.fkFeitico
        WHERE p.fkUsuario = ${idUsuario}
        ${montarFiltroPeriodo(periodo, data)}
        GROUP BY f.idFeitico, f.nome
        ORDER BY vezesUsado DESC
        LIMIT 5;`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    buscarResumo,
    buscarVilaoMaisEnfrentado,
    buscarFeiticosMaisUsados
};
