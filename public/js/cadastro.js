// esta constante armazena os parametros encontrados atraves da URL
const parametros = new URLSearchParams(window.location.search);

// esta constante ira armazenar o valor que vier junto a chave "erro" na URL
const erro = parametros.get('erro');

// caso em nossa URL, a chave e valor se presentem como: erro=emal, quer dizer que o e-mail do usuario ja esta presente no banco de dados
// Dessa forma o usuario recebera um aviso visual, acima do formulario de cadastro, informando que o e-mail ja esta cadastrado
if (erro === "email") {
  document.getElementById("mesagem").innerHTML = `<div class="mensagem-erro">
  Este e-mail ja esta cadastrado
  </div>`
}