import jwt from "jsonwebtoken";
import Veterinario from "../models/Veterinario.js";
const checkAuth = async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    //Revisar que el token es valido
    try {
      token = req.headers.authorization.split(" ")[1];
      //Obtiene la informacion del JWT con la palabra secreta
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      //Se agrega la informacion del veterinario al request para que el controlador acceda a ella
      req.veterinario = await Veterinario.findById(decoded.id).select(
        "-password -token -confirmado"
      );
      return next();
    } catch (e) {
      console.log(e);
      const error = new Error("Token no válido");
      return res.status(403).json({ msg: error.message });
    }
  }

  if (!token) {
    const error = new Error("Token no válido");
    res.status(403).json({ msg: error.message });
  }
};

export default checkAuth;
