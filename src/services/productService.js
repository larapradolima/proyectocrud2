import Product from '../models/productModel.js';

const create = async (data) => {
    const product = new Product(data);
    return await product.save();
};

const getAll = async () => {
    return await Product.find().populate('categoria');
};

const getOne = async (id) => {
    return await Product.findById(id).populate('categoria');
};

const update = async (id, data) => {
    return await Product.findByIdAndUpdate(id, data, { new: true });
};

const deleteOne = async (id) => {
    return await Product.findByIdAndDelete(id);
};

export { create, getAll, getOne, update, deleteOne };