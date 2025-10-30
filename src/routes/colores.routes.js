import { Router } from "express";
import {
  prueba,
  listarColores,
  agregarColor,
  eliminarColor,
  editarColor,
  obtenerColorID,
} from "../controllers/colores.controllers.js";

const router = Router();

router.route("/").get(listarColores).post(agregarColor);
router
  .route("/:id")
  .delete(eliminarColor)
  .post(editarColor)
  .put(editarColor)
  .get(obtenerColorID);

export default router;
