var area = document.getElementById("area");
var resultado = document.getElementById("resultado");
var pronto = false;

document.getElementById("iniciar").addEventListener("click", iniciar);

function iniciar() {
  area.style.backgroundColor = "gray";
  resultado.textContent = "";
  pronto = false;

  var tempo = Math.floor(Math.random() * 3000) + 2000;

  setTimeout(function() {
    area.style.backgroundColor = "green";
    pronto = true;
  }, tempo);
}

document.getElementById("jogador1").addEventListener("click", function() {
  if (pronto == true) {
    resultado.textContent = "Jogador 1 venceu!";
    pronto = false;
  }
});

document.getElementById("jogador2").addEventListener("click", function() {
  if (pronto == true) {
    resultado.textContent = "Jogador 2 venceu!";
    pronto = false;
  }
});
