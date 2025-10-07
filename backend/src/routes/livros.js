const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /livros 
router.get('/', async (req, res) => {
  try{
    const [rows] = await pool.query(`SELECT L.liv_id, L.liv_titulo, L.liv_autor, L.cliente_id,
      C.cli_nome, C.cli_cpf FROM LIVROS L LEFT JOIN CLIENTES C ON L.cliente_id = C.cliente_id`);
    
    const mapped = rows.map(r => ({
      liv_id: r.liv_id, liv_titulo: r.liv_titulo, liv_autor: r.liv_autor, cliente_id: r.cliente_id,
      cliente: r.cliente_id ? { cli_nome: r.cli_nome, cli_cpf: r.cli_cpf, cliente_id: r.cliente_id } : null
    }));
    res.json(mapped);
  }catch(err){ console.error(err); res.status(500).send('Erro ao buscar livros'); }
});

// GET /livros/:id
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  try{
    const [rows] = await pool.query('SELECT liv_id, liv_titulo, liv_autor, cliente_id FROM LIVROS WHERE liv_id = ?', [id]);
    if(rows.length===0) return res.status(404).send('Livro não encontrado');
    res.json(rows[0]);
  }catch(err){ console.error(err); res.status(500).send('Erro ao buscar livro'); }
});

// POST /livros
router.post('/', async (req, res) => {
  const { liv_titulo, liv_autor, cliente_id } = req.body;
  if(!liv_titulo || !liv_autor || !cliente_id) return res.status(400).send('campos obrigatórios faltando');
  try{
    
    const [c] = await pool.query('SELECT cliente_id FROM CLIENTES WHERE cliente_id = ?', [cliente_id]);
    if(c.length===0) return res.status(400).send('Cliente associado não encontrado');
    const [result] = await pool.query('INSERT INTO LIVROS (liv_titulo, liv_autor, cliente_id) VALUES (?, ?, ?)', [liv_titulo, liv_autor, cliente_id]);
    const livId = result.insertId;
    const [rows] = await pool.query('SELECT liv_id, liv_titulo, liv_autor, cliente_id FROM LIVROS WHERE liv_id = ?', [livId]);
    res.status(201).json(rows[0]);
  }catch(err){ console.error(err); res.status(500).send('Erro ao criar livro'); }
});

// PUT /livros/:id
router.put('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const { liv_titulo, liv_autor, cliente_id } = req.body;
  if(!liv_titulo || !liv_autor || !cliente_id) return res.status(400).send('campos obrigatórios faltando');
  try{
    const [c] = await pool.query('SELECT cliente_id FROM CLIENTES WHERE cliente_id = ?', [cliente_id]);
    if(c.length===0) return res.status(400).send('Cliente associado não encontrado');
    const [result] = await pool.query('UPDATE LIVROS SET liv_titulo = ?, liv_autor = ?, cliente_id = ? WHERE liv_id = ?', [liv_titulo, liv_autor, cliente_id, id]);
    if(result.affectedRows===0) return res.status(404).send('Livro não encontrado');
    const [rows] = await pool.query('SELECT liv_id, liv_titulo, liv_autor, cliente_id FROM LIVROS WHERE liv_id = ?', [id]);
    res.json(rows[0]);
  }catch(err){ console.error(err); res.status(500).send('Erro ao atualizar livro'); }
});

// DELETE /livros/:id
router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id);
  try{
    const [result] = await pool.query('DELETE FROM LIVROS WHERE liv_id = ?', [id]);
    if(result.affectedRows===0) return res.status(404).send('Livro não encontrado');
    res.send('Livro excluído');
  }catch(err){ console.error(err); res.status(500).send('Erro ao excluir livro'); }
});

module.exports = router;
