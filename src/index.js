const express = require('express');
const app = express();
const morgan=require('morgan');
const cors = require('cors'); // Importa el paquete cors   npm install cors
 
//Configuraciones  servidor
app.set('port', process.env.PORT || 3000);
app.set('json spaces', 2)

app.use(morgan('dev'));
app.use(express.urlencoded({extended:false}));
app.use(express.json());//manejar formato json
app.use(cors());//prmitir conexiones externas

console.log("hola mundo")

app.get('/', (req, res) => {    
    res.json(
        {
            "Title": "Hola mundo"
        }
    );
})


app.post('/sumar', (req, res) => { // http://localhost:3000/sumar
  const { num1, num2 } = req.body;// se declaran los datos de entrada

  // Validar que se hayan enviado los dos números  que no esten vacio
  if (!num1 || !num2) {
    return res.status(400).send({ error: 'Faltan números para sumar' });
  }

  // Sumar los números
  const resultado = num1 + num2;

  // Enviar el resultado

  res.send({ resultado });
});

app.post('/restar', (req, res) => { // http://localhost:3000/restar
  const { num1, num2 } = req.body;// se declaran los datos de entrada

  // Validar que se hayan enviado los dos números  que no esten vacio
  if (!num1 || !num2) {
    return res.status(400).send({ error: 'Faltan números para sumar' });
  }

  // Sumar los números
  const resultado = num1 - num2;

  // Enviar el resultado

  res.send({ resultado });
});

app.post('/dividir', (req, res) => { // http://localhost:3000/dividir
  const { num1, num2 } = req.body;// se declaran los datos de entrada

  // Validar que se hayan enviado los dos números  que no esten vacio
  if (!num1 || !num2) {
    return res.status(400).send({ error: 'Faltan números para sumar' });
  }

  // Sumar los números
  const resultado = num1 % num2;

  // Enviar el resultado

  res.send({ resultado });
});

app.post('/multi', (req, res) => { // http://localhost:3000/multi
  const { num1, num2 } = req.body;// se declaran los datos de entrada

  // Validar que se hayan enviado los dos números  que no esten vacio
  if (!num1 || !num2) {
    return res.status(400).send({ error: 'Faltan números para sumar' });
  }

  // Sumar los números
  const resultado = num1 * num2;

  // Enviar el resultado

  res.send({ resultado });
});

app.post('/restar', (req, res) => {
  const { num1, num2 } = req.body;

  // Validación
  if (num1 === undefined || num2 === undefined) {
    return res.status(400).send({ error: 'Faltan números para restar' });
  }

  // Resta
  const resultado = Number(num1) - Number(num2);

  // Respuesta
  res.send({ resultado });
});


//Iniciando el servidor
app.listen(app.get('port'),()=>{
    console.log(`Server listening on port ${app.get('port')}`);
});

