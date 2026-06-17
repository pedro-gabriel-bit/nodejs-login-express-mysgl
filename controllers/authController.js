// importa a conexao com o banco de dados
const conexao = require("../config/database");

// função responsável por cadastrar um novo usuário
async function cadastrarUsuario(req, res) {
  try {
    // captura os dados vindos do formulário de cadastro
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
      return res.send(`
        <h1>Erro ao realizar cadastro</h1>
        <p>Preencha todos os campos.</p>
        <a href="/cadastro.html">Voltar</a>
      `);
    }

    // valida se já existe um usuário com o mesmo e-mail
    const [usuarioExistente] = await conexao.query(
      "SELECT * FROM usuario WHERE email = ?",
      [email]
    );

    // se o usuário já existir, redireciona para cadastro com mensagem de erro
    if (usuarioExistente.length > 0) {
      return res.redirect("/cadastro.html?erro=email");
    }

    // cadastra o usuário no banco de dados
    await conexao.query(
      "INSERT INTO usuario (nome, email, senha) VALUES (?, ?, ?)",
      [nome, email, senha]
    );

    // redireciona para a tela de login com aviso de sucesso
    res.redirect("/login.html?cadastro=sucesso");
  } catch (erro) {
    console.log("Erro ao cadastrar usuário:", erro);
    res.send("Erro ao cadastrar usuário");
  }
}

// função para realizar o login do usuário
async function realizarLogin(req, res) {
  try {
    // captura os dados vindos do corpo da requisição
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.redirect("/login.html?erro=campos");
    }

    // busca o usuário no banco de dados
    const [usuarios] = await conexao.query(
      "SELECT * FROM usuario WHERE email = ? AND senha = ?",
      [email, senha]
    );

    // se não encontrar usuário
    if (usuarios.length === 0) {
      return res.redirect("/login.html?erro=login");
    }

    // pega o usuário encontrado
    const usuario = usuarios[0];

    // redireciona para a página de sucesso
    res.redirect(`/sucesso?nome=${usuario.nome}`);
  } catch (erro) {
    console.log("Erro ao realizar o login:", erro);
    res.send("Erro ao realizar o login");
  }
}

// função para exibir a página de sucesso
function exibirSucesso(req, res) {
  const nome = req.query.nome;

  res.send(`
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Login realizado</title>
      <link rel="stylesheet" href="css/style.css">
    </head>
    <body>
      <main class="container">
        <section class="card">
          <h1>Login realizado com sucesso!</h1>
          <p>Bem-vindo(a), ${nome}.</p>
          <a class="link-button" href="/login.html">
            Voltar para o login
          </a>
        </section>
      </main>
    </body>
    </html>
  `);
}

module.exports = {
  cadastrarUsuario,
  realizarLogin,
  exibirSucesso
};