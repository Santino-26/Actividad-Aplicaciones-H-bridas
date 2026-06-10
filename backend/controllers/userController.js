import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const userModel = new User();

// REGISTRO
export const register = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;

        if (!nombre || !email || !password) {
            return res.status(400).json({ error: 'Faltan campos obligatorios' });
        }

        // Verificar si el email ya existe
        const existingUser = await userModel.findByEmail(email);
        if (existingUser) {
            return res.status(400).json({ error: 'El email ya está registrado' });
        }

        // Encriptar contraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await userModel.save({
            nombre,
            email,
            password: hashedPassword
        });

        res.status(201).json({ message: 'Usuario registrado con éxito', id: newUser });

    } catch (error) {
        res.status(500).json({ error: 'Error al registrar', message: error.message });
    }
};

// LOGIN
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Faltan campos obligatorios' });
        }

        // Buscar usuario
        const user = await userModel.findByEmail(email);
        if (!user) {
            return res.status(401).json({ error: 'Email o contraseña incorrectos' });
        }

        // Verificar contraseña
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(401).json({ error: 'Email o contraseña incorrectos' });
        }

        // Generar token JWT
        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ message: 'Login exitoso', token });

    } catch (error) {
    res.status(500).json({ error: 'Error al registrar', message: error.message });
}
};

// OBTENER TODOS LOS USUARIOS
export const getUsers = async (req, res) => {
    try {
        const users = await userModel.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener usuarios' });
    }
};