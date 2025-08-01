const pintas = ['spade', 'club', 'heart', 'diamond'];
const valores = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

let AutoGenerateTimer = null;
let AutoGenerating = false;

function generateNewCard() {
  const randomPintas = Math.floor(Math.random() * pintas.length);
  const randomValores = Math.floor(Math.random() * valores.length);

  const PintaSeleccionada = pintas [randomPintas];
  const ValorSeleccionado = valores [randomValores];

  const CartaGenerada = document.getElementById('card');
  CartaGenerada.className = 'card';
  CartaGenerada.classList.add(PintaSeleccionada);
  CartaGenerada.textContent = ValorSeleccionado;
}

function updateTimerDisplay(segundos) {
  document.getElementById('TimerDisplay').textContent = `Próxima carta en: ${segundos} segundos`;
}

function AutoGenerate() {
  const button = document.getElementById('autoBtn');
  if (AutoGenerating) {
    clearInterval(AutoGenerateTimer);
    AutoGenerating = false;
    button.textContent = 'Auto-generar';
    document.getElementById('TimerDisplay').textContent = '';
  } else {
    AutoGenerating = true;
    button.textContent = 'Detener';
    
    generateNewCard();
    
    let countdown = 10;
    updateTimerDisplay(countdown);

    AutoGenerateTimer = setInterval(() => {
      countdown--;
      if (countdown <= 0) {
        generateNewCard();
        countdown = 10;
      }
      updateTimerDisplay(countdown);
    }, 1000);
  }
}

function ChangeCardSize() {
  const width = document.getElementById('width').value;
  const height = document.getElementById('height').value;
  const CartaGenerada = document.getElementById('card');

  CartaGenerada.style.width = width + 'px';
  CartaGenerada.style.height = height + 'px';
}

window.generateNewCard = generateNewCard;
window.AutoGenerate = AutoGenerate;
window.ChangeCardSize = ChangeCardSize;

window.onload = function() {
  generateNewCard();
  console.log("Generado!");
};
