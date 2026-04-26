import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true }
});

export default mongoose.model('Category', categorySchema);

//las categorías de mis diferentes productos (dislexia, TEA, estimulación temprana )