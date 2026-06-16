// aqui criaremos a conexao com o banco de dados

// importa o mysql2
const mysql = require('mysql2/promise');

// carrega as variaveis de .env
require("dotenv").config();

// crando a conexao com o banco de dados
const conexao = mysql.createPool({
  host: process.env.BD_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NOME
})

// exporta a conexao
module.exports = conexao;