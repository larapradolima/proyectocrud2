import express from 'express';
import * as userController from '../controllers/userController.js';
import verifyToken from '../middleware/verifyToken.js';

const route = express.Router();

// Ruta pública - no necesita token
route.post('/login', userController.login);
route.post('/', userController.create);
route.get('/', userController.getAll);
route.get('/:id', userController.getOne);

// Rutas protegidas - necesitan token
// verifyToken se ejecuta ANTES del controller
route.put('/:id', verifyToken, userController.update);
route.delete('/:id', verifyToken, userController.deleteOne);

export default route;