const express = require('express');
const path = require('path');
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos

//  Contador en memoria
let contadorVisitas = 0;
let mensajes = [];

// Ruta principal con contador
app.get('/', (req, res) => {
  contadorVisitas++;
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/contador', (req, res) => {
  res.json({ contador: contadorVisitas });
});

app.use(express.static(path.join(__dirname, 'public')));

// Ruta acerca
app.get('/acerca', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'acerca.html'));
});

// Mostrar formulario
app.get('/contacto', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contacto.html'));
});

app.get('/contacto-respuesta', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contacto-respuesta.html'));
});

// Procesar formulario
app.post('/contacto', (req, res) => {
  const { nombre, mensaje } = req.body;
  const query = `nombre=${encodeURIComponent(nombre)}&mensaje=${encodeURIComponent(mensaje)}`;
  res.redirect(`/contacto-respuesta?${query}`);
});

// Mostrar encuesta
app.get('/encuesta', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'encuesta.html'));
});

app.get('/encuesta-resultado', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'encuesta-resultado.html'));
});

// Procesar encuesta
app.post('/encuesta', (req, res) => {
  const { lenguaje } = req.body;
  res.redirect(`/encuesta-resultado?lenguaje=${encodeURIComponent(lenguaje)}`);
});

app.get('/mensajes', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'mensajes.html'));
});

app.get('/api/mensajes', (req, res) => {
  res.json({ mensajes });
});

app.post('/mensajes', (req, res) => {
  const { mensaje } = req.body;
  mensajes.push(mensaje);
  res.redirect('/mensajes');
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