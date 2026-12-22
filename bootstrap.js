import { assertPublicConfig } from './config.js';
import { setActiveNav } from './navigation.js';
assertPublicConfig(); setActiveNav();
document.querySelectorAll('[data-selar]').forEach(el=>el.addEventListener('click',()=>location.href=window.ROLLY_CONFIG?.SELAR_LINK||'https://selar.com/9wc7075020'));
document.querySelectorAll('[data-action="back"]').forEach(el=>el.addEventListener('click',()=>history.back()));
