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

function buscarRankingViloes(idUsuario, periodo, data) {
    var instrucaoSql = `
        SELECT v.idVilao, v.nome AS vilao, v.imagem, v.descricao,
            COUNT(*) AS duelos,
            IFNULL(SUM(p.vitoria), 0) AS vitorias
        FROM partida p
        JOIN vilao v ON v.idVilao = p.fkVilao
        WHERE p.fkUsuario = ${idUsuario} AND p.dtHoraFinal IS NOT NULL
        ${montarFiltroPeriodo(periodo, data)}
        GROUP BY v.idVilao, v.nome, v.imagem, v.descricao
        ORDER BY duelos DESC, vitorias DESC;`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarResumoVilao(idUsuario, idVilao, periodo, data) {
    var instrucaoSql = `
        SELECT v.nome AS vilao, v.imagem,
            COUNT(p.idPartida) AS duelos,
            IFNULL(SUM(p.vitoria), 0) AS vitorias,
            COUNT(p.idPartida) - IFNULL(SUM(p.vitoria), 0) AS derrotas,
            SEC_TO_TIME(ROUND(IFNULL(AVG(TIMESTAMPDIFF(SECOND, p.dtHoraInicio, p.dtHoraFinal)), 0))) AS tempoMedio
        FROM vilao v
        LEFT JOIN partida p ON p.fkVilao = v.idVilao
            AND p.fkUsuario = ${idUsuario}
            AND p.dtHoraFinal IS NOT NULL
            ${montarFiltroPeriodo(periodo, data)}
        WHERE v.idVilao = ${idVilao}
        GROUP BY v.idVilao, v.nome, v.imagem;`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarFeiticosContraVilao(idUsuario, idVilao, periodo, data) {
    var instrucaoSql = `
        SELECT f.nome AS feitico, f.tipo, SUM(uf.quantidade) AS vezesUsado
        FROM usoFeitico uf
        JOIN partida p ON p.idPartida = uf.fkPartida
        JOIN feitico f ON f.idFeitico = uf.fkFeitico
        WHERE p.fkUsuario = ${idUsuario} AND p.fkVilao = ${idVilao}
        ${montarFiltroPeriodo(periodo, data)}
        GROUP BY f.idFeitico, f.nome, f.tipo
        ORDER BY vezesUsado DESC;`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarPartidas(idUsuario, periodo, data) {
    var instrucaoSql = `
        SELECT p.idPartida,
            DATE_FORMAT(p.dtHoraInicio, '%d/%m/%Y %H:%i') AS dataHora,
            v.nome AS vilao,
            IFNULL(SUM(uf.quantidade), 0) AS feiticosUsados,
            p.vitoria,
            p.pontosExp,
            SEC_TO_TIME(TIMESTAMPDIFF(SECOND, p.dtHoraInicio, p.dtHoraFinal)) AS duracao
        FROM partida p
        JOIN vilao v ON v.idVilao = p.fkVilao
        LEFT JOIN usoFeitico uf ON uf.fkPartida = p.idPartida
        WHERE p.fkUsuario = ${idUsuario} AND p.dtHoraFinal IS NOT NULL
        ${montarFiltroPeriodo(periodo, data)}
        GROUP BY p.idPartida, v.nome, p.vitoria, p.pontosExp, p.dtHoraInicio, p.dtHoraFinal
        ORDER BY p.dtHoraInicio DESC;`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    buscarResumo,
    buscarVilaoMaisEnfrentado,
    buscarFeiticosMaisUsados,
    buscarRankingViloes,
    buscarResumoVilao,
    buscarFeiticosContraVilao,
    buscarPartidas
};
