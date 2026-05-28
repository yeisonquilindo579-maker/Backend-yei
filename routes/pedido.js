import {Router} from "express";

//imprtamos la logica del controlador
import { pedidos, crearPedi, actualizarPedi, eliminarPedi } from "../controllers/pedido.js";

const router = Router();

//definamos las rutas para los usuarios
router.get("/", pedidos );
router.post("/crear",crearPedi);
router.put("/actualizar/:id", actualizarPedi);
router.delete("/eliminar/:id", eliminarPedi);


export default router;