import express from 'express';
import * as productController from '../controllers/productController.js';

const route = express.Router();

route.post('/', productController.create);
route.get('/', productController.getAll);
route.get('/:id', productController.getOne);
route.put('/:id', productController.update);
route.delete('/:id', productController.deleteOne);

export default route;