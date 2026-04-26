import 'dotenv/config';
import express from 'express';
import cors from 'cors'; // permite que el frontend se conecte a la API

import conectarDB from './src/config/db.js';
import productRoute from './src/routes/productRoute.js';
import categoryRoute from './src/routes/categoryRoute.js';
import userRoute from './src/routes/userRoute.js';

const app = express();

// Middlewares globales
app.use(cors()); // habilita CORS para cualquier origen
app.use(express.json()); // permite leer el body en formato JSON

// Conectamos a MongoDB
conectarDB();

// Rutas - cada entida
// Rutas - cada entidad tiene su prefijo
app.use('/products', productRoute);
app.use('/categories', categoryRoute);
app.use('/users', userRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor activo en puerto ${PORT}`));