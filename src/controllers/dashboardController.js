var dashboardModel = require("../models/dashboardModel");

function idValido(valor) {
  return Number.isInteger(valor) && valor > 0;
}

function dataValida(data) {
  var partes = data.split("-");

  if (partes.length != 3) {
    return false;
  }

  var ano = partes[0];
  var mes = partes[1];
  var dia = partes[2];

  if (ano.length != 4 || mes.length != 2 || dia.length != 2) {
    return false;
  }

  return (
    Number.isInteger(Number(ano)) &&
    Number.isInteger(Number(mes)) &&
    Number.isInteger(Number(dia))
  );
}

function periodoValido(periodo, data) {
  if (periodo == "dia") {
    return dataValida(data);
  }
  return (
    periodo == "hoje" ||
    periodo == "7" ||
    periodo == "15" ||
    periodo == "30" ||
    periodo == "todos"
  );
}

function buscarResumo(req, res) {
  var idUsuario = Number(req.params.idUsuario);
  var periodo = req.query.periodo || "todos";
  var data = req.query.data || "";

  if (!idValido(idUsuario)) {
    res.status(400).send("idUsuario precisa ser um número válido.");
    return;
  }
  if (!periodoValido(periodo, data)) {
    res.status(400).send("Período ou data inválidos.");
    return;
  }

  dashboardModel
    .buscarResumo(idUsuario, periodo, data)
    .then(function (resultado) {
      res.status(200).json(resultado[0]);
    })
    .catch(function (erro) {
      console.log(
        "\nHouve um erro ao buscar o resumo! Erro: ",
        erro.sqlMessage,
      );
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarVilaoMaisEnfrentado(req, res) {
  var idUsuario = Number(req.params.idUsuario);
  var periodo = req.query.periodo || "todos";
  var data = req.query.data || "";

  if (!idValido(idUsuario)) {
    res.status(400).send("idUsuario precisa ser um número válido.");
    return;
  }
  if (!periodoValido(periodo, data)) {
    res.status(400).send("Período ou data inválidos.");
    return;
  }

  dashboardModel
    .buscarVilaoMaisEnfrentado(idUsuario, periodo, data)
    .then(function (resultado) {
      if (resultado.length == 0) {
        res.status(204).send();
        return;
      }
      res.status(200).json(resultado[0]);
    })
    .catch(function (erro) {
      console.log(
        "\nHouve um erro ao buscar o vilão mais enfrentado! Erro: ",
        erro.sqlMessage,
      );
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarFeiticosMaisUsados(req, res) {
  var idUsuario = Number(req.params.idUsuario);
  var periodo = req.query.periodo || "todos";
  var data = req.query.data || "";

  if (!idValido(idUsuario)) {
    res.status(400).send("idUsuario precisa ser um número válido.");
    return;
  }
  if (!periodoValido(periodo, data)) {
    res.status(400).send("Período ou data inválidos.");
    return;
  }

  dashboardModel
    .buscarFeiticosMaisUsados(idUsuario, periodo, data)
    .then(function (resultado) {
      if (resultado.length == 0) {
        res.status(204).send();
        return;
      }
      res.status(200).json(resultado);
    })
    .catch(function (erro) {
      console.log(
        "\nHouve um erro ao buscar os feitiços mais usados! Erro: ",
        erro.sqlMessage,
      );
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarRankingViloes(req, res) {
  var idUsuario = Number(req.params.idUsuario);
  var periodo = req.query.periodo || "todos";
  var data = req.query.data || "";

  if (!idValido(idUsuario)) {
    res.status(400).send("idUsuario precisa ser um número válido.");
    return;
  }
  if (!periodoValido(periodo, data)) {
    res.status(400).send("Período ou data inválidos.");
    return;
  }

  dashboardModel
    .buscarRankingViloes(idUsuario, periodo, data)
    .then(function (resultado) {
      if (resultado.length == 0) {
        res.status(204).send();
        return;
      }
      res.status(200).json(resultado);
    })
    .catch(function (erro) {
      console.log(
        "\nHouve um erro ao buscar o ranking de vilões! Erro: ",
        erro.sqlMessage,
      );
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarResumoVilao(req, res) {
  var idUsuario = Number(req.params.idUsuario);
  var idVilao = Number(req.params.idVilao);
  var periodo = req.query.periodo || "todos";
  var data = req.query.data || "";

  if (!idValido(idUsuario) || !idValido(idVilao)) {
    res.status(400).send("idUsuario e idVilao precisam ser números válidos.");
    return;
  }
  if (!periodoValido(periodo, data)) {
    res.status(400).send("Período ou data inválidos.");
    return;
  }

  dashboardModel
    .buscarResumoVilao(idUsuario, idVilao, periodo, data)
    .then(function (resultado) {
      if (resultado.length == 0) {
        res.status(404).send("Vilão não encontrado.");
        return;
      }
      res.status(200).json(resultado[0]);
    })
    .catch(function (erro) {
      console.log(
        "\nHouve um erro ao buscar o resumo do vilão! Erro: ",
        erro.sqlMessage,
      );
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarFeiticosContraVilao(req, res) {
    var idUsuario = Number(req.params.idUsuario);
    var idVilao = Number(req.params.idVilao);
    var periodo = req.query.periodo || "todos";
    var data = req.query.data || "";

    if (!idValido(idUsuario) || !idValido(idVilao)) {
        res.status(400).send("idUsuario e idVilao precisam ser números válidos.");
        return;
    }
    if (!periodoValido(periodo, data)) {
        res.status(400).send("Período ou data inválidos.");
        return;
    }

    dashboardModel.buscarFeiticosContraVilao(idUsuario, idVilao, periodo, data)
        .then(function (resultado) {
            if (resultado.length == 0) {
                res.status(204).send(); // nenhum feitiço usado contra o vilão no período
                return;
            }
            res.status(200).json(resultado);
        })
        .catch(function (erro) {
            console.log("\nHouve um erro ao buscar os feitiços contra o vilão! Erro: ", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
}

function buscarPartidas(req, res) {
    var idUsuario = Number(req.params.idUsuario);
    var periodo = req.query.periodo || "todos";
    var data = req.query.data || "";

    if (!idValido(idUsuario)) {
        res.status(400).send("idUsuario precisa ser um número válido.");
        return;
    }
    if (!periodoValido(periodo, data)) {
        res.status(400).send("Período ou data inválidos.");
        return;
    }

    dashboardModel.buscarPartidas(idUsuario, periodo, data)
        .then(function (resultado) {
            if (resultado.length == 0) {
                res.status(204).send(); // nenhuma partida no período
                return;
            }
            res.status(200).json(resultado);
        })
        .catch(function (erro) {
            console.log("\nHouve um erro ao buscar as partidas! Erro: ", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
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
