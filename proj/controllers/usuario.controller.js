import db from '../database/db.js'

export const usuarioController = {

    //POST
    cadastrarUsario: async (req, res) => {
        try {

            const { nome, celular, senha, tipo} = req.body;

            const sql = 'INSERT INTO usuarios (nome, celular, senha, tipo) VALUES (?,?,?,?)';

            const [result] = await db.execute(sql, [nome, celular, senha, tipo]);

            return res.status(201).json({
                message: "usuario criado com sucesso"
            });

        } catch (error) {
            return res.status(500).json({message: "Erro ao criar usuário", error: error.message});
        }
    },

    //GET
    listarTodosUsuarios: async (req, res) => {
        try{
            const [rows] = await db.execute('SELECT id, nome, celular, tipo, xp_total FROM usuarios')
            return res.status(200).json({message: 'Lista usuarios', data: rows });
        } catch (error) {
            return res.status(500).json({message: 'Erro ao buscar usuarios', error: error.message});
        }
    }
}