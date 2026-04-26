import express from 'express';
// Importamos las funciones del controller
import * as categoryController from '../controllers/categoryController.js';

const route = express.Router();

// POST /categories → crear categoría
route.post('/', categoryController.create);
// GET /categories → traer todas
route.get('/', categoryController.getAll);
// GET /categories/abc123 → traer una por ID
route.get('/:id', categoryController.getOne);
// PUT /categories/abc123 → actualizar una por ID
route.put('/:id', categoryController.update);
// DELETE /categories/abc123 → borrar una por ID
route.delete('/:id', categoryController.deleteOne);

export default route;