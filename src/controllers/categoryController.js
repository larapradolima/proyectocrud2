// importamos todas las funciones del service
import * as categoryService from '../services/categoryService.js';

// req = lo que manda el cliente (body, params, etc)
// res = lo que le devolvemos al cliente
const create = async (req, res) => {
    try {
        // req.body tiene los datos (paquete) que mandó el cliente
        const category = await categoryService.create(req.body);
        // 201 = "creado exitosamente"
        res.status(201).json(category);
    } catch (error) {
        // 400 = "algo estuvo mal en tu pedido"
        res.status(400).json({ error: error.message });
    }
};

const getAll = async (req, res) => {
    try {
        const categories = await categoryService.getAll();
        // 200 = "todo ok"
        res.status(200).json(categories);
    } catch (error) {
        // 500 = "error interno del servidor"
        res.status(500).json({ error: error.message });
    }
};

const getOne = async (req, res) => {
    try {
        // req.params.id es el :id que viene en la URL
        // ej: GET /categories/abc123 → id = "abc123"
        const category = await categoryService.getOne(req.params.id);
        if (!category) {
            // 404 = "no encontrado"
            return res.status(404).json({ error: 'Categoría no encontrada' });
        }
        res.status(200).json(category);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const update = async (req, res) => {
    try {
        // Necesita el ID de la URL + los nuevos datos del body
        const category = await categoryService.update(req.params.id, req.body);
        if (!category) {
            return res.status(404).json({ error: 'Categoría no encontrada' });
        }
        res.status(200).json(category);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteOne = async (req, res) => {
    try {
        const category = await categoryService.deleteOne(req.params.id);
        if (!category) {
            return res.status(404).json({ error: 'Categoría no encontrada' });
        }
        // Le avisamos que se borró correctamente
        res.status(200).json({ message: 'Categoría eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export { create, getAll, getOne, update, deleteOne };