import { Router } from "express";
import {
  prueba,
  listarColores,
  agregarColor,
  eliminarColor,
  editarColor,
} from "../controllers/colores.controllers.js";

const router = Router();

router.route("/").get(listarColores).post(agregarColor);
router.route("/:id").delete(eliminarColor).post(editarColor).put(editarColor);

export default router;
