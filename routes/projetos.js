const express = require('express');
const pool = require('../db');

const router = express.Router();

const ALLOWED_STATUS = ['ativo', 'pausado', 'concluido'];

function parseValidId(rawId) {
  if (!/^\d+$/.test(rawId)) return null;
  const num = Number(rawId);
  return Number.isSafeInteger(num) && num > 0 ? num : null;
}

// POST /projetos - Cria um novo projeto
router.post('/', async (req, res) => {
  try {
    const { titulo, descricao, status } = req.body;

    if (typeof titulo !== 'string' || titulo.trim().length === 0) {
      return res.status(400).json({ erro: 'O campo "titulo" é obrigatório.' });
    }
    if (titulo.trim().length > 120) {
      return res.status(400).json({ erro: 'O campo "titulo" deve ter no máximo 120 caracteres.' });
    }
    if (descricao !== undefined && descricao !== null && typeof descricao !== 'string') {
      return res.status(400).json({ erro: 'O campo "descricao" deve ser um texto.' });
    }

    const finalStatus = status === undefined ? 'ativo' : status;
    if (typeof finalStatus !== 'string' || !ALLOWED_STATUS.includes(finalStatus)) {
      return res.status(400).json({
        erro: `Status inválido. Use um de: ${ALLOWED_STATUS.join(', ')}.`,
      });
    }

    const cleanTitulo = titulo.trim();
    const cleanDescricao =
      descricao === undefined || descricao === null ? null : descricao.trim() || null;

    const result = await pool.query(
      `INSERT INTO projetos (titulo, descricao, status)
       VALUES ($1, $2, $3)
       RETURNING id, titulo, descricao, status, criado_em`,
      [cleanTitulo, cleanDescricao, finalStatus]
    );

    return res.status(201).json(result.rows[0]);
  } catch (erro) {
    console.error('Erro no POST /projetos:', erro.message);
    return res.status(500).json({ erro: 'Erro interno ao criar projeto.' });
  }
});

// GET /projetos - Lista projetos
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, titulo, descricao, status, criado_em
       FROM projetos
       ORDER BY id DESC`
    );
    return res.json(result.rows);
  } catch (erro) {
    console.error('Erro no GET /projetos:', erro.message);
    return res.status(500).json({ erro: 'Erro interno ao listar projetos.' });
  }
});

// GET /projetos/:id - Busca um projeto por ID
router.get('/:id', async (req, res) => {
  try {
    const id = parseValidId(req.params.id);
    if (!id) {
      return res.status(400).json({ erro: 'ID inválido. Informe um número inteiro positivo.' });
    }

    const result = await pool.query(
      `SELECT id, titulo, descricao, status, criado_em
       FROM projetos
       WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ erro: 'Projeto não encontrado.' });
    }

    return res.json(result.rows[0]);
  } catch (erro) {
    console.error('Erro no GET /projetos/:id:', erro.message);
    return res.status(500).json({ erro: 'Erro interno ao buscar projeto.' });
  }
});

// PUT /projetos/:id - Atualiza um projeto por ID
router.put('/:id', async (req, res) => {
  try {
    const id = parseValidId(req.params.id);
    if (!id) {
      return res.status(400).json({ erro: 'ID inválido. Informe um número inteiro positivo.' });
    }

    const { titulo, descricao, status } = req.body;

    if (typeof titulo !== 'string' || titulo.trim().length === 0) {
      return res.status(400).json({ erro: 'O campo "titulo" é obrigatório.' });
    }
    if (titulo.trim().length > 120) {
      return res.status(400).json({ erro: 'O campo "titulo" deve ter no máximo 120 caracteres.' });
    }
    if (descricao !== undefined && descricao !== null && typeof descricao !== 'string') {
      return res.status(400).json({ erro: 'O campo "descricao" deve ser um texto.' });
    }
    if (typeof status !== 'string' || !ALLOWED_STATUS.includes(status)) {
      return res.status(400).json({
        erro: `Status inválido. Use um de: ${ALLOWED_STATUS.join(', ')}.`,
      });
    }

    const cleanTitulo = titulo.trim();
    const cleanDescricao =
      descricao === undefined || descricao === null ? null : descricao.trim() || null;

    const result = await pool.query(
      `UPDATE projetos
       SET titulo = $1, descricao = $2, status = $3
       WHERE id = $4
       RETURNING id, titulo, descricao, status, criado_em`,
      [cleanTitulo, cleanDescricao, status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ erro: 'Projeto não encontrado.' });
    }

    return res.json(result.rows[0]);
  } catch (erro) {
    console.error('Erro no PUT /projetos/:id:', erro.message);
    return res.status(500).json({ erro: 'Erro interno ao atualizar projeto.' });
  }
});

// DELETE /projetos/:id - Remove um projeto por ID
router.delete('/:id', async (req, res) => {
  try {
    const id = parseValidId(req.params.id);
    if (!id) {
      return res.status(400).json({ erro: 'ID inválido. Informe um número inteiro positivo.' });
    }

    const result = await pool.query(
      `DELETE FROM projetos
       WHERE id = $1
       RETURNING id`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ erro: 'Projeto não encontrado.' });
    }

    return res.status(200).json({ mensagem: 'Projeto removido com sucesso.', id: result.rows[0].id });
  } catch (erro) {
    console.error('Erro no DELETE /projetos/:id:', erro.message);
    return res.status(500).json({ erro: 'Erro interno ao remover projeto.' });
  }
});

// GET /projetos - Lista os projetos cadastrados
router.get('/', async (req, res) => {
  try {
    const resultado = await pool.query(
      'SELECT id, titulo, descricao, status, criado_em FROM projetos ORDER BY id DESC'
    );
    return res.json(resultado.rows);
  } catch (erro) {
    console.error('Erro no GET /projetos:', erro.message);
    return res.status(500).json({ erro: 'Erro interno ao listar projetos.' });
  }
});

// GET /projetos/:id - Busca um projeto específico pelo ID
router.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);

    // Validação simples para evitar ID inválido (ex.: /projetos/abc ou /projetos/0)
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: 'ID inválido. Informe um número inteiro positivo.' });
    }

    const resultado = await pool.query(
      'SELECT id, titulo, descricao, status, criado_em FROM projetos WHERE id = $1',
      [id]
    );

    if (resultado.rows.length === 0) { // === significa "estritamente igual", ou seja, compara tanto o valor quanto o tipo. Aqui, estamos verificando se o array de resultados está vazio, indicando que nenhum projeto foi encontrado com o ID fornecido.
      return res.status(404).json({ erro: 'Projeto não encontrado.' });
    }

    return res.json(resultado.rows[0]);
  } catch (erro) {
    console.error('Erro no GET /projetos/:id:', erro.message);
    return res.status(500).json({ erro: 'Erro interno ao buscar projeto.' });
  }
});

        /*
        Diferença entre console e return:
        - Apenas imprime uma mensagem no terminal/saída do ambiente para você observar durante o desenvolvimento ou monitoramento. Ele não encerra a função e não envia dados na resposta HTTP para o cliente.
        - Encerra a execução da função naquele ponto e devolve um valor para quem chamou a função. Dentro de uma rota do Express
        
        */

// PUT /projetos/:id - Atualiza um projeto existente pelo ID
router.put('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: 'ID inválido. Informe um número inteiro positivo.' });
    }

    const { titulo, descricao, status } = req.body;
    const statusPermitidos = ['ativo', 'pausado', 'concluido'];

    if (typeof titulo !== 'string' || titulo.trim().length === 0 || titulo.trim().length > 120) {
      return res.status(400).json({ erro: 'Título obrigatório (1 a 120 caracteres).' });
    }

    if (descricao !== undefined && descricao !== null && typeof descricao !== 'string') {
      return res.status(400).json({ erro: 'Descrição deve ser um texto.' });
    }

    if (typeof status !== 'string' || !statusPermitidos.includes(status)) {
      return res.status(400).json({ erro: 'Status inválido. Use: ativo, pausado ou concluido.' });
    }

    const tituloLimpo = titulo.trim();
    const descricaoLimpa =
      descricao === undefined || descricao === null ? null : descricao.trim() || null;

    const resultado = await pool.query(
      `UPDATE projetos
       SET titulo = $1, descricao = $2, status = $3
       WHERE id = $4
       RETURNING id, titulo, descricao, status, criado_em`, 
      [tituloLimpo, descricaoLimpa, status, id]
    );
    //RETURNING ... faz o PostgreSQL devolver o registro já atualizado na mesma ida ao banco.

    if (resultado.rows.length === 0) {
      return res.status(404).json({ erro: 'Projeto não encontrado.' });
    }

    return res.json(resultado.rows[0]);
  } catch (erro) {
    console.error('Erro no PUT /projetos/:id:', erro.message);
    return res.status(500).json({ erro: 'Erro interno ao atualizar projeto.' });
  }
});

// DELETE /projetos/:id - Remove um projeto pelo ID
router.delete('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: 'ID inválido. Informe um número inteiro positivo.' });
    }

    const resultado = await pool.query(
      'DELETE FROM projetos WHERE id = $1 RETURNING id',
      [id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ erro: 'Projeto não encontrado.' });
    }

    return res.status(200).json({
      mensagem: 'Projeto removido com sucesso.',
      id: resultado.rows[0].id,
    });
  } catch (erro) {
    console.error('Erro no DELETE /projetos/:id:', erro.message);
    return res.status(500).json({ erro: 'Erro interno ao remover projeto.' });
  }
});


//Finalmente, exportamos o router para que ele possa ser usado em outros arquivos, como o server.js, onde as rotas são registradas na aplicação Express.
module.exports = router;