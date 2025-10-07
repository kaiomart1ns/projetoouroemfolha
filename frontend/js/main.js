function showAlert(message, type='success', timeout=5000){
  const alerts = document.getElementById('alerts');
  if(!alerts) return;
  const id = 'a' + Date.now();
  const div = document.createElement('div');
  div.id = id;
  div.className = `alert alert-${type} alert-dismissible fade show`;
  div.role = 'alert';
  div.innerHTML = message + '<button type="button" class="btn-close" data-bs-dismiss="alert"></button>';
  alerts.appendChild(div);
  if(timeout) setTimeout(() => { const el = document.getElementById(id); if(el) el.remove(); }, timeout);
}

function formatCPF(cp){
  const s = (cp||'').toString().replace(/\D/g,'');
  if(s.length!==11) return cp;
  return s.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/,'$1.$2.$3-$4');
}
function normalizeCPF(cp){ return (cp||'').toString().replace(/\D/g,''); }
function validCPF(cp){ return normalizeCPF(cp).length===11; }
function validEmail(e){ return /.+@.+\..+/.test(e); }
