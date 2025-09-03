function iniciarAventura() {
  document.getElementById('tela-inicial').classList.add('escondido');
  document.getElementById('tela1').classList.remove('escondido');
}

function mostrarTela(id) {
  const telas = document.querySelectorAll('.tela');
  telas.forEach(tela => tela.classList.add('escondido'));
  document.getElementById(id).classList.remove('escondido');
}