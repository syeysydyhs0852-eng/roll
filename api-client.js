import { config } from './config.js';
const base = `${config.supabaseUrl}/functions/v1`;
export async function callApi(name, payload={}, token='') {
  if (!config.supabaseUrl || !config.publishableKey) throw new Error('Supabase public config is missing.');
  const response = await fetch(`${base}/${name}`, {
    method:'POST', headers:{'Content-Type':'application/json','apikey':config.publishableKey,
      'Authorization':`Bearer ${token || config.publishableKey}`}, body:JSON.stringify(payload)
  });
  const data = await response.json().catch(()=>({error:'Invalid server response'}));
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
  return data;
}
