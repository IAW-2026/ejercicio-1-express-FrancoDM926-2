const express = require('express');
const path = require('path');
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos

//  Contador en memoria
let contadorVisitas = 0;

// Ruta principal con contador
app.get('/', (req, res) => {
  contadorVisitas++;

  res.send(`
    <html>
      <head>
        <title>Inicio</title>
        <link rel="stylesheet" href="/style.css">
      </head>
      <body>
        <div class="container">
          <h1>Contador de visitas</h1>
          <p>Esta página fue visitada:</p>
          <h2>${contadorVisitas} veces</h2>

          <nav>
            <a href="/acerca">Acerca</a>
            <a href="/contacto">Contacto</a>
          </nav>
        </div>
      </body>
    </html>
  `);
});

app.use(express.static("public"));

// Ruta acerca
app.get('/acerca', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'acerca.html'));
});

// Mostrar formulario
app.get('/contacto', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contacto.html'));
});

// Procesar formulario
app.post('/contacto', (req, res) => {
  const { nombre, mensaje } = req.body;

  res.send(`
    <html>
      <head>
        <title>Respuesta</title>
        <link rel="stylesheet" href="/style.css">
      </head>
      <body>
        <div class="container">
          <h1>Datos recibidos</h1>
          <p><strong>Nombre:</strong> ${nombre}</p>
          <p><strong>Mensaje:</strong> ${mensaje}</p>
          <a href="/contacto">Volver</a>
        </div>
      </body>
    </html>
  `);
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '¡Algo salió mal!' });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});