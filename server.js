const express = require ('express'); // importa o express
const path = require('path'); // impota o modulo path
require("dotenv").config(); // carrega as variaveis do aruivo .env

const {
  cadastrarUsuario,
  realizarLogin,
  exibirSucesso // importa as funçoes do controller
} = require("./controllers/authController");
const app = express(); // cria a aplicaçao express
const conexao = require("./config/database"); // importa a conexao do banco de dados

conexao.getConnection()
  .then(() => {
    console.log("Banco de dados conectado com sucesso!");
  })
  .catch((erro) => {
    console.log("Erro ao conectar o banco de dados.", erro);
  });

// define a porta do servidor

const PORT = process.env.PORT || 3000;

// middleware para ler dados enviados por formulario HTML
app.use(express.urlencoded({ extended: true}));

// middleware para ler dados em JSON
app.use(express.json());

// middleware para servir arquivos estaticos da pasta public
app.use(express.static(path.join(__dirname, "public")));

// rota inicial: redireciona o usuario para a tela de login
app.get("/", (req, res) => {
  res.redirect("/login.html");
});

// definiçao dos Endpoint
app.post("/cadastro", cadastrarUsuario);
app.post("/login", realizarLogin);
app.get("/sucesso", exibirSucesso)

// inicializaçao do servidor
app.listen(PORT, () => {
  console.log(`servidor rodando em http://localhost:${PORT}`);
});