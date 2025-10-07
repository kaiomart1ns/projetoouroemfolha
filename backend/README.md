Rotas principais:
- `GET /clientes` -> lista clientes (retorna cliente_id)
- `GET /clientes/:id` -> get cliente
- `POST /clientes` -> cria cliente (retorna objeto criado)
- `PUT /clientes/:id` -> atualiza cliente (retorna objeto atualizado)
- `DELETE /clientes/:id` -> deleta cliente (livros associados também deletados)
- `GET /clientes/:id/livros` -> lista livros do cliente
- `GET /livros` -> lista livros (cada livro inclui campo cliente com nome/CPF)
- `GET /livros/:id` -> get livro
- `POST /livros` -> cria livro (necessita cliente_id)
- `PUT /livros/:id` -> atualiza livro
- `DELETE /livros/:id` -> deleta livro

Feito - Kaio Martins Pereira. 10482326630 (RA)

PROFESSOR, LEMBRAR DE DAR NPM INSTALL NA PASTA BACKEND! OK