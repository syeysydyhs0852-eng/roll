import { supabase } from './auth.js';
export async function getSession(){ if(!supabase) return null; const {data}=await supabase.auth.getSession(); return data.session;}
