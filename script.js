const carrossel = document.querySelector('.carrossel');
const faixa     = carrossel.querySelector('.faixa');
const slides    = carrossel.querySelectorAll('.slide');
const pontosBox = carrossel.querySelector('.pontos');
const INTERVALO = 5000; // tempo entre trocas, em milissegundos

let atual = 0;
let timer;

// Cria uma bolinha para cada slide
slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', 'Ir para o slide ' + (i + 1));
  b.addEventListener('click', () => { ir(i); reiniciar(); });
  pontosBox.appendChild(b);
});
const pontos = pontosBox.querySelectorAll('button');

function ir(i) {
  atual = (i + slides.length) % slides.length; // volta ao início/fim
  faixa.style.transform = 'translateX(-' + atual * 100 + '%)';
  pontos.forEach((p, n) => p.classList.toggle('ativo', n === atual));
}

function iniciar()   { timer = setInterval(() => ir(atual + 1), INTERVALO); }
function reiniciar() { clearInterval(timer); iniciar(); }

carrossel.querySelector('.proximo').addEventListener('click',  () => { ir(atual + 1); reiniciar(); });
carrossel.querySelector('.anterior').addEventListener('click', () => { ir(atual - 1); reiniciar(); });

// Pausa quando o mouse está em cima
carrossel.addEventListener('mouseenter', () => clearInterval(timer));
carrossel.addEventListener('mouseleave', iniciar);

ir(0);
iniciar();