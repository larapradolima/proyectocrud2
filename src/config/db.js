import mongoose from "mongoose";

const conectarDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ ¡Conexión exitosa a MongoDB Atlas!');
    } catch (error) {
        console.error('❌ Error al conectar a la DB:', error.message);
        process.exit(1);
    }
};

export default conectarDB;