import mysql from 'mysql2/promise';
import 'dotenv/config';

// Configuração do Pool de conexões
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Teste de conexão imediato
try {
    const connection = await pool.getConnection();
    console.log('Conexão realizada.');
    connection.release();
} catch (error) {
    console.error('Erro ao conectar no banco de dados:', error.message);
}

export default pool;