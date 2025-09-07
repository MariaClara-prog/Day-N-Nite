const btn = document.getElementById("theme-toggle");
const mensagem = document.getElementById ("mensagem");

const tituloDia = document.getElementById ("titulo_dia") ;
const tituloNoite = document.getElementById ("titulo_noite");

const listaDia = document.getElementById ("lista_dia");
const listaNoite = document.getElementById ("lista_noite");

const sunIcon = document.querySelector(".icon.sun");
const moonIcon = document.querySelector(".icon.moon");
const labels = btn.querySelectorAll(".label");


btn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  document.body.classList.toggle("light-theme");

  if (document.body.classList.contains("dark-theme")) {
  mensagem.textContent = "Boa noite 🌙";
  tituloDia.style.display ="none";
  tituloNoite.style.display = "block";
  listaDia.style.display = "none";
  listaNoite.style.display = "block";

  labelNoite.style.display = "none";
    moonIcon.style.display = "none";
    labelDia.style.display = "inline";
    sunIcon.style.display = "inline";

} else {
  mensagem.textContent = "Bom dia ☀️";
  tituloDia.style.display = "block";
  tituloNoite.style.display = "none"
  listaDia.style.display = "block";
  listaNoite.style.display = "none";

  labelNoite.style.display = "inline";
    moonIcon.style.display = "inline";
    labelDia.style.display = "none";
    sunIcon.style.display = "none";
}
});

