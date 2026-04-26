import Category from '../models/categoryModel.js';

// tenemos una funcion por cada acción (crear, traer todo, traer uno (por id), actualizar, borrar uno)
const create = async (data) => {
    const category = new Category(data);
    return await category.save();
};

const getAll = async () => {
    return await Category.find();
};

const getOne = async (id) => {
    return await Category.findById(id);
};

const update = async (id, data) => {
    return await Category.findByIdAndUpdate(id, data, { new: true });
};

const deleteOne = async (id) => {
    return await Category.findByIdAndDelete(id);
};

// exportamos todas las funciones juntas
export { create, getAll, getOne, update, deleteOne };