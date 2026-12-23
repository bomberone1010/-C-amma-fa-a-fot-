const DB=new Promise((ok,no)=>{const r=indexedDB.open('quandera',1);r.onupgradeneeded=()=>r.result.createObjectStore('foto',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=no});
async function db(mode,fn){const t=(await DB).transaction('foto',mode),r=fn(t.objectStore('foto'));return new Promise((ok,no)=>{t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=no})}
const all=()=>db('readonly',s=>s.getAll()),put=p=>db('readwrite',s=>s.put(p)),del=id=>db('readwrite',s=>s.delete(id));
const $=s=>document.querySelector(s),app=$('#app'),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),fmt=d=>d.split('-').reverse().join('/');
