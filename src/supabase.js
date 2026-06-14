const SUPABASE_URL = 'https://twidsSkavgpzmeqlieri.supabase.co'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR3aWRzc2thdmdwem1lcWxpZXJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE0NjgzMTAsImV4cCI6MjA5NzA0NDMxMH0.q2LF9ggRZ34dwTJDaYfXyPWuemLa3u4137nwrL0jBE0'

const cabeceras = {
  'Content-Type': 'application/json',
  'apikey': SUPABASE_KEY,
  'Authorization': 'Bearer ' + SUPABASE_KEY,
}

export function getContactos() {
  return fetch(SUPABASE_URL + '/rest/v1/contactos?order=id', {
    headers: cabeceras,
  }).then(function(res) { return res.json() })
}

export function getMensajes(contactoId) {
  return fetch(SUPABASE_URL + '/rest/v1/mensajes?contacto_id=eq.' + contactoId + '&order=id', {
    headers: cabeceras,
  }).then(function(res) { return res.json() })
}

export function postMensaje(contactoId, texto, enviado) {
  return fetch(SUPABASE_URL + '/rest/v1/mensajes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_KEY,
      'Authorization': 'Bearer ' + SUPABASE_KEY,
      'Prefer': 'return=representation',
    },
    body: `{"contacto_id":${contactoId},"texto":"${texto}","enviado":${enviado},"hora":""}`,
  }).then(function(res) { return res.json() })
}
