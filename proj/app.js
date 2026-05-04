import express from 'express';
import cors from 'cors';
import usuarioRoutes from './routes/usuario.routes.js';
import logger from './middlewares/logger.middleware.js';

const app = express();

// Middlewares Iniciais
app.use(cors());
app.use(express.json()); // O middleware de JSON deve ser chamado assim

app.use(logger); //sempre que houver uma interacao

app.use('/usuarios', usuarioRoutes);

// Exporta a instância do app para o server.js
export default app;