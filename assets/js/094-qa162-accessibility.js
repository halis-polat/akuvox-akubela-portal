
(()=>{'use strict';
// Preserve every product renderer and existing action; make native action buttons the only card focus target.
const cards=[...document.querySelectorAll('#view-catalog .k60-card')];
for(const c of cards){
 const b=c.querySelector('.k60-open')||c.querySelector('button');if(!b)continue;
 const model=c.querySelector('.k60-model')?.textContent.trim()||'';
 c.removeAttribute('role');c.removeAttribute('tabindex');c.removeAttribute('aria-label');
 b.tabIndex=0;b.setAttribute('aria-label',`${model} ürün detayını aç`);
 b.setAttribute('aria-haspopup','dialog');
}
// Roving tabindex and explicit tab-panel relationships. Automatic activation reuses existing click handlers.
const groups=new WeakMap();
for(const [i,s] of [...document.querySelectorAll('.k60-screen-shade')].entries()){
 const list=s.querySelector('[role=tablist]'),tabs=[...s.querySelectorAll('[role=tab]')],panels=[...s.querySelectorAll('.k60-panel')];
 if(!list||tabs.length!==panels.length||!tabs.length)continue;
 list.setAttribute('aria-orientation','horizontal');
 const prefix='qa162-'+(i+1);
 for(const [j,t] of tabs.entries()){
  const p=panels[j];t.id=prefix+'-tab-'+(j+1);p.id=prefix+'-panel-'+(j+1);
  t.setAttribute('aria-controls',p.id);p.setAttribute('aria-labelledby',t.id);p.setAttribute('role','tabpanel');p.tabIndex=0;
 }
 const input=s.querySelector('input[type=search]');
 function sync(){
  for(const t of tabs)t.tabIndex=t.getAttribute('aria-selected')==='true'?0:-1;
  // Search intentionally displays cross-category results; expose them as labelled regions, not simultaneously selected tabpanels.
  const searching=!!input?.value.trim();
  for(const p of panels)p.setAttribute('role',searching?'region':'tabpanel');
 }
 groups.set(list,{tabs,sync});
 const obs=new MutationObserver(sync);for(const t of tabs)obs.observe(t,{attributes:true,attributeFilter:['aria-selected']});
 s.addEventListener('click',sync);input?.addEventListener('input',sync);sync();
}
document.addEventListener('keydown',e=>{
 const t=e.target.closest?.('[role=tab]'),g=t&&groups.get(t.closest('[role=tablist]'));
 if(!g||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 const a=g.tabs,i=a.indexOf(t);let j;
 if(e.key==='ArrowRight')j=(i+1)%a.length;else if(e.key==='ArrowLeft')j=(i+a.length-1)%a.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=a.length-1;else return;
 e.preventDefault();e.stopImmediatePropagation();a[j].click();g.sync();a[j].focus();
},true);
})();

