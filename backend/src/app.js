const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const clientesRouter = require('./routes/clientes');
const livrosRouter = require('./routes/livros');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/clientes', clientesRouter);
app.use('/livros', livrosRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Back rodando na porta: ${PORT}`));
