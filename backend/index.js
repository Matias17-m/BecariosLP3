//Importamos las librerias necesarias
const express = require('express');          //Libreria para crear el servidor web
const cors = require('cors');                //Libreria para permitir peticiones del frontend
const sqlite3 = require('sqlite3').verbose();//Libreria para manejar la base de datos SQLite

const app = express();                      //Creamos la aplicacion de express
const PORT = 3001;                          //Puerto donde correra el servidor

//Configuracion de express
app.use(cors());                 //Habilitamos CORS para permitir peticiones del frontend
app.use(express.json());               //Habilitamos el parseo de JSON en las peticiones

//Conexion a la base de datos SQLite
const db = new sqlite3.Database('C:/Users/PC/Desktop/LP3/BECAS/becal_sqlite.db');

//Definimos las rutas de la API

app.get('/becarios', (req, res) => {
    //Ejecutamos una consulta SQL para obtener todos los becarios
    db.all('SELECT DISTINCT * FROM BECAL_IMPORTADO', [], (err, rows) => {
        if (err) {
            //Si hay un error, respondemos con un codigo 500 y el mensaje de error
            res.status(500).json({ error: err.message });
            return;
        } else{
            //Si no hay error, respondemos con los datos obtenidos
            console.log(`Total de becarios recuperados: ${rows.length}`);
            //devolver los datos en formato JSON   
            res.json(rows);
        }
    });
});

//Iniciamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});