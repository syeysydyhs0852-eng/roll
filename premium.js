import { config } from './config.js';
export function openPremiumCheckout(plan='monthly'){ const u=new URL(config.selarLink); u.searchParams.set('return_url',location.origin+location.pathname+'?paid=1&type=premium&plan='+encodeURIComponent(plan)); location.href=u.toString();}
