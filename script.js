const root=document.documentElement, lang=document.querySelector('#lang'), theme=document.querySelector('#theme');
const entries=[...document.querySelectorAll('[data-en]')].map(el=>({el,id:el.textContent,en:el.dataset.en}));
function get(k,d){try{return localStorage.getItem(k)||d}catch{return d}}
function save(k,v){try{localStorage.setItem(k,v)}catch{}}
function setLang(v){root.lang=v;entries.forEach(({el,id,en})=>el.textContent=v==='en'?en:id);lang.textContent=v==='en'?'ID':'EN';lang.setAttribute('aria-label',v==='en'?'Switch to Indonesian':'Ganti ke bahasa Inggris');save('gilang-language',v)}
function setTheme(v){root.dataset.theme=v;theme.textContent=v==='light'?'☾':'☀';theme.setAttribute('aria-label',v==='light'?'Dark mode':'Light mode');save('gilang-theme',v)}
lang.addEventListener('click',()=>setLang(root.lang==='en'?'id':'en'));theme.addEventListener('click',()=>setTheme(root.dataset.theme==='light'?'dark':'light'));setLang(get('gilang-language','id')==='en'?'en':'id');setTheme(get('gilang-theme','dark')==='light'?'light':'dark');
const viewer=document.querySelector('#viewer'),full=document.querySelector('#full');document.querySelectorAll('[data-image]').forEach(a=>a.addEventListener('click',e=>{if(typeof viewer.showModal!=='function')return;e.preventDefault();full.src=a.href;full.alt=a.querySelector('img').alt;viewer.showModal()}));document.querySelector('#close').addEventListener('click',()=>viewer.close());viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
