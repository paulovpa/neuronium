DROP DATABASE IF EXISTS neuronium;

CREATE DATABASE IF NOT EXISTS neuronium;

USE neuronium;

CREATE TABLE usuario (
	idUsuario INT PRIMARY KEY AUTO_INCREMENT,
	nome VARCHAR(60) NOT NULL,
	email VARCHAR(100) NOT NULL UNIQUE,
	senha VARCHAR(50) NOT NULL,
	dtCadastro DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE vilao (
	idVilao INT PRIMARY KEY AUTO_INCREMENT,
	nome VARCHAR(45) NOT NULL,
	poder VARCHAR(45),
	descricao VARCHAR(200),
	inicialHp INT NOT NULL,
	danoHp INT DEFAULT 0,
	danoMagia INT DEFAULT 0,
	danoEnergia INT DEFAULT 0,
	dialogoVilao VARCHAR(200),
	imagem VARCHAR(200)
);

CREATE TABLE feitico (
	idFeitico INT PRIMARY KEY AUTO_INCREMENT,
	nome VARCHAR(45) NOT NULL,
	descricao VARCHAR(200),
	tipo VARCHAR(20) NOT NULL,
	imagem VARCHAR(200),
	valorHp INT DEFAULT 0,
	valorMagia INT DEFAULT 0,
	valorEnergia INT DEFAULT 0,
	efeitoDano INT DEFAULT 0,
	requisitoHp INT DEFAULT 0,
	requisitoMagia INT DEFAULT 0,
	requisitoEnergia INT DEFAULT 0,
	CONSTRAINT chk_tipo CHECK (tipo IN ('ataque', 'utilidade', 'armadilha')),
	CONSTRAINT chk_requisitos CHECK (requisitoHp >= 0 AND requisitoMagia >= 0 AND requisitoEnergia >= 0)
);

CREATE TABLE vilaoFeitico (
	fkVilao INT,
	fkFeitico INT,
	PRIMARY KEY (fkVilao, fkFeitico),
	CONSTRAINT fk_vilaoFeitico_vilao FOREIGN KEY (fkVilao) REFERENCES vilao(idVilao),
	CONSTRAINT fk_vilaoFeitico_feitico FOREIGN KEY (fkFeitico) REFERENCES feitico(idFeitico)
);

CREATE TABLE partida (
	idPartida INT PRIMARY KEY AUTO_INCREMENT,
	pontosExp INT DEFAULT 0,
	vitoria TINYINT,
	dtHoraInicio DATETIME DEFAULT CURRENT_TIMESTAMP,
	dtHoraFinal DATETIME,
	fkUsuario INT NOT NULL,
	fkVilao INT NOT NULL,
	CONSTRAINT chk_vitoria CHECK (vitoria IN (0, 1)),
	CONSTRAINT fk_partida_usuario FOREIGN KEY (fkUsuario) REFERENCES usuario(idUsuario),
	CONSTRAINT fk_partida_vilao FOREIGN KEY (fkVilao) REFERENCES vilao(idVilao)
);

CREATE TABLE usoFeitico (
	fkPartida INT,
	fkFeitico INT,
	quantidade INT NOT NULL DEFAULT 1,
	PRIMARY KEY (fkPartida, fkFeitico),
	CONSTRAINT fk_usoFeitico_partida FOREIGN KEY (fkPartida) REFERENCES partida(idPartida),
	CONSTRAINT fk_usoFeitico_feitico FOREIGN KEY (fkFeitico) REFERENCES feitico(idFeitico)
);

INSERT INTO vilao (nome, poder, descricao, inicialHp, danoHp, danoMagia, danoEnergia, dialogoVilao, imagem) VALUES
('Mr. Depois', 'Depois Eu Faço',
 'Diante de uma tarefa difícil, o cérebro prefere a recompensa imediata. Adiar alivia na hora, mas aumenta a ansiedade depois.',
 150, 0, 25, 0,
 'Essa tarefa é grande demais pra hoje... Que tal só mais um vídeo? Amanhã você começa.',
 '../assets/game/viloes/mr-depois.gif'),

('Madrugante', 'Madrugada Sem Fim',
 'Dormir mal prejudica a atenção, as decisões e a memória. Compensar o cansaço com café à noite só prolonga o ciclo.',
 150, 0, 0, 25,
 'Você não dormiu. Sem rotina, sem descanso... Que tal outro café para aguentar mais uma madrugada?',
 '../assets/game/viloes/madrugante.gif'),

('Sussurrador', 'E Se Der Tudo Errado?',
 'Na ansiedade, a amígdala dispara o alarme do corpo: o coração acelera e a respiração encurta. Respirar devagar ajuda a desligá-lo.',
 150, 25, 25, 0,
 'Seu coração acelera, sua respiração encurta... E se tudo der errado? Pense nisso. Pense de novo.',
 '../assets/game/viloes/sussurrador.gif'),

('Dopamino', 'Plim!',
 'Notificações e feeds liberam dopamina na expectativa de algo novo. Por isso é difícil parar de rolar a tela, e cada interrupção quebra a atenção.',
 100, 0, 25, 0,
 'PLIM! 37 mensagens não lidas... E se uma for importante? Abre só uma. Depois rola só mais um pouquinho...',
 '../assets/game/viloes/dopamino.gif'),

('Burnaldo', 'Só Mais Essa Entrega',
 'O estresse constante mantém o cortisol alto até o corpo e a mente se esgotarem. Sem pausas e sem limites, o burnout chega.',
 100, 0, 0, 50,
 'Já está cansado? Nem pense em parar. Aceite mais esse trabalho, só mais esse...',
 '../assets/game/viloes/burnaldo.gif'),

('O Impostor', 'Você Não Merece Estar Aqui',
 'O cérebro dá mais peso às falhas do que aos acertos. Comparar-se com os outros faz duvidar até das conquistas reais.',
 150, 25, 25, 0,
 'Todos aqui são mais talentosos que você. Cedo ou tarde vão descobrir que você é uma fraude.',
 '../assets/game/viloes/o-impostor.gif'),

('Empedrado', 'Fica Mais Um Pouco',
 'O exercício libera endorfinas e melhora o humor. Ficar parado reduz a disposição e torna cada vez mais difícil levantar.',
 150, 0, 0, 25,
 'Pra que levantar? Você está sem energia nenhuma... Fique no sofá, só mais um episódio.',
 '../assets/game/viloes/empedrado.gif'),

('Dama Solitária', 'Ninguém Se Importa',
 'Conexões sociais liberam ocitocina e reduzem o estresse. O isolamento faz parecer que ninguém se importa e afeta a saúde.',
 150, 25, 25, 0,
 'Ninguém vai responder. Fique aqui, sozinho, onde é seguro. Pra que incomodar seus amigos?',
 '../assets/game/viloes/dama-solitaria.gif'),

('Perfecta', 'Ainda Não Está Bom',
 'O medo de errar é tratado pelo cérebro como ameaça. A busca pelo impecável leva a refazer, adiar e nem começar.',
 150, 0, 25, 0,
 'Ainda não está perfeito. Refaça. De novo. Se não for impecável, nem comece.',
 '../assets/game/viloes/perfecta.gif'),

('Senhor Branco', 'Branco Total',
 'A memória se fixa com o sono e as revisões. Estudar um pouco ao longo dos dias reforça o caminho neural que seu cérebro faz até as informações.',
 100, 25, 25, 25,
 'Na hora da prova, tudo vai sumir da sua mente. Obliviate!',
 '../assets/game/viloes/senhor-branco.gif');

INSERT INTO feitico (nome, descricao, tipo, imagem, valorHp, valorMagia, valorEnergia, efeitoDano, requisitoHp, requisitoMagia, requisitoEnergia) VALUES
('Micrus Tarefus', 'Dividir a tarefa em passos pequenos gera pequenas vitórias e a dopamina para continuar.', 'ataque', '../assets/game/itens/micrus-tarefus.png', 0, -25, -25, 50, 0, 25, 25),
('Organizus Ambientus', 'Tirar as distrações do ambiente libera o cérebro para focar.', 'utilidade', '../assets/game/itens/organizus-ambientus.png', 0, 50, -25, 0, 0, 0, 25),
('Scrollum Infinitus', 'Rolar o feed dá prazer imediato, mas cada vídeo rouba foco e energia.', 'armadilha', '../assets/game/itens/scrollum.png', 25, -50, -25, 0, 0, 50, 25),
('Ritualis Noturnus', 'Dormir e acordar no mesmo horário, sem telas antes de deitar, regula o relógio biológico.', 'ataque', '../assets/game/itens/ritualis-noturnus.png', 0, -25, -25, 50, 0, 25, 25),
('Cochilus Breve', 'Um cochilo de até 20 minutos recupera o alerta sem atrapalhar o sono da noite.', 'utilidade', '../assets/game/itens/cochilus-breve.png', 0, -25, 50, 0, 0, 25, 0),
('Cafeinus Noturnus', 'A cafeína age por horas no corpo: à noite, dá energia agora e rouba o sono de depois.', 'armadilha', '../assets/game/itens/cafe.webp', -50, -25, 50, 0, 50, 25, 0),
('Respirus Profundus', 'A respiração lenta e profunda ativa o nervo vago e acalma a resposta de alerta do corpo.', 'ataque', '../assets/game/itens/respirus-profundus.png', 0, -25, 0, 50, 0, 25, 0),
('Meditus', 'Meditar exige esforço para mudar de estado, mas fortalece o foco e o bem-estar.', 'utilidade', '../assets/game/itens/meditus.png', 0, 50, -25, 0, 0, 0, 25),
('Ruminatio', 'Repensar o problema várias vezes dá sensação de controle, mas esgota a energia sem resolver nada.', 'armadilha', '../assets/game/itens/ruminatio.png', 0, 25, -50, 0, 0, 0, 50),
('Pomodorus Focus', 'Blocos de 25 minutos de foco total, deixando as mensagens só para o intervalo.', 'ataque', '../assets/game/itens/pomodorus-focus.png', 0, -50, 0, 50, 0, 50, 0),
('Silencius Notificatus', 'Silenciar as notificações corta o ciclo de expectativa e devolve o foco.', 'utilidade', '../assets/game/itens/silencius-notificatus.png', 0, 50, -25, 0, 0, 0, 25),
('Limitus Saudavel', 'Dizer não e impor limites custa energia na hora, mas apaga o fogo do esgotamento.', 'ataque', '../assets/game/itens/limitus-saudavel.png', 0, -25, -50, 50, 0, 25, 50),
('Pausa Restaurativa', 'Um descanso real, sem trabalho e sem culpa, recupera toda a energia.', 'utilidade', '../assets/game/itens/pausa-restaurativa.png', 0, -25, 100, 0, 0, 25, 0),
('Multitarefus', 'Fazer tudo ao mesmo tempo dá sensação de dar conta, mas o cérebro só alterna tarefas e o foco se esgota.', 'armadilha', '../assets/game/itens/multitarefus.png', 25, -50, 0, 0, 0, 50, 0),
('Autocompassius', 'Falar consigo mesmo como falaria com um amigo reduz a autocrítica e a sensação de ameaça.', 'ataque', '../assets/game/itens/autocompassius.png', 0, -25, -25, 50, 0, 25, 25),
('Diarium Conquistas', 'Registrar o que você já conquistou equilibra a tendência do cérebro de lembrar mais das falhas.', 'utilidade', '../assets/game/itens/diarium-conquistas.png', 0, 50, -25, 0, 0, 0, 25),
('Comparatio', 'Comparar-se aos outros motiva por um instante, mas fere a autoestima.', 'armadilha', '../assets/game/itens/comparatio.png', -50, 25, 0, 0, 50, 0, 0),
('Movimentus Corporis', 'A atividade física libera endorfinas e BDNF, que melhoram o humor e a disposição.', 'ataque', '../assets/game/itens/movimentus-corporis.png', 0, -25, -25, 50, 0, 25, 25),
('Cafeinus', 'Um café antes do exercício dá energia para começar, mas acelera o corpo: use com moderação.', 'utilidade', '../assets/game/itens/cafe.webp', -25, -25, 50, 0, 25, 25, 0),
('Maratonus Sofá', 'Maratonar séries dá conforto agora, mas o corpo parado fica cada vez mais sem energia.', 'armadilha', '../assets/game/itens/maratonus-sofa.png', 25, -25, -50, 0, 0, 25, 50),
('Conexus Amicus', 'Conversar com alguém de confiança libera ocitocina e reduz o estresse.', 'ataque', '../assets/game/itens/conexus-amicus.png', 0, -25, -25, 50, 0, 25, 25),
('Gratitudinis', 'Anotar pelo que você é grato desloca a atenção para o que é positivo.', 'utilidade', '../assets/game/itens/gratitudinis.png', 0, 50, -25, 0, 0, 0, 25),
('Reclusus', 'Se isolar poupa a energia de interagir, mas aprofunda a tristeza.', 'armadilha', '../assets/game/itens/reclusus.png', 0, -50, 25, 0, 0, 50, 0),
('Feitus Perfeitus', 'Feito é melhor que perfeito: entregar algo bom já vence a paralisia.', 'ataque', '../assets/game/itens/feitus-perfeitus.png', 0, -25, -25, 50, 0, 25, 25),
('Palacium Mentis', 'Associar o conteúdo a lugares conhecidos (método de loci) torna a memória mais forte.', 'ataque', '../assets/game/itens/palacium-mentis.png', 0, -50, 0, 50, 0, 50, 0),
('Quietus Mentis', 'Alguns minutos de olhos fechados, sem estímulos, depois de estudar ajudam o cérebro a fixar o que aprendeu.', 'utilidade', '../assets/game/itens/quietus-mentis.png', 0, 50, 25, 0, 0, 0, 0),
('Decoreba de Véspera', 'Estudar tudo na véspera dá sensação de preparo, mas sem sono e revisão a memória não se fixa.', 'armadilha', '../assets/game/itens/decoreba-de-vespera.png', 25, -25, -50, 0, 0, 25, 50);

INSERT INTO vilaoFeitico (fkVilao, fkFeitico) VALUES
(1, 1), (1, 2), (1, 3),
(2, 4), (2, 5), (2, 6),
(3, 7), (3, 8), (3, 9),
(4, 10), (4, 11), (4, 3),
(5, 12), (5, 13), (5, 14),
(6, 15), (6, 16), (6, 17),
(7, 18), (7, 19), (7, 20),
(8, 21), (8, 22), (8, 23),
(9, 24), (9, 1), (9, 8),
(10, 25), (10, 26), (10, 27);

INSERT INTO usuario (nome, email, senha) VALUES
('Paulo', 'paulo@neuronium.com', 'Paulo123!');

INSERT INTO partida (pontosExp, vitoria, dtHoraInicio, dtHoraFinal, fkUsuario, fkVilao) VALUES
(150, 1, '2026-11-25 19:00:00', '2026-11-25 19:03:20', 1, 1),
(0,   0, '2026-11-26 21:10:00', '2026-11-26 21:13:05', 1, 2),
(120, 1, '2026-11-27 18:30:00', '2026-11-27 18:32:40', 1, 5);

INSERT INTO usoFeitico (fkPartida, fkFeitico, quantidade) VALUES
(1, 1, 3), (1, 2, 1),
(2, 4, 2), (2, 6, 2),
(3, 12, 2), (3, 13, 1);

SELECT idUsuario, nome, email FROM usuario WHERE email = 'paulo@neuronium.com' AND senha = 'Paulo123!';

SELECT idVilao, nome, poder, descricao, inicialHp,
	danoHp, danoMagia, danoEnergia, dialogoVilao, imagem FROM vilao;

SELECT f.idFeitico, f.nome, f.descricao, f.tipo,
	f.imagem, f.valorHp, f.valorMagia, f.valorEnergia, f.efeitoDano,
	f.requisitoHp, f.requisitoMagia, f.requisitoEnergia
FROM feitico f
JOIN vilaoFeitico vf ON vf.fkFeitico = f.idFeitico
WHERE vf.fkVilao = 1;

SELECT
	COUNT(*) AS partidasJogadas,
	SEC_TO_TIME(IFNULL(SUM(TIMESTAMPDIFF(SECOND, p.dtHoraInicio, p.dtHoraFinal)), 0)) AS tempoJogado,
	IFNULL(SUM(p.pontosExp), 0) AS pontosGanhos,
	IFNULL(SUM(p.vitoria), 0) AS vitorias,
	COUNT(*) - IFNULL(SUM(p.vitoria), 0) AS derrotas
FROM partida p
WHERE p.fkUsuario = 1 AND p.dtHoraFinal IS NOT NULL;

SELECT v.idVilao, v.nome AS vilao, COUNT(*) AS vezesEnfrentado
FROM partida p
JOIN vilao v ON v.idVilao = p.fkVilao
WHERE p.fkUsuario = 1 AND p.dtHoraFinal IS NOT NULL
GROUP BY v.idVilao, v.nome
ORDER BY vezesEnfrentado DESC
LIMIT 1;

SELECT f.nome AS feitico, SUM(uf.quantidade) AS vezesUsado
FROM usoFeitico uf
JOIN partida p ON p.idPartida = uf.fkPartida
JOIN feitico f ON f.idFeitico = uf.fkFeitico
WHERE p.fkUsuario = 1
GROUP BY f.idFeitico, f.nome
ORDER BY vezesUsado DESC
LIMIT 5;

SELECT v.idVilao, v.nome AS vilao, v.imagem, v.descricao,
	COUNT(*) AS duelos,
	IFNULL(SUM(p.vitoria), 0) AS vitorias
FROM partida p
JOIN vilao v ON v.idVilao = p.fkVilao
WHERE p.fkUsuario = 1 AND p.dtHoraFinal IS NOT NULL
GROUP BY v.idVilao, v.nome, v.imagem, v.descricao
ORDER BY duelos DESC, vitorias DESC;

SELECT v.nome AS vilao, v.imagem,
	COUNT(p.idPartida) AS duelos,
	IFNULL(SUM(p.vitoria), 0) AS vitorias,
	COUNT(p.idPartida) - IFNULL(SUM(p.vitoria), 0) AS derrotas,
	SEC_TO_TIME(ROUND(IFNULL(AVG(TIMESTAMPDIFF(SECOND, p.dtHoraInicio, p.dtHoraFinal)), 0))) AS tempoMedio
FROM vilao v
LEFT JOIN partida p ON p.fkVilao = v.idVilao
	AND p.fkUsuario = 1
	AND p.dtHoraFinal IS NOT NULL
WHERE v.idVilao = 1
GROUP BY v.idVilao, v.nome, v.imagem;

SELECT f.nome AS feitico, f.tipo, SUM(uf.quantidade) AS vezesUsado
FROM usoFeitico uf
JOIN partida p ON p.idPartida = uf.fkPartida
JOIN feitico f ON f.idFeitico = uf.fkFeitico
WHERE p.fkUsuario = 1 AND p.fkVilao = 1
GROUP BY f.idFeitico, f.nome, f.tipo
ORDER BY vezesUsado DESC;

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
WHERE p.fkUsuario = 1 AND p.dtHoraFinal IS NOT NULL
GROUP BY p.idPartida, v.nome, p.vitoria, p.pontosExp, p.dtHoraInicio, p.dtHoraFinal
ORDER BY p.dtHoraInicio DESC;
