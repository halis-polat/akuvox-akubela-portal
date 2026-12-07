
(()=>{'use strict';
// Shared modal keyboard controller. Existing open/close and product handlers retained.
const selector='.k60-screen-shade';
const shades=[...document.querySelectorAll(selector)];
let active=null, opener=null, lastOutside=null, lastInside=null, locked=[];
const visible=e=>!!e&&e.isConnected&&e.getClientRects().length>0&&getComputedStyle(e).visibility==='visible'&&!e.closest('[hidden]');
const current=()=>shades.find(visible)||null;
const focusable=s=>[...s.querySelectorAll('a[href],area[href],button,input,select,textarea,iframe,summary,[contenteditable]:not([contenteditable="false"]),[tabindex]')].filter(e=>e.tabIndex>=0&&!e.matches(':disabled')&&!e.closest('[inert]')&&visible(e)).map((e,i)=>({e,i})).sort((a,b)=>(a.e.tabIndex||Infinity)-(b.e.tabIndex||Infinity)||a.i-b.i).map(x=>x.e);
const focus=e=>{if(e&&visible(e))e.focus({preventScroll:true});};
function unlock(){for(const e of locked)e.inert=false;locked=[];}
function lock(s){for(let n=s;n&&n!==document.body;n=n.parentElement){for(const e of n.parentElement.children){if(e===n||e.inert||/^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(e.tagName))continue;e.inert=true;locked.push(e);}}}
function sync(){const next=current();if(next===active)return;const previous=active,restore=opener;unlock();active=next;lastInside=null;if(next){opener=lastOutside;lock(next);if(!next.contains(document.activeElement))focus(focusable(next)[0]);lastInside=next.contains(document.activeElement)?document.activeElement:null;}else{opener=null;if(previous&&!previous.contains(document.activeElement)&&document.activeElement!==document.body&&visible(document.activeElement))return;focus(restore);}}
document.addEventListener('focusin',e=>{const s=current();if(!s){if(!active)lastOutside=e.target;return;}if(s.contains(e.target)){lastInside=e.target;return;}focus(visible(lastInside)&&s.contains(lastInside)?lastInside:focusable(s)[0]);},true);
document.addEventListener('pointerdown',e=>{if(!current()){const c=e.target.closest('#view-catalog .k60-card');if(c)lastOutside=e.target.closest('button,a[href]')||c.querySelector('.k60-open,button')||c;}},true);
document.addEventListener('keydown',e=>{if(e.key!=='Tab')return;sync();if(!active)return;const a=focusable(active),i=a.indexOf(document.activeElement);e.stopImmediatePropagation();if(!a.length){e.preventDefault();return;}if(i<0||(!e.shiftKey&&i===a.length-1)||(e.shiftKey&&i===0)){e.preventDefault();focus(e.shiftKey?a.at(-1):a[0]);}},true);
const observer=new MutationObserver(sync);for(const s of shades)observer.observe(s,{attributes:true,attributeFilter:['hidden','style','class']});
sync();
})();
