const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /clientes
router.get('/', async (req, res) => {
  try{
    const [rows] = await pool.query('SELECT cliente_id, cli_cpf, cli_nome, cli_telefone, cli_email FROM CLIENTES');
    res.json(rows);
  }catch(err){ console.error(err); res.status(500).send('Erro ao buscar clientes'); }
});

// GET /clientes/:id
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  try{
    const [rows] = await pool.query('SELECT cliente_id, cli_cpf, cli_nome, cli_telefone, cli_email FROM CLIENTES WHERE cliente_id = ?', [id]);
    if(rows.length===0) return res.status(404).send('Cliente não encontrado');
    res.json(rows[0]);
  }catch(err){ console.error(err); res.status(500).send('Erro ao buscar cliente'); }
});

// POST /clientes
router.post('/', async (req, res) => {
  const { cli_cpf, cli_nome, cli_telefone, cli_email } = req.body;
  if(!cli_nome || !cli_email) return res.status(400).send('campos obrigatórios faltando');
  try{
    const [result] = await pool.query('INSERT INTO CLIENTES (cli_cpf, cli_nome, cli_telefone, cli_email) VALUES (?, ?, ?, ?)', [cli_cpf || null, cli_nome, cli_telefone || null, cli_email]);
    const clienteId = result.insertId;
    const [rows] = await pool.query('SELECT cliente_id, cli_cpf, cli_nome, cli_telefone, cli_email FROM CLIENTES WHERE cliente_id = ?', [clienteId]);
    res.status(201).json(rows[0]);
  }catch(err){
    console.error(err);
    res.status(500).send('Erro ao criar cliente');
  }
});

// PUT /clientes/:id
router.put('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const { cli_cpf, cli_nome, cli_telefone, cli_email } = req.body;
  if(!cli_nome || !cli_email) return res.status(400).send('campos obrigatórios faltando');
  try{
    await pool.query('UPDATE CLIENTES SET cli_cpf = ?, cli_nome = ?, cli_telefone = ?, cli_email = ? WHERE cliente_id = ?', [cli_cpf || null, cli_nome, cli_telefone || null, cli_email, id]);
    const [rows] = await pool.query('SELECT cliente_id, cli_cpf, cli_nome, cli_telefone, cli_email FROM CLIENTES WHERE cliente_id = ?', [id]);
    res.json(rows[0]);
  }catch(err){
    console.error(err);
    res.status(500).send('Erro ao atualizar cliente');
  }
});

// DELETE /clientes/:id
router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id);
  try{
    
    const [result] = await pool.query('DELETE FROM CLIENTES WHERE cliente_id = ?', [id]);
    if(result.affectedRows===0) return res.status(404).send('Cliente não encontrado');
    res.send('Cliente e livros associados excluídos');
  }catch(err){
    console.error(err);
    res.status(500).send('Erro ao excluir cliente');
  }
});

// GET /clientes/:id/livros
router.get('/:id/livros', async (req, res) => {
  const id = Number(req.params.id);
  try{
    const [rows] = await pool.query('SELECT liv_id, liv_titulo, liv_autor, cliente_id FROM LIVROS WHERE cliente_id = ?', [id]);
    res.json(rows);
  }catch(err){ console.error(err); res.status(500).send('Erro ao buscar livros do cliente'); }
});

module.exports = router;
