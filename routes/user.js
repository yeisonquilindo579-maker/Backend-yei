import {Router} from "express";

//imprtamos la logica del controlador
import { usuarios, crearUsuario, actualizrUsurio, eliminarUsuario } from "../controllers/user.js";
import { actualizarUser } from "../models/user.js";

const router = Router();

//definamos las rutas para los usuarios
router.get("/",usuarios);
router.post("/crear",crearUsuario);
router.put("/actualizar/:id", actualizrUsurio);
router.delete("/eliminar/:id", eliminarUsuario);


export default router;

