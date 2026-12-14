'use strict';
(function(root){
const RAW='https://raw.githubusercontent.com/gokul672/guess-who/main/';
const records=new Map();
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeURL=x=>{try{const u=new URL(x);return u.protocol==='https:'&&['commons.wikimedia.org','creativecommons.org'].includes(u.hostname)?u.href:''}catch{return ''}};
async function load(base){const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),7000);try{const r=await fetch(base+'photos/manifest.json',{signal:controller.signal,cache:'no-cache'});if(!r.ok)return;const data=await r.json();for(const [id,p] of Object.entries(data)){if(!/^\d+-\d+$/.test(id)||p.file!=='photos/'+id+'.webp'||typeof p.name!=='string'||!safeURL(p.source))continue;if(!records.has(id)||base==='')records.set(id,{...p,url:base+p.file});}}catch{}finally{clearTimeout(timeout)}}
const ready=Promise.allSettled([load(''),load(RAW)]);
function entry(p){const r=records.get(p?.id);return r?.name===p?.name?r:null;}
function markup(p,size='medium'){if(!p)return '';const r=entry(p),initials=p.name.split(/\s+/).slice(0,2).map(s=>Array.from(s)[0]).join('').toUpperCase();return `<span class="portrait-frame ${esc(size)} ${r?'has-photo':''}"><span aria-hidden="true">${esc(initials)}</span>${r?`<img loading="lazy" decoding="async" src="${esc(r.url)}" alt="Portrait of ${esc(p.name)}">`:''}</span>`;}
function credit(p){const r=entry(p);if(!r)return '';return `<span class="photo-credit"><a href="${esc(safeURL(r.source))}" target="_blank" rel="noopener noreferrer">${esc(r.author||'Wikimedia Commons')} · ${esc(r.license||'Source')}</a></span>`;}
document.addEventListener('error',e=>{const img=e.target;if(img?.matches?.('.portrait-frame img')){const frame=img.closest('.portrait-frame');frame.classList.remove('has-photo');img.remove();}},true);
root.Portraits={ready,markup,credit};
})(globalThis);
