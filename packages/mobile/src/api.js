// utilitário API para mobile (modo demo)
const API_URL = process.env.API_URL || 'http://10.0.2.2:4000'; // emulador Android usa 10.0.2.2; para dispositivo real, ajustar
const DEMO_PIN = '1234';

export async function apiFetch(path){
  const res = await fetch(API_URL + path, { headers: { 'x-demo-pin': DEMO_PIN } });
  if (!res.ok) throw new Error('API ' + res.status);
  return res.json();
}

export async function apiPost(path, body){
  const res = await fetch(API_URL + path, { method:'POST', headers: { 'Content-Type':'application/json', 'x-demo-pin': DEMO_PIN }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error('API ' + res.status);
  return res.json();
}
