'use strict';
const toggle=document.getElementById('navToggle');
const links=document.getElementById('navLinks');
if(toggle&&links){
 const setOpen=(open)=>{links.classList.toggle('is-open',open);toggle.setAttribute('aria-expanded',String(open));};
 toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
 links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setOpen(false);toggle.focus();}});
}
const year=document.getElementById('year');if(year)year.textContent=String(new Date().getFullYear());
