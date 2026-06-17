//esta constante que buscara as informacoes na URL para erro, sucesso e outros precessos
const parametros = new URLSearchParams(window.location.search);

//caso ele receba "erro vindo da URL"
const erro = parametros.get('erro')

//caso ele receba "cadastro" vindo da URL
const cadastro = parametros.get('cadastro')

// "erro" e "cadastro", sera as Chaves agora precisamos testar as condicoes das valores para cada uma delas

// aqui caso em nosso URL apareça o query param = cadastro=sucesso, 
// o usuario vera uma mensagem acima do formulario de login, dizendo que ele ja pode fazer a realizaçao do login, confirmando o cadastro bem sucedido.
if (cadastro === "sucesso") {
  document.getElementById("mensagem").innerHTML = `
  <div class="mensagem-sucesso">
  cadatro realizado com sucesso! Faça o login para continuar.
  </div>
  `;
}

if (erro === "login") {
  document.getElementById("mensagem").innerHTML = `<div class="mensagem-erro">
  E-mail ou senha invalidos
  </div>
  `;
}