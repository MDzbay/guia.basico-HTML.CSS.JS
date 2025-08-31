// =========================
// Guia de Consulta JS
// Comentários explicativos incluídos
// =========================

// ===== 1. Selecionar todas as seções =====
const secoes = document.querySelectorAll('.secao');

// ===== 2. Função para hover mover para o lado =====
secoes.forEach(secao => {
  // Quando o mouse entra na seção
  secao.addEventListener('mouseenter', () => {
    secao.style.transform = "translateX(5px)"; // Move 5px para a direita
  });

  // Quando o mouse sai da seção
  secao.addEventListener('mouseleave', () => {
    secao.style.transform = "translateX(0)"; // Volta à posição original
  });
});

// ===== 3. Alterar cor de fundo das seções ao passar o mouse =====
secoes.forEach(secao => {
  secao.addEventListener('mouseenter', () => {
    secao.style.backgroundColorBackup = secao.style.backgroundColor; // Backup da cor
    secao.style.backgroundColor = '#f2f3f4'; // cinza suave
  });
  secao.addEventListener('mouseleave', () => {
    secao.style.backgroundColor = ''; // volta ao fundo original do CSS
  });
});

// ===== 4. Interação com spans de destaque =====
const spans = document.querySelectorAll('.destaque');
spans.forEach(span => {
  span.addEventListener('mouseenter', () => {
    span.style.color = '#2874a6'; // cor azul ao passar o mouse
  });
  span.addEventListener('mouseleave', () => {
    span.style.color = '#e74c3c'; // cor original
  });
});

// ===== 5. Interação com botões =====
const botaoSimples = document.querySelector("button[type='button']");
let contadorCliques = 0;
botaoSimples.addEventListener('click', () => {
  contadorCliques++;
  alert(`Você clicou no botão simples ${contadorCliques} vez(es)!`);
});

// Mudança de texto do botão ao passar o mouse
botaoSimples.addEventListener('mouseenter', () => {
  botaoSimples.textContent = "Clique já!";
});
botaoSimples.addEventListener('mouseleave', () => {
  botaoSimples.textContent = "Botão Simples";
});

// ===== 6. Alterar cor de inputs quando focados =====
const inputs = document.querySelectorAll("input, textarea, select");
inputs.forEach(input => {
  input.addEventListener('focus', () => {
    input.style.backgroundColor = '#fcf3cf';
  });
  input.addEventListener('blur', () => {
    input.style.backgroundColor = '';
  });
});

// ===== 7. Evitar envio real do formulário =====
const formulario = document.querySelector("form");
formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  alert("Formulário enviado com sucesso!");
});

// ===== 8. Mostrar data e hora em botão dinâmico =====
const secaoJS = document.createElement('div');
secaoJS.innerHTML = `
  <button id="btnDataHora">Mostrar Data e Hora</button>
  <p id="saidaDataHora"></p>
`;
document.body.appendChild(secaoJS);

document.getElementById("btnDataHora").addEventListener('click', () => {
  const agora = new Date();
  document.getElementById("saidaDataHora").textContent = `Data e hora atuais: ${agora.toLocaleString()}`;
});

// ===== 9. Fade-in ao rolar a página =====
window.addEventListener('scroll', () => {
  secoes.forEach(secao => {
    const topo = secao.getBoundingClientRect().top;
    const alturaJanela = window.innerHeight;
    if (topo < alturaJanela - 50) {
      secao.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
      secao.style.opacity = 1;
      secao.style.transform = 'translateY(0)';
    } else {
      secao.style.opacity = 0;
      secao.style.transform = 'translateY(50px)';
    }
  });
});

// ===== 10. Cores dinâmicas por clique duplo =====
secoes.forEach(secao => {
  secao.addEventListener('dblclick', () => {
    const cores = ['#ffd700', '#00e5ff', '#ff6f61', '#b19cd9', '#7fff00'];
    const corAleatoria = cores[Math.floor(Math.random() * cores.length)];
    secao.style.backgroundColor = corAleatoria;
  });
});
