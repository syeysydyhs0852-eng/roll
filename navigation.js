export function navigate(file){ location.href=file+'.html'; }
export function setActiveNav(){ const current=location.pathname.split('/').pop().replace('.html','')||'index'; document.querySelectorAll('[data-page]').forEach(a=>a.classList.toggle('active',a.dataset.page===current));}
