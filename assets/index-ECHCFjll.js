(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(t,n=new WeakMap){if(typeof t!=`object`||!t)return t;if(n.has(t))return n.get(t);if(t instanceof Date)return new Date(t.getTime());if(t instanceof RegExp)return new RegExp(t.source,t.flags);if(t instanceof Array){let r=[];n.set(t,r);for(let i=0;i<t.length;i++)r[i]=e(t[i],n);return r}if(t instanceof Map){let r=new Map;return n.set(t,r),t.forEach((t,i)=>{r.set(e(i,n),e(t,n))}),r}if(t instanceof Set){let r=new Set;return n.set(t,r),t.forEach(t=>{r.add(e(t,n))}),r}let r=Object.create(Object.getPrototypeOf(t));n.set(t,r);for(let i of Reflect.ownKeys(t)){let a=Object.getOwnPropertyDescriptor(t,i);a&&a.enumerable&&(r[i]=e(t[i],n))}return r}var t=class t{lines;section;sectionName;constructor(e,t,n){this.section=e,this.sectionName=t,this.lines=n}static fromJSON(e){return new t(e.section,e.sectionName,e.lines)}deepClone(){return e(this)}toJSON(){return{section:this.section,sectionName:this.sectionName,lines:this.lines}}},n=class n{activity;course;cuisine;dessert;familyRecipes;imageHero;imageHeroLarge;imageThumbnail;mainIngredient;meal;recipeUrl;sections;servingSuggestion;source;title;videoUrl;constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.title=e,this.source=t,this.course=n,this.meal=r,this.mainIngredient=i,this.cuisine=a,this.familyRecipes=o,this.sections=s,this.imageHero=c,this.imageHeroLarge=l,this.imageThumbnail=u,this.videoUrl=d,this.recipeUrl=f,this.activity=p,this.servingSuggestion=m,this.dessert=h}static createEmpty(){return new n(``,``,[],[],[],``,!1,[],``,``,``,``,``,[],``,``)}static fromJSON(e){let r=e.sections.map(e=>t.fromJSON(e));return new n(e.title,e.source,e.course,e.meal,e.mainIngredient,e.cuisine,e.familyRecipes,r,e.imageHero,e.imageHeroLarge,e.imageThumbnail,e.videoUrl,e.recipeUrl,e.activity,e.servingSuggestion,e.dessert)}deepClone(){return e(this)}toJSON(){return{activity:this.activity,course:this.course,cuisine:this.cuisine,dessert:this.dessert,familyRecipes:this.familyRecipes,imageHero:this.imageHero,imageHeroLarge:this.imageHeroLarge,imageThumbnail:this.imageThumbnail,mainIngredient:this.mainIngredient,meal:this.meal,recipeUrl:this.recipeUrl,sections:this.sections.map(e=>e.toJSON()),servingSuggestion:this.servingSuggestion,source:this.source,title:this.title,videoUrl:this.videoUrl}}},r=class t{activities;courses;cuisines;mainIngredients;meals;sources;constructor(e,t,n,r,i,a){this.activities=a,this.courses=e,this.cuisines=n,this.mainIngredients=i,this.meals=t,this.sources=r}static fromJSON(e){return new t(e.courses,e.meals,e.cuisines,e.sources,e.mainIngredients,e.activities)}deepClone(){return e(this)}toJSON(){return{activities:this.activities,courses:this.courses,cuisines:this.cuisines,mainIngredients:this.mainIngredients,meals:this.meals,sources:this.sources}}},i=class t{lookups;recipes;constructor(e,t){this.recipes=e,this.lookups=t}static fromJSON(e){return new t(e.recipes.map(e=>n.fromJSON(e)),r.fromJSON(e.lookups))}deepClone(){return e(this)}toJSON(){return{lookups:this.lookups.toJSON(),recipes:this.recipes.map(e=>e.toJSON())}}};function a(){return{search:``,course:``,meal:``,cuisine:``,source:``,mainIngredient:``,activity:``,familyOnly:!1}}function o(e,t){let n=t.search.trim().toLowerCase();return e.filter(e=>(!n||e.title.toLowerCase().includes(n)||e.source.toLowerCase().includes(n)||e.sections.some(e=>e.section.toLowerCase()===`ingredients`&&e.lines.some(e=>e.toLowerCase().includes(n))))&&(!t.course||e.course.includes(t.course))&&(!t.meal||e.meal.includes(t.meal))&&(!t.cuisine||e.cuisine===t.cuisine)&&(!t.source||e.source===t.source)&&(!t.mainIngredient||e.mainIngredient.includes(t.mainIngredient))&&(!t.activity||e.activity.includes(t.activity))&&(!t.familyOnly||e.familyRecipes)).sort((e,t)=>e.title.localeCompare(t.title))}var s=document.getElementById(`embedded-cookbook`),c=s?JSON.parse(s.textContent??``):void 0,l=`<article aria-label="Recipe"></article>
`,u=`:host { display:block; color:var(--canyon-dark); }
article { overflow-wrap:anywhere; }
picture, img { display:block; width:100%; border-radius:12px; }
h1 { font: 700 clamp(1.8rem,4vw,2.7rem)/1.15 Georgia,serif; margin: 1rem 0; }
.meta { color:var(--muted); font-size:.95rem; margin:.4rem 0; }
a { color:var(--canyon-red); text-underline-offset:3px; display:inline-block; padding:.55rem 0; margin-right:1rem; }
section { border-top:1px solid var(--border); margin-top:1.5rem; padding-top:.75rem; }
h2 { color:var(--canyon-red); font:700 1.3rem/1.4 Georgia,serif; margin:.5rem 0 1rem; }
p { font-size:1.08rem; line-height:1.65; margin:.65rem 0; }
@media (max-width:750px) { p:not(.meta) { font-size:1rem; } }
.recipe-controls,.section-nav {display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:16px 0}
.recipe-controls button,.section-nav button {font:inherit;color:var(--canyon-dark);background:white;border:1px solid var(--border);border-radius:8px;padding:8px 12px;min-height:44px;cursor:pointer;text-align:left}
.recipe-controls button[aria-pressed=true] {background:var(--canyon-sand)}
.large-text p:not(.meta) {font-size:1.4rem;line-height:1.65}
button:focus-visible,h2:focus-visible {outline:3px solid var(--canyon-red);outline-offset:2px}
h2 {scroll-margin-top:16px}
@media print {
  :host {color:black} .recipe-controls,.section-nav,picture {display:none!important}
  h2 {break-after:avoid} p {break-inside:avoid}
  .large-text p:not(.meta),p:not(.meta) {font-size:11pt;line-height:1.4}
}
`;function d(e){if(c){let t=c.images;return(Object.hasOwn(t,e)?t[e]:t[`default-thumbnail.svg`])??``}return`./images/${encodeURIComponent(e)}`}var f=class extends HTMLElement{article;constructor(){super();let e=this.attachShadow({mode:`open`});e.innerHTML=`<style>${u}</style>${l}`,this.article=e.querySelector(`article`)}set recipe(e){this.article.replaceChildren();let t=(e,t,n,r=``)=>{let i=document.createElement(t);return i.textContent=n,i.className=r,e.append(i),i};if(e.imageHeroLarge||e.imageHero){let t=document.createElement(`picture`),n=document.createElement(`source`);n.media=`(min-width: 751px)`,n.srcset=d(e.imageHeroLarge||e.imageHero);let r=document.createElement(`img`);r.alt=e.title,r.src=d(e.imageHero||e.imageHeroLarge),r.addEventListener(`error`,()=>t.remove(),{once:!0}),t.append(n,r),this.article.append(t)}t(this.article,`h1`,e.title);for(let[n,r]of[[`Source`,e.source],[`Course`,e.course.join(`, `)],[`Meal`,e.meal.join(`, `)],[`Cuisine`,e.cuisine],[`Main ingredient`,e.mainIngredient.join(`, `)],[`Activity`,e.activity.join(`, `)],[`Family recipe`,e.familyRecipes?`Yes`:`No`]])r&&t(this.article,`p`,`${n}: ${r}`,`meta`);for(let[t,n]of[[`Video recipe`,e.videoUrl],[`Original recipe`,e.recipeUrl]])if(n.trim())try{let e=new URL(n,document.baseURI);if(![`https:`,`http:`].includes(e.protocol))continue;let r=document.createElement(`a`);r.href=e.href,r.target=`_blank`,r.rel=`noopener noreferrer`,r.textContent=t,this.article.append(r)}catch{}let n=document.createElement(`div`);n.className=`recipe-controls`;let r=(e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=e,n.addEventListener(`click`,t),n},i=r(`Larger text`,()=>{let e=this.article.classList.toggle(`large-text`);i.textContent=e?`Normal text`:`Larger text`,i.setAttribute(`aria-pressed`,String(e))});i.setAttribute(`aria-pressed`,`false`),this.article.classList.remove(`large-text`),n.append(i,r(`Print recipe`,()=>window.print()));let a=document.createElement(`nav`);a.className=`section-nav`,a.setAttribute(`aria-label`,`Recipe sections`),this.article.append(n,a);for(let n of e.sections){let e=document.createElement(`section`),i=t(e,`h2`,n.section===n.sectionName?n.section:`${n.section}: ${n.sectionName}`);i.tabIndex=-1,a.append(r(i.textContent||n.section,()=>{i.focus({preventScroll:!0}),i.scrollIntoView({block:`start`})}));for(let r of n.lines)t(e,`p`,r);this.article.append(e)}a.childElementCount||a.remove();for(let[n,r]of[[`Serving suggestion`,e.servingSuggestion],[`Dessert`,e.dessert]]){if(!r)continue;let e=document.createElement(`section`);t(e,`h2`,n),t(e,`p`,r),this.article.append(e)}}};customElements.define(`recipe-view`,f);var p=`.recipe-navigation-shell { min-width:0; }
.recipe-navigation-shell > .recipe-navigation-arrow { display:none; }
.recipe-navigation-shell.navigation-active {
  display:grid;
  grid-template-columns:44px minmax(0,1fr) 44px;
  gap:8px;
  align-items:start;
}
.recipe-navigation-shell.navigation-active > .recipe-navigation-arrow {
  display:flex;
  align-items:center;
  justify-content:center;
  position:sticky;
  top:calc(50vh - 22px);
  align-self:start;
  z-index:2;
  width:44px;
  height:44px;
  padding:0;
  border:1px solid var(--canyon-red);
  border-radius:50%;
  background:var(--canyon-red);
  color:white;
  cursor:pointer;
  box-shadow:0 2px 5px #0002;
}
.recipe-navigation-arrow > svg {
  display:block;
  width:20px;
  height:20px;
  flex:none;
  pointer-events:none;
}
.recipe-navigation-shell > .recipe-navigation-arrow:disabled {
  opacity:.35;
  cursor:default;
}
.recipe-navigation-shell > .recipe-navigation-arrow:focus-visible {
  outline:3px solid var(--canyon-orange);
  outline-offset:2px;
}
@media screen and (max-width:750px) {
  #reading .recipe-navigation-shell.navigation-active {
    margin-inline:-20px;
    grid-template-columns:32px minmax(0,1fr) 32px;
    gap:4px;
  }
  #reading .recipe-navigation-shell.navigation-active > .recipe-navigation-arrow { width:32px; }
}
@media print {
  .recipe-navigation-shell.navigation-active {display:block;margin:0;}
  .recipe-navigation-shell > .recipe-navigation-arrow {display:none!important;}
}
`;function m(e,t){let n=document.createElement(`div`);n.className=`recipe-navigation-shell`;let r=document.createElement(`style`);r.textContent=p;let i=(t,r)=>{let i=document.createElement(`button`);i.type=`button`,i.className=`recipe-navigation-arrow`,i.setAttribute(`aria-label`,r),i.title=r;let o=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);o.setAttribute(`viewBox`,`0 0 24 24`),o.setAttribute(`aria-hidden`,`true`),o.setAttribute(`focusable`,`false`);let s=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return s.setAttribute(`d`,t===-1?`M16 5 L8 12 L16 19`:`M8 5 L16 12 L8 19`),s.setAttribute(`fill`,`none`),s.setAttribute(`stroke`,`currentColor`),s.setAttribute(`stroke-width`,`2.5`),s.setAttribute(`stroke-linecap`,`round`),s.setAttribute(`stroke-linejoin`,`round`),o.append(s),i.append(o),i.addEventListener(`click`,()=>{if(i.disabled||!n.classList.contains(`navigation-active`))return;let r=a(),o=r.findIndex(e=>e.getAttribute(`aria-pressed`)===`true`),s=o>=0?r[o+t]:void 0;s&&!s.disabled&&(s.click(),requestAnimationFrame(()=>{e.isConnected&&s.getAttribute(`aria-pressed`)===`true`&&(e.scrollTop=0,e.scrollIntoView({block:`start`,inline:`nearest`,behavior:`instant`}))}))}),i},a=()=>Array.from(t.querySelectorAll(`button[aria-pressed]`)),o=i(-1,`Previous recipe`),s=i(1,`Next recipe`);return e.before(n),n.append(r,o,e,s),{update(e){let t=a(),r=t.findIndex(e=>e.getAttribute(`aria-pressed`)===`true`);n.classList.toggle(`navigation-active`,e&&r>=0&&t.length>1),o.disabled=!e||r<=0,s.disabled=!e||r<0||r>=t.length-1}}}var h=document.getElementById(`embedded-data`),g=document.querySelector(`#app`),_=document.querySelector(`#results`),v=document.querySelector(`#status`),y=document.querySelector(`#detail`),b=document.querySelector(`#search`),x=document.querySelector(`#family`),S=document.querySelector(`#clear`),C=document.querySelector(`#filter-summary`),w=document.querySelector(`#back`),T=m(y,_),E=a(),D,O,k,A=0,j=[],M=matchMedia(`(min-width: 751px)`),N=()=>!M.matches,P=C.closest(`details`),F=P.open;M.matches&&(P.open=!0),M.addEventListener(`change`,e=>{e.matches?(F=P.open,P.open=!0):P.open=F});function I(e,t){D=e,k=t,N()&&g.classList.contains(`reading`)||(A=window.scrollY);for(let e of _.querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e===t));let n=new f;n.recipe=e,y.replaceChildren(n),g.classList.add(`reading`),T.update(!0),N()?(window.scrollTo(0,0),w.focus({preventScroll:!0})):y.scrollIntoView({block:`start`})}function L(){let e=Object.entries(E).filter(([e,t])=>e!==`search`&&!!t).length;C.textContent=e?`Filter recipes (${e} active)`:`Filter recipes`,S.hidden=!e&&!E.search.trim();let t=o(O.recipes,E);_.replaceChildren(),v.textContent=`${t.length} of ${O.recipes.length} recipes`,D&&!t.includes(D)&&(D=void 0,k=void 0,y.textContent=`Select a recipe to begin.`,g.classList.remove(`reading`));for(let e of t){let t=document.createElement(`button`);t.type=`button`,t.className=`recipe-row`,t.setAttribute(`aria-pressed`,String(e===D));let n=document.createElement(`img`);n.alt=``,n.loading=`lazy`,n.src=d(e.imageThumbnail||`default-thumbnail.svg`),n.addEventListener(`error`,()=>{n.src=d(`default-thumbnail.svg`)},{once:!0});let r=document.createElement(`span`);r.textContent=e.title,t.append(n,r),e===D&&(k=t),t.addEventListener(`click`,()=>I(e,t)),_.append(t)}t.length||(_.textContent=`No matching recipes. Try another search or clear filters.`),T.update(!!D)}async function R(){try{if(c)O=i.fromJSON(c.cookbook);else if(h){let e=h.textContent??``,t=JSON.parse(e);O=i.fromJSON(await t)}else{let e=await fetch(`./data.json`,{cache:`no-cache`});if(!e.ok)throw Error(`HTTP ${e.status}`);O=i.fromJSON(await e.json())}let e=[[`course`,`Course`,O.lookups.courses],[`meal`,`Meal`,O.lookups.meals],[`cuisine`,`Cuisine`,O.lookups.cuisines],[`source`,`Source`,O.lookups.sources],[`mainIngredient`,`Main ingredient`,O.lookups.mainIngredients],[`activity`,`Activity`,O.lookups.activities]];for(let[t,n,r]of e){let e=document.createElement(`label`);e.textContent=n;let i=document.createElement(`select`);i.add(new Option(`All`,``));for(let e of r)i.add(new Option(e,e));e.append(i),document.querySelector(`#filters`).append(e),j.push(i),i.addEventListener(`change`,()=>{E[t]=i.value,L()})}b.addEventListener(`input`,()=>{E.search=b.value,L()}),x.addEventListener(`change`,()=>{E.familyOnly=x.checked,L()}),S.addEventListener(`click`,()=>{E=a(),b.value=``,x.checked=!1;for(let e of j)e.value=``;L()}),w.addEventListener(`click`,()=>{g.classList.remove(`reading`),k?.focus({preventScroll:!0}),window.scrollTo(0,A)}),L()}catch(e){v.textContent=`Unable to load cookbook: ${e instanceof Error?e.message:String(e)}`}}R();