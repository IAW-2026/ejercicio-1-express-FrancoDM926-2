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

app.get('/frase', (req, res) => {
  const frases = [
    "La vida es lo que pasa mientras haces otros planes.",
    "El único modo de hacer un gran trabajo es amar lo que haces.",
    "La creatividad es la inteligencia divirtiéndose.",
    "El futuro pertenece a quienes creen en la belleza de sus sueños.",
    "La felicidad no es algo hecho. Viene de tus propias acciones.",
    "No cuentes los días, haz que los días cuenten.",
    "La mejor manera de predecir el futuro es creándolo.",
    "El éxito es ir de fracaso en fracaso sin perder el entusiasmo.",
    "La vida es 10% lo que te sucede y 90% cómo reaccionas a ello.",
    "El cambio es la ley de la vida. Aquellos que solo miran al pasado o al presente seguramente perderán el futuro.",
    "La educación es el arma más poderosa que puedes usar para cambiar el mundo.",
    "La paciencia es amarga, pero su fruto es dulce.",
    "El conocimiento habla, pero la sabiduría escucha.",
    "La simplicidad es la máxima sofisticación.",
    "Todo lo que puedas imaginar es real."
  ];

  const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];

  res.json({
    frase: fraseAleatoria,
    autor: "Frases célebres",
    timestamp: new Date().toISOString()
  });
});

app.post('/api/contacto', (req, res) => {
  const { nombre, mensaje } = req.body;

  if (!nombre || !mensaje) {
    return res.status(400).json({
      success: false,
      message: 'Por favor, completa todos los campos.'
    });
  }

  // Simular procesamiento del mensaje
  const respuestaPersonalizada = `¡Gracias ${nombre}! Hemos recibido tu mensaje: "${mensaje}". Te responderemos pronto.`;

  res.json({
    success: true,
    message: respuestaPersonalizada,
    datos: { nombre, mensaje, timestamp: new Date().toISOString() }
  });
});

app.get('/api/productos', (req, res) => {
  const productos = [
    {
      id: 1,
      nombre: "Laptop Gaming Pro",
      precio: 1299.99,
      descripcion: "Laptop de alto rendimiento para gaming con procesador Intel i7 y RTX 4070",
      categoria: "Electrónica",
      imagen: "https://via.placeholder.com/300x200/6366f1/ffffff?text=Laptop+Gaming"
    },
    {
      id: 2,
      nombre: "Smartphone Galaxy S24",
      precio: 899.99,
      descripcion: "Teléfono inteligente con pantalla AMOLED de 6.8 pulgadas y cámara de 200MP",
      categoria: "Electrónica",
      imagen: "https://via.placeholder.com/300x200/10b981/ffffff?text=Galaxy+S24"
    },
    {
      id: 3,
      nombre: "Auriculares Inalámbricos",
      precio: 199.99,
      descripcion: "Auriculares con cancelación de ruido activa y batería de 30 horas",
      categoria: "Audio",
      imagen: "https://via.placeholder.com/300x200/f59e0b/ffffff?text=Auriculares"
    },
    {
      id: 4,
      nombre: "Teclado Mecánico RGB",
      precio: 149.99,
      descripcion: "Teclado gaming mecánico con switches Cherry MX y iluminación RGB personalizable",
      categoria: "Accesorios",
      imagen: "https://via.placeholder.com/300x200/ef4444/ffffff?text=Teclado+RGB"
    },
    {
      id: 5,
      nombre: "Monitor 4K UHD",
      precio: 499.99,
      descripcion: "Monitor de 27 pulgadas con resolución 4K y tasa de refresco de 144Hz",
      categoria: "Electrónica",
      imagen: "https://via.placeholder.com/300x200/8b5cf6/ffffff?text=Monitor+4K"
    },
    {
      id: 6,
      nombre: "Mouse Gaming Wireless",
      precio: 79.99,
      descripcion: "Mouse inalámbrico con sensor óptico de 16000 DPI y batería de 70 horas",
      categoria: "Accesorios",
      imagen: "https://via.placeholder.com/300x200/06b6d4/ffffff?text=Mouse+Gaming"
    }
  ];
  res.json(productos);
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

app.get('/productos', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'productos.html'));
});

app.get('/frases', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'frases.html'));
});

app.get('/saludo', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'saludo.html'));
});

app.post('/api/saludo', (req, res) => {
  const { nombre } = req.body;

  if (!nombre || !nombre.trim()) {
    return res.status(400).json({
      success: false,
      message: 'El nombre es obligatorio.'
    });
  }

  const saludo = `Hola, ${nombre.trim()}! Qué bueno verte por aquí.`;

  res.json({
    success: true,
    message: saludo,
    nombre: nombre.trim(),
    timestamp: new Date().toISOString()
  });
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