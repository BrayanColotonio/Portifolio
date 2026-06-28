const form = document.getElementById("formContato");
const status = document.getElementById("mensagemStatus");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const assunto = document.getElementById("assunto").value;
  const mensagem = document.getElementById("mensagem").value;

  if (!nome || !email || !assunto || !mensagem) {
    status.className = "erro";
    status.innerHTML = "⚠️ Preencha todos os campos!";
    return;
  }

  status.className = "sucesso";
  status.innerHTML = "✅ Mensagem enviada com sucesso!";

  form.reset();
});
const toggleBtn = document.getElementById("toggleTheme");

toggleBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggleBtn.textContent = "☀️ Tema";
  } else {
    toggleBtn.textContent = "🌙 Tema";
  }
});