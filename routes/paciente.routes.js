import express from "express";
import {
  agregarPaciente,
  obtenerPacientes,
  obtenerPaciente,
  actualizarPaciente,
  eliminarPaciente,
} from "../controllers/paciente.controller.js";
import checkAuth from "../middleware/authMiddleware.js";
const router = express.Router();

//Se usa el middleware checkAuth para proteger las rutas y que solo usuarios autenticados puedan acceder a ellas
router
  .route("/")
  .post(checkAuth, agregarPaciente)
  .get(checkAuth, obtenerPacientes);

router
  .route("/:id")
  .get(checkAuth, obtenerPaciente)
  .put(checkAuth, actualizarPaciente)
  .delete(checkAuth, eliminarPaciente);

export default router;
