document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);

  const nombreElement = document.getElementById('nombre');
  if (nombreElement) {
    nombreElement.textContent = params.get('nombre') || 'No especificado';
  }

  const mensajeElement = document.getElementById('mensaje');
  if (mensajeElement) {
    mensajeElement.textContent = params.get('mensaje') || 'No especificado';
  }

  const lenguajeElement = document.getElementById('lenguaje');
  if (lenguajeElement) {
    lenguajeElement.textContent = params.get('lenguaje') || 'No especificado';
  }

  const listaMensajes = document.getElementById('lista-mensajes');
  if (listaMensajes) {
    fetch('/api/mensajes')
      .then(response => response.json())
      .then(data => {
        listaMensajes.innerHTML = data.mensajes.length
          ? data.mensajes.map(m => `<li>${m}</li>`).join('')
          : '<li>Aún no hay mensajes.</li>';
      })
      .catch(() => {
        listaMensajes.innerHTML = '<li>No se pudo cargar la lista de mensajes.</li>';
      });
  }

  const contadorElement = document.getElementById('contador-visitas');
  if (contadorElement) {
    fetch('/api/contador')
      .then(response => response.json())
      .then(data => {
        contadorElement.textContent = `Esta página ha sido visitada ${data.contador} veces`;
      })
      .catch(() => {
        contadorElement.textContent = 'No se pudo cargar el contador de visitas.';
      });
  }

  const productosContainer = document.getElementById('productos-container');
  if (productosContainer) {
    fetch('/api/productos')
      .then(response => response.json())
      .then(productos => {
        productosContainer.innerHTML = productos.map(producto => `
          <div class="producto-card">
            <img src="${producto.imagen}" alt="${producto.nombre}" class="producto-imagen">
            <h3 class="producto-nombre">${producto.nombre}</h3>
            <p class="producto-precio">$${producto.precio.toFixed(2)}</p>
            <p class="producto-descripcion">${producto.descripcion}</p>
            <span class="producto-categoria">${producto.categoria}</span>
          </div>
        `).join('');
      })
      .catch(error => {
        productosContainer.innerHTML = `
          <div class="error">
            Error al cargar los productos. Por favor, intenta de nuevo más tarde.
          </div>
        `;
        console.error('Error cargando productos:', error);
      });
  }
});