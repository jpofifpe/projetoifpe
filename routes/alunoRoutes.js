const express = require("express");
const routes = express.Router();
const alunoController = require("../controllers/alunoController");
const auth = require("../middlewares/usuarioAuth");

routes.get("/alunos", auth, alunoController.relatorio);
routes.get("/alunos/cadastrar", auth, alunoController.cadastrarGet);
routes.post("/alunos", auth, alunoController.cadastrarPost);
routes.get("/alunos/remover/:mat", auth, alunoController.remover);
routes.get("/alunos/atualizar/:mat", auth, alunoController.atualizarGet);
routes.post("/alunos/atualizar", auth, alunoController.atualizarPost);
routes.get("/alunos/:mat", auth, alunoController.detalhar);

module.exports = routes;