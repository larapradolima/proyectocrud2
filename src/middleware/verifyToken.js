import jwt from 'jsonwebtoken';

// Este middleware se ejecuta ANTES del controller
// Verifica que el usuario esté autenticado
const verifyToken = (req, res, next) => {
    // El token viene en el header "Authorization"
    const token = req.headers['authorization'];

    if (!token) {
        // 403 = "prohibido, no tenés permiso"
        return res.status(403).json({ error: 'Token requerido' });
    }

    try {
        // Verifica que el token sea válido con la clave secreta del .env
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // Guardamos el usuario decodificado para usarlo en el controller
        req.user = decoded;
        // next() = "todo ok, seguí con el controller"
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Token inválido' });
    }
};

export default verifyToken;