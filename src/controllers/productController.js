import * as productService from '../services/productService.js';

const create = async (req, res) => {
    try {
        const product = await productService.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getAll = async (req, res) => {
    try {
        const products = await productService.getAll();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getOne = async (req, res) => {
    try {
        const product = await productService.getOne(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Libro no encontrado' });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const update = async (req, res) => {
    try {
        const product = await productService.update(req.params.id, req.body);
        if (!product) {
            return res.status(404).json({ error: 'Libro no encontrado' });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteOne = async (req, res) => {
    try {
        const product = await productService.deleteOne(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Libro no encontrado' });
        }
        res.status(200).json({ message: 'Libro eliminado con exito' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export { create, getAll, getOne, update, deleteOne };