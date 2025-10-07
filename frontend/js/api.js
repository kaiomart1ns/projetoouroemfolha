const API = 'http://localhost:3000';

async function apiGet(path){
  const res = await fetch(API + path);
  if(!res.ok) throw new Error('Erro na API: ' + res.status);
  return await res.json();
}
async function apiPost(path, body){
  const res = await fetch(API + path, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)});
  if(!res.ok) throw new Error(await res.text());
  return await res.json();
}
async function apiPut(path, body){
  const res = await fetch(API + path, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)});
  if(!res.ok) throw new Error(await res.text());
  return await res.json();
}
async function apiDelete(path){
  const res = await fetch(API + path, { method:'DELETE' });
  if(!res.ok) throw new Error(await res.text());
  return await res.text();
}
