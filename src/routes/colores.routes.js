import { Router } from "express";
import { prueba } from "../controllers/colores.controllers.js";

const router = Router();

router.route("/").get(prueba);

export default router;
