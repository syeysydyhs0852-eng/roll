import { config } from './config.js';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
export const supabase = config.supabaseUrl && config.publishableKey
  ? createClient(config.supabaseUrl, config.publishableKey) : null;
export async function signInEmail(email,password){ if(!supabase) throw Error('Configure Supabase first'); return supabase.auth.signInWithPassword({email,password});}
export async function registerEmail(email,password){ if(!supabase) throw Error('Configure Supabase first'); return supabase.auth.signUp({email,password});}
export async function signInGoogle(){ if(!supabase) throw Error('Configure Supabase first'); return supabase.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname.replace(/[^/]*$/,'oauth-callback.html')}});}
export async function signOut(){ return supabase?.auth.signOut(); }
