import User from '../models/userModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const create = async (data) => {
    const user = new User(data);
    return await user.save();
};

const getAll = async () => {
    return await User.find();
};

const getOne = async (id) => {
    return await User.findById(id);
};

const update = async (id, data) => {
    return await User.findByIdAndUpdate(id, data, { new: true });
};

const deleteOne = async (id) => {
    return await User.findByIdAndDelete(id);
};

// Nueva función de login
const login = async (email, password) => {
    // Buscamos el usuario por email
    const user = await User.findOne({ email });
    if (!user) {
        throw new Error('Usuario no encontrado');
    }

    // bcrypt compara la password ingresada con la hasheada en la DB
    const passwordValida = await bcrypt.compare(password, user.password);
    if (!passwordValida) {
        throw new Error('Contraseña incorrecta');
    }

    // Si todo ok, generamos el token con el ID del usuario
    // el token expira en 24 horas
    const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
    );

    return token;
};

export { create, getAll, getOne, update, deleteOne, login };