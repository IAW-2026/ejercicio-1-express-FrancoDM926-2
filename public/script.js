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

  // Manejar formulario de contacto con fetch
  const contactoForm = document.getElementById('contacto-form');
  if (contactoForm) {
    contactoForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const mensajeRespuesta = document.getElementById('mensaje-respuesta');
      const submitBtn = document.getElementById('submit-btn');
      const nombreInput = document.getElementById('nombre');
      const mensajeInput = document.getElementById('mensaje');

      // Mostrar mensaje de carga
      mensajeRespuesta.style.display = 'block';
      mensajeRespuesta.className = 'mensaje-respuesta loading';
      mensajeRespuesta.textContent = 'Enviando mensaje...';
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';

      try {
        const response = await fetch('/api/contacto', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            nombre: nombreInput.value.trim(),
            mensaje: mensajeInput.value.trim()
          })
        });

        const data = await response.json();

        if (data.success) {
          // Mensaje de éxito
          mensajeRespuesta.className = 'mensaje-respuesta success';
          mensajeRespuesta.textContent = data.message;

          // Limpiar formulario
          contactoForm.reset();
        } else {
          // Mensaje de error
          mensajeRespuesta.className = 'mensaje-respuesta error';
          mensajeRespuesta.textContent = data.message;
        }
      } catch (error) {
        // Error de conexión
        mensajeRespuesta.className = 'mensaje-respuesta error';
        mensajeRespuesta.textContent = 'Error al enviar el mensaje. Por favor, intenta de nuevo.';
        console.error('Error:', error);
      } finally {
        // Restaurar botón
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar';
      }
    });
  }

  // Manejar saludo dinámico con fetch
  const saludoForm = document.getElementById('saludo-form');
  if (saludoForm) {
    saludoForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const saludoRespuesta = document.getElementById('saludo-respuesta');
      const submitBtn = document.getElementById('saludo-submit');
      const nombreInput = document.getElementById('saludo-nombre');

      saludoRespuesta.style.display = 'block';
      saludoRespuesta.className = 'mensaje-respuesta loading';
      saludoRespuesta.textContent = 'Enviando nombre...';
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';

      try {
        const response = await fetch('/api/saludo', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            nombre: nombreInput.value.trim()
          })
        });

        const data = await response.json();

        if (data.success) {
          saludoRespuesta.className = 'mensaje-respuesta success';
          saludoRespuesta.textContent = data.message;
          saludoForm.reset();
        } else {
          saludoRespuesta.className = 'mensaje-respuesta error';
          saludoRespuesta.textContent = data.message;
        }
      } catch (error) {
        saludoRespuesta.className = 'mensaje-respuesta error';
        saludoRespuesta.textContent = 'Error al enviar el nombre. Intenta de nuevo.';
        console.error('Error:', error);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Saludar';
      }
    });
  }

  // Manejar generador de frases
  const generarFraseBtn = document.getElementById('generar-frase-btn');
  if (generarFraseBtn) {
    generarFraseBtn.addEventListener('click', async () => {
      const fraseContainer = document.getElementById('frase-container');
      const button = document.getElementById('generar-frase-btn');

      // Cambiar estado del botón
      button.disabled = true;
      button.textContent = 'Generando...';

      try {
        const response = await fetch('/frase');
        const data = await response.json();

        // Mostrar la frase
        fraseContainer.innerHTML = `
          <div>
            <p class="frase-texto">"${data.frase}"</p>
            <p class="frase-autor">— ${data.autor}</p>
          </div>
        `;

        // Animación de entrada
        fraseContainer.style.animation = 'fadeIn 0.5s ease-in-out';

      } catch (error) {
        fraseContainer.innerHTML = `
          <div>
            <p class="frase-texto" style="color: #dc2626;">Error al cargar la frase. Inténtalo de nuevo.</p>
          </div>
        `;
        console.error('Error cargando frase:', error);
      } finally {
        // Restaurar botón
        button.disabled = false;
        button.textContent = 'Generar Frase';
      }
    });
  }
});