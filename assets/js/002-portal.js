
(()=>{'use strict';
const ROLE=document.documentElement.dataset.role;
const VERSION='V2.4.120';
const STKEY='akv2459-new-projects';
const NAV=['home','catalog','projects','settings'];
const $=(s)=>document.querySelector(s);
let projects=[], storedRaw=null, readSafe=true;
function loadProjects(){try{storedRaw=localStorage.getItem(STKEY);const v=JSON.parse(storedRaw??'[]');if(!Array.isArray(v)||!v.every(p=>p&&typeof p.title==='string'&&typeof p.id==='string'))throw Error('invalid project records');projects=v;readSafe=true;}catch(e){readSafe=false;}}
loadProjects();
function save(next){try{if(!readSafe)throw Error('unreadable');if(localStorage.getItem(STKEY)!==storedRaw)throw Error('concurrent change');const raw=JSON.stringify(next);localStorage.setItem(STKEY,raw);storedRaw=raw;projects=next;renderProjects();return true;}catch(e){text($('#projectMsg'),'Kayıt yapılamadı. Mevcut veriler korunuyor; sayfayı yenileyip yedek alın.');return false;}}
function text(e,str){if(e)e.textContent=str}
function renderProjects(){const host=$('#projectItems');if(!host)return;host.replaceChildren();if(!projects.length){const d=document.createElement('div');d.className='empty';const b=document.createElement('strong');b.textContent='Yeni proje kaydı bulunmuyor';const p=document.createElement('p');p.textContent='Mevcut proje anahtarı boşsa yeni proje oluşturabilirsiniz.';d.append(b,p);host.append(d)}else projects.forEach(p=>{const el=document.createElement('div');el.className='item';const left=document.createElement('div');const title=document.createElement('b');title.textContent=p.title;const sub=document.createElement('small');sub.textContent=(p.note||'Not yok')+' · '+(p.date||'');left.append(title,sub);const del=document.createElement('button');del.type='button';del.textContent='Sil';del.setAttribute('aria-label',p.title+' projesini sil');del.addEventListener('click',()=>{if(confirm('Bu proje silinsin mi? Önce yedek almanız önerilir.'))save(projects.filter(x=>x.id!==p.id))});el.append(left,del);host.append(el)});text($('#projectCount'),String(projects.length));text($('#projectCountHome'),String(projects.length))}
function view(n){if(!NAV.includes(n))n='home';for(const el of document.querySelectorAll('.section')){el.classList.toggle('active',el.id==='view-'+n)}for(const el of document.querySelectorAll('.nav button'))el.setAttribute('aria-current',el.dataset.view===n?'page':'false');text($('#breadcrumb'),({home:'Ana Sayfa',catalog:'Ürün Kataloğu',projects:'Projeler',settings:'Ayarlar'})[n]);try{history.replaceState(null,'','#'+n)}catch(e){}}
for(const n of document.querySelectorAll('.nav button'))n.addEventListener('click',()=>view(n.dataset.view));
$('#createProject').addEventListener('submit',(ev)=>{ev.preventDefault();const title=$('#projectTitle').value.trim();if(!title)return;const note=$('#projectNote').value.trim();const next=[{id:crypto?.randomUUID?crypto.randomUUID():String(Date.now()),title:title.slice(0,120),note:note.slice(0,300),date:new Date().toLocaleDateString('tr-TR')},...projects];if(save(next)){$('#projectTitle').value='';$('#projectNote').value='';text($('#projectMsg'),'Yeni proje kaydı oluşturuldu.');}});
$('#clearNewProjects').addEventListener('click',()=>{if(!confirm('Bu sürümde oluşturduğunuz tüm yeni proje kayıtları silinsin mi?'))return;if(save([]))text($('#projectMsg'),'Yeni proje kayıtları temizlendi.')});
$('#resetStorage').addEventListener('click',()=>{try{const raw=localStorage.getItem(STKEY);const blob=new Blob([raw??'[]'],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='Akuvox_Projeler_Yedek_'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);text($('#resetMsg'),'Proje yedek dosyası hazırlandı. Tarayıcı verileri silinmedi.');}catch(e){text($('#resetMsg'),'Yedek hazırlanamadı. Veriler silinmedi.');}});
text($('#roleLabel'),ROLE==='admin'?'Yönetici':'Kullanıcı');text($('#storageSummary'),'Otomatik veri temizleme kapalı. Eski tarayıcı anahtarları, önbellek ve IndexedDB korunur.');
if(!readSafe)text($('#projectMsg'),'Mevcut proje kaydı okunamadı; üzerine yazma engellendi. Ayarlar üzerinden ham proje yedeği alın.');
renderProjects();view((location.hash||'').replace('#','')||'home');
window.AKUVOX_PORTAL_VERSION=VERSION;
window.AKUVOX_CLEAN_STATE_2460=Object.freeze({version:VERSION,productCount:2,newModels:['PHX1-KNX-EU','PHX1-ST'],oldProductRecordsIncluded:false,evidenceArchiveIncluded:false,legacyScriptsIncluded:false});
})();
