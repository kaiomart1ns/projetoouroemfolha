async function loadClientes(){
  try{
    const clientes = await apiGet('/clientes');
    renderClientes(clientes);
    populateClienteSelect(clientes);
  }catch(err){
    console.error(err);
    showAlert('Erro ao carregar clientes: ' + err.message, 'danger', 8000);
  }
}

function renderClientes(clientes){
  const tbody = document.querySelector('#clientesTable tbody');
  tbody.innerHTML = '';
  clientes.forEach(c=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${c.cliente_id}</td>
      <td>${formatCPF(c.cli_cpf||'')}</td>
      <td>${c.cli_nome}</td>
      <td>${c.cli_telefone||''}</td>
      <td>${c.cli_email}</td>
      <td><button class="btn btn-sm btn-outline-primary" onclick="showLivrosDoCliente(${c.cliente_id})">Ver</button></td>
      <td>
        <button class="btn btn-sm btn-warning me-1" onclick="editCliente(${c.cliente_id})">Editar</button>
        <button class="btn btn-sm btn-danger" onclick="deleteCliente(${c.cliente_id})">Excluir</button>
      </td>`;
    tbody.appendChild(tr);
  });
}

function populateClienteSelect(clientes){
  const sel = document.getElementById('liv_cliente_id') || document.getElementById('liv_cliente_id');
  if(!sel) return;
  sel.innerHTML = '<option value="">-- selecione um cliente --</option>';
  clientes.forEach(c=>{
    const opt = document.createElement('option');
    opt.value = c.cliente_id;
    opt.text = `${c.cli_nome} — ${formatCPF(c.cli_cpf||'')}`;
    sel.appendChild(opt);
  });
}

document.getElementById('clienteForm')?.addEventListener('submit', async function(e){
  e.preventDefault();
  const cpf = document.getElementById('cli_cpf').value.trim();
  const nome = document.getElementById('cli_nome').value.trim();
  const tel = document.getElementById('cli_telefone').value.trim();
  const email = document.getElementById('cli_email').value.trim();
  if(!nome){ showAlert('Nome obrigatório.','warning'); return; }
  if(email && !validEmail(email)){ showAlert('Email inválido.','warning'); return; }
  const payload = { cli_cpf: normalizeCPF(cpf)||null, cli_nome: nome, cli_telefone: tel||null, cli_email: email };
  const original = document.getElementById('cliente_original_id').value;
  try{
    if(original){
      await apiPut('/clientes/' + original, payload);
    } else {
      await apiPost('/clientes', payload);
    }
    const modal = bootstrap.Modal.getInstance(document.getElementById('clienteModal'));
    modal.hide();
    showAlert('Cliente salvo com sucesso.');
    loadClientes();
  }catch(err){
    showAlert('Erro ao salvar cliente: ' + err.message, 'danger', 8000);
  }
});

async function editCliente(id){
  try{
    const c = await apiGet('/clientes/' + id);
    document.getElementById('cliente_original_id').value = id;
    document.getElementById('cli_cpf').value = c.cli_cpf || '';
    document.getElementById('cli_nome').value = c.cli_nome;
    document.getElementById('cli_telefone').value = c.cli_telefone || '';
    document.getElementById('cli_email').value = c.cli_email;
    new bootstrap.Modal(document.getElementById('clienteModal')).show();
  }catch(err){
    showAlert('Erro ao carregar cliente: ' + err.message, 'danger', 8000);
  }
}

async function deleteCliente(id){
  if(!confirm('Confirma exclusão do cliente e dos livros associados?')) return;
  try{
    await apiDelete('/clientes/' + id);
    showAlert('Cliente excluído.');
    loadClientes();
    if(window.loadLivros) loadLivros();
  }catch(err){
    showAlert('Erro ao excluir cliente: ' + err.message, 'danger', 8000);
  }
}

async function showLivrosDoCliente(id){
  try{
    const livros = await apiGet('/clientes/' + id + '/livros');
    if(!livros.length){ showAlert('Este cliente não possui livros na lista.','info'); return; }
    let html = '<ul>' + livros.map(l=>`<li><strong>${l.liv_titulo}</strong> — ${l.liv_autor} (ID ${l.liv_id})</li>`).join('') + '</ul>';
    const wrapper = document.createElement('div');
    wrapper.className = 'modal fade';
    wrapper.innerHTML = `<div class="modal-dialog"><div class="modal-content">
      <div class="modal-header"><h5 class="modal-title">Livros do Cliente</h5><button class="btn-close" data-bs-dismiss="modal"></button></div>
      <div class="modal-body">${html}</div>
      <div class="modal-footer"><button class="btn btn-secondary" data-bs-dismiss="modal">Fechar</button></div>
    </div></div>`;
    document.body.appendChild(wrapper);
    const instance = new bootstrap.Modal(wrapper);
    instance.show();
    wrapper.addEventListener('hidden.bs.modal', ()=> wrapper.remove());
  }catch(err){
    showAlert('Erro ao buscar livros do cliente: ' + err.message, 'danger', 8000);
  }
}

window.addEventListener('load', ()=>{ if(document.getElementById('clientesTable')) loadClientes(); });
