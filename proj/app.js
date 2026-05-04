import express from 'express';
import cors from 'cors';

const app = express();

// Middlewares Iniciais
app.use(cors());
app.use(express.json()); // O middleware de JSON deve ser chamado assim

// Rota de teste
app.get('/', (req, res) => {
    res.send('API do Sistema de Musculação Gamificado rodando!');
});

// Exporta a instância do app para o server.js
export default app;