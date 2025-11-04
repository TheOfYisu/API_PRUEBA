import { Router } from "express";
import { encuesta_satisfaccion_controller } from "../controllers/encuesta_satisfaccion.controller";

const mailRouter = Router();

mailRouter.post("/encuesta_satisfaccion", encuesta_satisfaccion_controller);

export default mailRouter;
