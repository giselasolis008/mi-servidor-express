const express = require('express');
const app = express();
const puerto = 3000;

// Página principal
app.get('/', (req, res) => {
res.send(`
<!DOCTYPE html>
<html>
<head>
<title>Mi Servidor Express</title>
<style>
body{
font-family: Arial;
background-color:#f2f2f2;
text-align:center;
padding:40px;
}
h1{
color:#333;
}
nav a{
margin:10px;
text-decoration:none;
color:white;
background:#007BFF;
padding:10px 20px;
border-radius:5px;
}
nav a:hover{
background:#0056b3;
}
</style>
</head>

<body>

<h1>Bienvenido a mi servidor con Express</h1>

<nav>
<a href="/">Inicio</a>
<a href="/acerca">Acerca de</a>
<a href="/contacto">Contacto</a>
</nav>

<p>Esta es una aplicación web creada con Express.js.</p>

</body>
</html>
`);
});

// Página acerca de
app.get('/acerca', (req, res) => {
res.send(`
<h1>Acerca de</h1>
<p>Esta aplicación fue creada como práctica utilizando Express.js.</p>
<a href="/">Volver al inicio</a>
`);
});

// Página contacto
app.get('/contacto', (req, res) => {
res.send(`
<h1>Contacto</h1>
<p>Correo: ejemplo@email.com</p>
<a href="/">Volver al inicio</a>
`);
});

// Iniciar servidor
app.listen(puerto, () => {
console.log(`Servidor ejecutándose en http://localhost:${puerto}`);
});