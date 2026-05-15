const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

const pagosRouter = require('./rutas/pagos');

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    console.log('Sistema de Pagos Universitarios Activo');
    res.send('Sistema de Pagos Universitarios Activo');
});

app.get('/campus', (req, res) => {
    console.log('Hola bienvenido al campus');
    res.send('Hola bienvenido al campus');
});

app.use('/pagos', pagosRouter);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});

