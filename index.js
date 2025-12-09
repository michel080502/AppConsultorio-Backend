import express from "express";
import conectionDB from "./config/db.js";
import veteriarioRouter from "./routes/veterinario.routes.js";
import pacientesRouter from "./routes/paciente.routes.js";
import cors from "cors";

const app = express();
//Habilitamos express.json para que nuestro backend pueda recibir datos en formato JSON
app.use(express.json());

conectionDB();

const whitelist = [process.env.FRONTEND_URL]
const corsOptions = {
 origin: function (origin, callback) {
   if(!origin){//for bypassing postman req with  no origin
     return callback(null, true);
   }
    if (whitelist.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  }
}

//Habilitar CORS para que el frontend pueda comunicarse con el backend 
app.use(cors(corsOptions));
const PORT = process.env.PORT || 4000;

//Routing
app.use("/api/veterinarios", veteriarioRouter);
app.use("/api/pacientes", pacientesRouter);

app.listen(PORT, () => {
  console.log("Servirdor funcionando en el puerto", PORT);
});
