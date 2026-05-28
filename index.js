//importar todas la funcionalidades de express
import express, { json } from 'express';
import dotenv from 'dotenv';
import { conectDB,supabase } from './db/db.js';
import userRouter from './routes/user.js';
import pedidosRouter from './routes/pedido.js';
import facturaRouter from './routes/factura.js'


dotenv.config(); //cargar las variables de entorno desde el archivo .env
conectDB(); //conectar a la base de datos y verificar la conexion


//crear la aplicacion de express
const app = express();

//leer el json de las peticiones
app.use(express.json());

//aqui para abajo se cambia 

// crear la primer ruta 
app.get('/', (req, res) => {
    res.json({
        mensage: 'Bienvenido a mi clase de express',
        estado: 'En linea',
        version: '1.0.0'
    });
});

//rutas para los usuarios
app.use("/usuarios", userRouter);
app.use("/pedidos", pedidosRouter);
app.use("/factura", facturaRouter);





//de aqui para abajo nunca cambia

//definimos el puerto 
const PORT = 3000;

//poner escuchar el servidor 
app.listen(PORT, () => {
console.log(`Servidor escuchando en el puerto ${PORT}`);
    console.log(`http://localhost:${PORT}`);

});