if (sessionStorage.getItem(CHAVE_SESSAO) === "true") {
  window.location.href = "cadastro-dev.html";
}

const inputSenha = document.getElementById("dev-senha");
const btnSenha = document.getElementById("btn-alternar-senha");

btnSenha?.addEventListener("click", () => {
  const oculta = inputSenha.type === "password";
  inputSenha.type = oculta ? "text" : "password";
  btnSenha.textContent = oculta ? "Ocultar" : "Mostrar";
});

document.getElementById("form-login-dev")?.addEventListener("submit", e => {
  e.preventDefault();

  const user = document.getElementById("dev-usuario").value.trim().toLowerCase();
  const pass = inputSenha.value;
  const msgErro = document.getElementById("mensagem-erro-login");

  if (user === "moises" && pass === "adm123") {
    sessionStorage.setItem(CHAVE_SESSAO, "true");
    window.location.href = "cadastro-dev.html";
  } else {
    msgErro.hidden = false;
    msgErro.textContent = "Usuário ou senha incorretos.";
  }
});
