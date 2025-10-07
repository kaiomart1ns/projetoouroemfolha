async function loadLivros(){
  try{
    const livros = await apiGet('/livros');
    renderLivros(livros);
    const clientes = await apiGet('/clientes');
    populateClienteSelect(clientes);
  }catch(err){
    console.error(err);
    showAlert('Erro ao carregar livros: ' + err.message, 'danger', 8000);
  }
}

function renderLivros(livros){
  const tbody = document.querySelector('#livrosTable tbody');
  tbody.innerHTML = '';
  livros.forEach(l=>{
    const tr = document.createElement('tr');
    const clienteText = l.cliente ? `${l.cliente.cli_nome} — ${formatCPF(l.cliente.cli_cpf||'')}` : '';
    tr.innerHTML = `
      <td>${l.liv_id}</td>
      <td>${l.liv_titulo}</td>
      <td>${l.liv_autor}</td>
      <td>${clienteText}</td>
      <td>
        <button class="btn btn-sm btn-warning me-1" onclick="editLivro(${l.liv_id})">Editar</button>
        <button class="btn btn-sm btn-danger" onclick="deleteLivro(${l.liv_id})">Excluir</button>
      </td>`;
    tbody.appendChild(tr);
  });
}

document.getElementById('livroForm')?.addEventListener('submit', async function(e){
  e.preventDefault();
  const id = document.getElementById('liv_id').value;
  const titulo = document.getElementById('liv_titulo').value.trim();
  const autor = document.getElementById('liv_autor').value.trim();
  const cliente_id = document.getElementById('liv_cliente_id').value;
  if(!titulo || !autor || !cliente_id){ showAlert('Preencha todos os campos do livro.','warning'); return; }
  const payload = { liv_titulo: titulo, liv_autor: autor, cliente_id: Number(cliente_id) };
  try{
    if(id){
      await apiPut('/livros/' + id, payload);
    } else {
      await apiPost('/livros', payload);
    }
    const modal = bootstrap.Modal.getInstance(document.getElementById('livroModal'));
    modal.hide();
    showAlert('Livro salvo com sucesso.');
    loadLivros();
  }catch(err){
    showAlert('Erro ao salvar livro: ' + err.message, 'danger', 8000);
  }
});

async function editLivro(id){
  try{
    const l = await apiGet('/livros/' + id);
    document.getElementById('liv_id').value = l.liv_id;
    document.getElementById('liv_titulo').value = l.liv_titulo;
    document.getElementById('liv_autor').value = l.liv_autor;
    document.getElementById('liv_cliente_id').value = l.cliente_id || '';
    new bootstrap.Modal(document.getElementById('livroModal')).show();
  }catch(err){
    showAlert('Erro ao carregar livro: ' + err.message, 'danger', 8000);
  }
}

async function deleteLivro(id){
  if(!confirm('Confirma exclusão deste livro?')) return;
  try{
    await apiDelete('/livros/' + id);
    showAlert('Livro excluído.');
    loadLivros();
  }catch(err){
    showAlert('Erro ao excluir livro: ' + err.message, 'danger', 8000);
  }
}

window.addEventListener('load', ()=>{ if(document.getElementById('livrosTable')) loadLivros(); });
