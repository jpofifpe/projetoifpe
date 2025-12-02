const express = require("express");
const routes = express.Router();
const usuarioController = require("../controllers/usuarioController");
const auth = require("../middlewares/usuarioAuth");

routes.get("/usuarios", auth, usuarioController.relatorio);
routes.get("/usuarios/cadastrar", usuarioController.cadastrarGet);
routes.post("/usuarios", usuarioController.cadastrarPost);
routes.get("/usuarios/remover/:email", auth, usuarioController.remover);
routes.get("/usuarios/atualizar/:email", auth, usuarioController.atualizarGet);
routes.post("/usuarios/atualizar", auth, usuarioController.atualizarPost);
routes.get("/usuarios/login", usuarioController.loginGet);
routes.post("/usuarios/login", usuarioController.loginPost);
routes.get("/usuarios/logout", auth, usuarioController.logout);
routes.get("/usuarios/:email", auth, usuarioController.detalhar);

module.exports = routes;