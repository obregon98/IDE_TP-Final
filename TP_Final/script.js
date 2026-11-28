// 1. Menú Hamburguesa Responsivo
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  mainNav.classList.toggle('activo');
});

// 2. Copiar Datos Bancarios al Portapapeles (CBU / Alias)
function copiarTexto(elementId, boton) {
  const texto = document.getElementById(elementId).innerText;
  navigator.clipboard.writeText(texto).then(() => {
    const textoOriginal = boton.innerText;
    boton.innerText = '¡Copiado!';
    boton.style.backgroundColor = '#D9531E';
    
    setTimeout(() => {
      boton.innerText = textoOriginal;
      boton.style.backgroundColor = '';
    }, 2000);
  });
}

// 3. Filtrar Tarjetas de Comedores por Estado/Categoría
const filtroBtns = document.querySelectorAll('.lma-filtro-btn');
const tarjetasComedor = document.querySelectorAll('.lma-tarjeta-comedor');

filtroBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filtroBtns.forEach(b => b.classList.remove('lma-filtro-btn--activo'));
    btn.classList.add('lma-filtro-btn--activo');

    const filtro = btn.getAttribute('data-filtro');

    tarjetasComedor.forEach(tarjeta => {
      const categorias = tarjeta.getAttribute('data-categoria');
      if (filtro === 'todos' || categorias.includes(filtro)) {
        tarjeta.style.display = 'flex';
      } else {
        tarjeta.style.display = 'none';
      }
    });
  });
});

// 4. Feedback de envío de formulario de voluntariado
function enviarFormulario(event) {
  event.preventDefault();
  const mensaje = document.getElementById('mensajeEnvio');
  mensaje.style.display = 'block';
  document.getElementById('formVoluntarios').reset();
  
  setTimeout(() => {
    mensaje.style.display = 'none';
  }, 4000);
}