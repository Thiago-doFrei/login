import { connection } from "./db.js";

export async function SignUp(nome, email, senha, tipo = 'usuario') {
    const [existingUser] = await connection.query(
        `SELECT id FROM cadastro WHERE email = ?`,
        [email]
    );

    if (existingUser.length > 0) {
        throw new Error('Email já cadastrado');
    }

    const [resultados] = await connection.query(
        `INSERT INTO cadastro (nome, email, senha, tipo) VALUES (?, ?, ?, ?)`,
        [nome, email, senha, tipo]
    );

    return resultados;
}

export async function Login(email, senha) {
    const [users] = await connection.query(
        `SELECT id, nome, email, tipo FROM cadastro WHERE email = ? AND senha = ?`,
        [email, senha]
    );

    if (users.length === 0) {
        throw new Error('Email ou senha incorretos');
    }

    return users[0];
}

export async function GetAllUsers() {
    const [users] = await connection.query(
        `SELECT id, nome, email, tipo, data_cadastro FROM cadastro ORDER BY data_cadastro DESC`
    );
    return users;
}

export async function SignUpAdmin(nome, email, senha) {
    return await SignUp(nome, email, senha, 'admin');
}