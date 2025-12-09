import mongoose from "mongoose";

const conectionDB = async () => {
  try {
    //Nos conectamos a la base de datos de MongoDB con la string de conexión proporcionada por MongoDB Atlas
    const db = await mongoose.connect(process.env.MONGO_URI);

    //Armamos la URL de conexión para mostrarla en consola cuando la conexión sea exitosa
    const url = `${db.connection.host}:${db.connection.port}`;

    console.log(`MongoDB conectado en: ${url}`);
  } catch (error) {
    //Si hay un error en la conexión, lo mostramos en consola y detenemos la ejecución del programa
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default conectionDB;
