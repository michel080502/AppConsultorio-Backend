import Veterinario from "../models/Veterinario.js";
import generarJWT from "../helpers/generarJWT.js";
import generarId from "../helpers/generarId.js";
import emailRegistro from "../helpers/emailRegistro.js";
import emailOlvidePassword from "../helpers/emailOlvidePassword.js";
const registrar = async (req, res) => {
  const { nombre, email, telefono, password } = req.body;
  //Prevenir usuarios duplicados por email
  const existeUsuario = await Veterinario.findOne({ email });
  if (existeUsuario) {
    const error = new Error("Usuario ya registrado");
    return res.status(400).json({ msg: error.message });
  }

  //Guardamos un nuevo veterinario
  try {
    const veterinario = new Veterinario(req.body);
    const veterinarioGuardado = await veterinario.save();
    //Enviar el email
    emailRegistro({ email, nombre, token: veterinarioGuardado.token });
    return res
      .status(201)
      .json({ msg: "Registrando usuarios", user: veterinarioGuardado });
  } catch (error) {
    console.log(`Error al registrar `, error);
    return res.status(500).json({ msg: "Error al registrar usuario" });
  }
};

const perfil = async (req, res) => {
  const { veterinario } = req;
  res.json(veterinario);
};

const confirmar = async (req, res) => {
  const { token } = req.params;
  const usuarioConfirmar = await Veterinario.findOne({ token });
  if (!usuarioConfirmar) {
    const error = new Error("Token no valido");
    return res.status(404).json({ msg: error.message });
  }

  try {
    usuarioConfirmar.token = null;
    usuarioConfirmar.confirmado = true;
    const usuarioActualizado = await usuarioConfirmar.save();
    res.json({ msg: "Usuario confirmado correctamente" });
  } catch (error) {
    console.log(error);
  }
};

const autenticar = async (req, res) => {
  const { email, password } = req.body;
  //Comprobar si el usuario existe
  const usuario = await Veterinario.findOne({ email: email });
  if (!usuario) {
    const error = new Error("El usuario no existe");
    return res.status(401).json({ msg: error.message });
  }
  //Comprobar si el usuario esta confirmado
  if (!usuario.confirmado) {
    const error = new Error("Tu cuenta no ha sido confirmada");
    return res.status(401).json({ msg: error.message });
  }

  //Revisar el password
  if (await usuario.comprobarPassword(password)) {
    //Autenticar
    usuario.token = generarJWT(usuario.id);
    res.json({
      _id: usuario._id,
      nombre: usuario.nombre,
      email: usuario.email,
      token: usuario.token,
      web: usuario.web,
      telefono: usuario.telefono,
    });
  } else {
    const error = new Error("Credenciales incorrectas");
    return res.status(401).json({ msg: error.message });
  }
};

const olvidePassword = async (req, res) => {
  const { email } = req.body;

  const exitseVeterinario = await Veterinario.findOne({ email });

  if (!exitseVeterinario) {
    const error = new Error("Correo no encontrado");
    return res.status(400).json({ msg: error.message });
  }

  //Comprobar si el veterinario esta confirmado
  if (!exitseVeterinario.confirmado) {
    const error = new Error("Cuenta no confirmada");
    return res.status(400).json({ msg: error.message });
  }

  try {
    exitseVeterinario.token = generarId();
    await exitseVeterinario.save();
    //Enviar email
    emailOlvidePassword({
      email,
      nombre: exitseVeterinario.nombre,
      token: exitseVeterinario.token,
    });
    return res.json({ msg: "Hemos enviado un email con las instrucciones" });
  } catch (error) {
    console.log(error);
  }
};
const comprobarToken = async (req, res) => {
  const { token } = req.params;
  //Validamos token para cambio de contraseña
  const tokenValido = await Veterinario.findOne({ token });

  console.log(tokenValido);

  //Si es valido el token y el usuario  esta confirmado
  if (tokenValido && tokenValido.confirmado) {
    res.json({ msg: "Token valido" });
  } else {
    const error = new Error("Token no valido");
    return res.status(400).json({ msg: error.message });
  }
};
const nuevoPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  const veterinario = await Veterinario.findOne({ token });
  if (!veterinario) {
    const error = new Error("Hubo un error");
    return res.status(400).json({ msg: error.message });
  }

  try {
    veterinario.token = null;
    veterinario.password = password;
    await veterinario.save();
    return res.json({ msg: "Password modificado correctamente" });
  } catch (error) {
    console.log(error);
  }
};

const actualizarPerfil = async (req, res) => {
  const id = req.params.id;
  const datosNuevos = req.body;
  const veterinario = await Veterinario.findById(id);
  if (!veterinario) {
    const error = new Error("Hubo un error");
    return res.status(400).json({ msg: error.message });
  }
  const { email } = datosNuevos;
  if (veterinario.email !== datosNuevos.email) {
    const existeEmail = await Veterinario.findOne({ email });
    if (existeEmail) {
      const error = new Error("El email ya esta asociado a otra cuenta");
      return res.status(400).json({ msg: error.message });
    }
  }

  try {
    veterinario.nombre = datosNuevos.nombre;
    veterinario.email = datosNuevos.email;
    veterinario.web = datosNuevos.web;
    veterinario.telefono = datosNuevos.telefono;
    const veterinarioActualizado = await veterinario.save();
    return res.json(veterinarioActualizado);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ msg: "Hubo error" });
  }
};

const actualizarPassword = async (req, res) => {
  //Leer datos
  const { id } = req.veterinario;
  const { pwd_actual, pwd_nuevo } = req.body;

  //Comprobar que exista vet
  const veterinario = await Veterinario.findById(id);
  if (!veterinario) {
    const error = new Error("Hubo un error");
    return res.status(400).json({ msg: error.message });
  }
  //Comprobar password
  if (await veterinario.comprobarPassword(pwd_actual)) {
    //Almacenar pwd
    veterinario.password = pwd_nuevo;
    await veterinario.save();
    return res.json({ msg: "Password actualizado correctamente" });
  } else {
    const error = new Error("El password actual es incorrecto");
    return res.status(400).json({ msg: error.message });
  }

  //Cambiar password
};

export {
  perfil,
  registrar,
  confirmar,
  autenticar,
  olvidePassword,
  comprobarToken,
  nuevoPassword,
  actualizarPerfil,
  actualizarPassword,
};
