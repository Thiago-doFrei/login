import express from 'express';
import { SignUp, Login, GetAllUsers, SignUpAdmin } from '../repository/adminController.js';

const router = express.Router();

// Cadastro usuário comum
router.post('/signup', async (req, res) => {
    try {
        const { nome, email, senha } = req.body;
        const resultado = await SignUp(nome, email, senha);
        res.status(201).json({ 
            message: 'Usuário cadastrado com sucesso!',
            id: resultado.insertId 
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Cadastro admin
router.post('/signup-admin', async (req, res) => {
    try {
        const { nome, email, senha } = req.body;
        const resultado = await SignUpAdmin(nome, email, senha);
        res.status(201).json({ 
            message: 'Administrador cadastrado com sucesso!',
            id: resultado.insertId 
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, senha } = req.body;
        const user = await Login(email, senha);
        res.json({ 
            message: 'Login realizado com sucesso!',
            user: user
        });
    } catch (error) {
        res.status(401).json({ error: error.message });
    }
});

// Listar todos os usuários
router.get('/usuarios', async (req, res) => {
    try {
        const users = await GetAllUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

export default router;