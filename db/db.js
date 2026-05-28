import "dotenv/config"; //7.3k (gzipped: 3k)
import { createClient } from "@supabase/supabase-js"//importar la libreria de supabase para crear la conexion a la base de datos

//crear la conexion de la base de datos utilizando la variable de entorno
const superbaseURL = process.env.SUPERBASE_URL;
const superbaseKEY = process.env.SUPERBASE_KEY;

//verificacion que las variables de entorno se hayan cargado correctamente 
if (!superbaseURL || !superbaseKEY) {
    console.error("❌Error: Las variables de entorno SUPERBASE_URL y SUPERBASE_KEY no están definidas.");
    process.exit(1); //salir del proceso con un error
}

//conectar a la base de datos de supabase
export const supabase = createClient(superbaseURL, superbaseKEY);

export const conectDB =()=>{
    console.log("✅Conexión a la base de datos establecida correctamente");
}