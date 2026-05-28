import {Router} from "express";

//imprtamos la logica del controlador
import { factura, crearFact, actualizarFact, eliminarFact } from "../controllers/factura.js";

const router = Router();

//definamos las rutas para los usuarios
router.get("/", factura );
router.post("/crear",crearFact);
router.put("/actualizar/:id", actualizarFact);
router.delete("/eliminar/:id", eliminarFact);


export default router;