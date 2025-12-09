import Paciente from "../models/Paciente.js";
import mongoose from "mongoose";
const agregarPaciente = async (req, res) => {
  const paciente = new Paciente(req.body);
  paciente.veterinario = req.veterinario._id;
  try {
    const nuevoPaciente = await paciente.save();
    res.json(nuevoPaciente);
  } catch (error) {
    console.log(error);
  }
};
const obtenerPacientes = async (req, res) => {
  //Filtramos los pacientes por veterinario autenticado en el middleware
  const pacientes = await Paciente.find()
    .where("veterinario")
    .equals(req.veterinario);
  res.json(pacientes);
};

const obtenerPaciente = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    const error = new Error("Id no válido");
    return res.status(403).json({ msg: error.message });
  }
  const paciente = await Paciente.findById(id);

  if (!paciente) {
    return res.status(404).json({ msg: "No encontrado" });
  }

  //Convertimos a string los ObjectId para compararlos correctamente
  if (paciente.veterinario._id.toString() !== req.veterinario._id.toString()) {
    return res.status(400).json({ msg: "Accion no valida" });
  }

  res.json(paciente);
};

const actualizarPaciente = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    const error = new Error("Id no válido");
    return res.status(403).json({ msg: error.message });
  }
  const paciente = await Paciente.findById(id);

  if (!paciente) {
    return res.status(404).json({ msg: "No encontrado" });
  }

  //Convertimos a string los ObjectId para compararlos correctamente
  if (paciente.veterinario._id.toString() !== req.veterinario._id.toString()) {
    return res.status(400).json({ msg: "Accion no valida" });
  }

  //Actualiza paciente
  paciente.nombre = req.body.nombre;
  paciente.propietario = req.body.propietario || paciente.propietario;
  paciente.email = req.body.email || paciente.email;
  paciente.fecha = req.body.fecha || paciente.fecha;
  paciente.sintomas = req.body.sintomas || paciente.sintomas;

  try {
    const pacienteActualizado = await paciente.save();
    res.json(pacienteActualizado);
  } catch (e) {
    console.log(e);
  }
};

const eliminarPaciente = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    const error = new Error("Id no válido");
    return res.status(403).json({ msg: error.message });
  }
  const paciente = await Paciente.findById(id);

  if (!paciente) {
    return res.status(404).json({ msg: "No encontrado" });
  }

  //Convertimos a string los ObjectId para compararlos correctamente
  if (paciente.veterinario._id.toString() !== req.veterinario._id.toString()) {
    return res.status(400).json({ msg: "Accion no valida" });
  }
  try {
    await paciente.deleteOne();
    res.json({ msg: "Paciente eliminado" });
  } catch (error) {
    console.log(error);
  }
};

export {
  agregarPaciente,
  obtenerPacientes,
  obtenerPaciente,
  actualizarPaciente,
  eliminarPaciente,
};
