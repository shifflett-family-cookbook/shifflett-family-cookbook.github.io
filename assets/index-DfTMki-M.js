(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(t,n=new WeakMap){if(typeof t!=`object`||!t)return t;if(n.has(t))return n.get(t);if(t instanceof Date)return new Date(t.getTime());if(t instanceof RegExp)return new RegExp(t.source,t.flags);if(t instanceof Array){let r=[];n.set(t,r);for(let i=0;i<t.length;i++)r[i]=e(t[i],n);return r}if(t instanceof Map){let r=new Map;return n.set(t,r),t.forEach((t,i)=>{r.set(e(i,n),e(t,n))}),r}if(t instanceof Set){let r=new Set;return n.set(t,r),t.forEach(t=>{r.add(e(t,n))}),r}let r=Object.create(Object.getPrototypeOf(t));n.set(t,r);for(let i of Reflect.ownKeys(t)){let a=Object.getOwnPropertyDescriptor(t,i);a&&a.enumerable&&(r[i]=e(t[i],n))}return r}var t=class t{lines;section;sectionName;constructor(e,t,n){this.section=e,this.sectionName=t,this.lines=n}static fromJSON(e){return new t(e.section,e.sectionName,e.lines)}deepClone(){return e(this)}toJSON(){return{section:this.section,sectionName:this.sectionName,lines:this.lines}}},n=class n{activity;course;cuisine;dessert;familyRecipes;imageHero;imageHeroLarge;imageThumbnail;mainIngredient;meal;recipeUrl;sections;servingSuggestion;source;title;videoUrl;constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.title=e,this.source=t,this.course=n,this.meal=r,this.mainIngredient=i,this.cuisine=a,this.familyRecipes=o,this.sections=s,this.imageHero=c,this.imageHeroLarge=l,this.imageThumbnail=u,this.videoUrl=d,this.recipeUrl=f,this.activity=p,this.servingSuggestion=m,this.dessert=h}static createEmpty(){return new n(``,``,[],[],[],``,!1,[],``,``,``,``,``,[],``,``)}static fromJSON(e){let r=e.sections.map(e=>t.fromJSON(e));return new n(e.title,e.source,e.course,e.meal,e.mainIngredient,e.cuisine,e.familyRecipes,r,e.imageHero,e.imageHeroLarge,e.imageThumbnail,e.videoUrl,e.recipeUrl,e.activity,e.servingSuggestion,e.dessert)}deepClone(){return e(this)}toJSON(){return{activity:this.activity,course:this.course,cuisine:this.cuisine,dessert:this.dessert,familyRecipes:this.familyRecipes,imageHero:this.imageHero,imageHeroLarge:this.imageHeroLarge,imageThumbnail:this.imageThumbnail,mainIngredient:this.mainIngredient,meal:this.meal,recipeUrl:this.recipeUrl,sections:this.sections.map(e=>e.toJSON()),servingSuggestion:this.servingSuggestion,source:this.source,title:this.title,videoUrl:this.videoUrl}}},r=class t{activities;courses;cuisines;mainIngredients;meals;sources;constructor(e,t,n,r,i,a){this.activities=a,this.courses=e,this.cuisines=n,this.mainIngredients=i,this.meals=t,this.sources=r}static fromJSON(e){return new t(e.courses,e.meals,e.cuisines,e.sources,e.mainIngredients,e.activities)}deepClone(){return e(this)}toJSON(){return{activities:this.activities,courses:this.courses,cuisines:this.cuisines,mainIngredients:this.mainIngredients,meals:this.meals,sources:this.sources}}},i=class t{lookups;recipes;constructor(e,t){this.recipes=e,this.lookups=t}static fromJSON(e){return new t(e.recipes.map(e=>n.fromJSON(e)),r.fromJSON(e.lookups))}deepClone(){return e(this)}toJSON(){return{lookups:this.lookups.toJSON(),recipes:this.recipes.map(e=>e.toJSON())}}};function a(){return{search:``,course:``,meal:``,cuisine:``,source:``,mainIngredient:``,activity:``,familyOnly:!1}}function o(e,t){let n=t.search.trim().toLowerCase();return e.filter(e=>(!n||e.title.toLowerCase().includes(n)||e.source.toLowerCase().includes(n)||e.sections.some(e=>e.section.toLowerCase()===`ingredients`&&e.lines.some(e=>e.toLowerCase().includes(n))))&&(!t.course||e.course.includes(t.course))&&(!t.meal||e.meal.includes(t.meal))&&(!t.cuisine||e.cuisine===t.cuisine)&&(!t.source||e.source===t.source)&&(!t.mainIngredient||e.mainIngredient.includes(t.mainIngredient))&&(!t.activity||e.activity.includes(t.activity))&&(!t.familyOnly||e.familyRecipes)).sort((e,t)=>e.title.localeCompare(t.title))}var s=document.getElementById(`embedded-cookbook`),c=s?JSON.parse(s.textContent??``):void 0,l=`:host {
  display: block;
  color: var(--canyon-dark);
}
article {
  overflow-wrap: anywhere;
}

picture,
img {
  display: block;
  width: 100%;
  border-radius: 12px;
}
h1 {
  font:
    700 clamp(1.8rem, 4vw, 2.7rem)/1.15 Georgia,
    serif;
  margin: 1rem 0;
}
.meta {
  color: var(--muted);
  font-size: 0.95rem;
  margin: 0.4rem 0;
}
a {
  color: var(--canyon-red);
  text-underline-offset: 3px;
  display: inline-block;
  padding: 0.55rem 0;
  margin-right: 1rem;
}
section {
  border-top: 1px solid var(--border);
  margin-top: 1.5rem;
  padding-top: 0.75rem;
}
h2 {
  color: var(--canyon-red);
  font:
    700 1.3rem/1.4 Georgia,
    serif;
  margin: 0.5rem 0 1rem;
}
p {
  font-size: 1.08rem;
  line-height: 1.65;
  margin: 0.65rem 0;
}
@media (max-width: 750px) {
  p:not(.meta) {
    font-size: 1rem;
  }
}
.recipe-controls,
.section-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 16px 0;
}
.recipe-controls button,
.section-nav button {
  font: inherit;
  color: var(--canyon-dark);
  background: white;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 8px 12px;
  min-height: 44px;
  cursor: pointer;
  text-align: left;
}
.recipe-controls button[aria-pressed='true'] {
  background: var(--canyon-sand);
}
.recipe-controls span {
  font-size: 0.9rem;
  color: var(--muted);
}
.ingredient {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 9px 2px;
  min-height: 44px;
  font-size: 1.08rem;
  line-height: 1.65;
  cursor: pointer;
}
.ingredient input {
  width: 22px;
  height: 22px;
  flex: none;
  margin: 3px 0;
  accent-color: var(--canyon-red);
}
.ingredient input:checked + span {
  text-decoration: line-through;
  color: var(--muted);
}
.large-text p:not(.meta),
.large-text .ingredient {
  font-size: 1.4rem;
  line-height: 1.65;
}
button:focus-visible,
input:focus-visible,
h2:focus-visible {
  outline: 3px solid var(--canyon-red);
  outline-offset: 2px;
}
h2 {
  scroll-margin-top: 16px;
}
@media (max-width: 750px) {
  .ingredient {
    font-size: 1rem;
  }
}
@media print {
  :host {
    color: black;
  }
  .recipe-controls,
  .section-nav,
  picture {
    display: none !important;
  }
  .ingredient input {
    display: none;
  }
  .ingredient input:checked + span {
    text-decoration: none;
    color: black;
  }
  .ingredient {
    min-height: 0;
    padding: 0;
    display: block;
  }
  .ingredient span::before {
    content: '☐  ';
  }
  .ingredient input:checked + span::before {
    content: '☑  ';
  }
  h2 {
    break-after: avoid;
  }
  p,
  .ingredient {
    break-inside: avoid;
  }
  .large-text p:not(.meta),
  .large-text .ingredient,
  p:not(.meta),
  .ingredient {
    font-size: 11pt;
    line-height: 1.4;
  }
}
`,u=`<article aria-label="Recipe"></article>
`;function d(e){if(c){let t=c.images;return(Object.hasOwn(t,e)?t[e]:t[`default-thumbnail.svg`])??``}return`./images/${encodeURIComponent(e)}`}var f=class extends HTMLElement{article;constructor(){super();let e=this.attachShadow({mode:`open`});e.innerHTML=`<style>${l}</style>${u}`,this.article=e.querySelector(`article`)}set recipe(e){this.article.replaceChildren();let t=(e,t,n,r=``)=>{let i=document.createElement(t);return i.textContent=n,i.className=r,e.append(i),i};if(e.imageHeroLarge||e.imageHero){let t=document.createElement(`picture`),n=document.createElement(`source`);n.media=`(min-width: 751px)`,n.srcset=d(e.imageHeroLarge||e.imageHero);let r=document.createElement(`img`);r.alt=e.title,r.src=d(e.imageHero||e.imageHeroLarge),r.addEventListener(`error`,()=>t.remove(),{once:!0}),t.append(n,r),this.article.append(t)}t(this.article,`h1`,e.title);for(let[n,r]of[[`Source`,e.source],[`Course`,e.course.join(`, `)],[`Meal`,e.meal.join(`, `)],[`Cuisine`,e.cuisine],[`Main ingredient`,e.mainIngredient.join(`, `)],[`Activity`,e.activity.join(`, `)],[`Family recipe`,e.familyRecipes?`Yes`:`No`]])r&&t(this.article,`p`,`${n}: ${r}`,`meta`);for(let[t,n]of[[`Video recipe`,e.videoUrl],[`Original recipe`,e.recipeUrl]])if(n.trim())try{let e=new URL(n,document.baseURI);if(![`https:`,`http:`].includes(e.protocol))continue;let r=document.createElement(`a`);r.href=e.href,r.target=`_blank`,r.rel=`noopener noreferrer`,r.textContent=t,this.article.append(r)}catch{}let n=document.createElement(`div`);n.className=`recipe-controls`;let r=(e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=e,n.addEventListener(`click`,t),n},i=r(`Larger text`,()=>{let e=this.article.classList.toggle(`large-text`);i.textContent=e?`Normal text`:`Larger text`,i.setAttribute(`aria-pressed`,String(e))});i.setAttribute(`aria-pressed`,`false`),this.article.classList.remove(`large-text`),n.append(i,r(`Print recipe`,()=>window.print()));let a=[],o=document.createElement(`span`);o.setAttribute(`role`,`status`);let s=()=>{o.textContent=`${a.filter(e=>e.checked).length} of ${a.length} ingredients checked`},c=r(`Reset ingredients`,()=>{for(let e of a)e.checked=!1;s()}),l=document.createElement(`nav`);l.className=`section-nav`,l.setAttribute(`aria-label`,`Recipe sections`),this.article.append(n,l);for(let n of e.sections){let e=document.createElement(`section`),i=t(e,`h2`,n.section===n.sectionName?n.section:`${n.section}: ${n.sectionName}`);i.tabIndex=-1,l.append(r(i.textContent||n.section,()=>{i.focus({preventScroll:!0}),i.scrollIntoView({block:`start`})}));for(let r of n.lines){if(n.section.trim().toLowerCase()!==`ingredients`){t(e,`p`,r);continue}let i=document.createElement(`label`);i.className=`ingredient`;let o=document.createElement(`input`);o.type=`checkbox`;let c=document.createElement(`span`);c.textContent=r,i.append(o,c),e.append(i),a.push(o),o.addEventListener(`change`,s)}this.article.append(e)}a.length&&(n.append(c,o),s()),l.childElementCount||l.remove();for(let[n,r]of[[`Serving suggestion`,e.servingSuggestion],[`Dessert`,e.dessert]]){if(!r)continue;let e=document.createElement(`section`);t(e,`h2`,n),t(e,`p`,r),this.article.append(e)}}};customElements.define(`recipe-view`,f);var p=document.getElementById(`embedded-data`),m=document.querySelector(`#app`),h=document.querySelector(`#results`),g=document.querySelector(`#status`),_=document.querySelector(`#detail`),v=document.querySelector(`#search`),y=document.querySelector(`#family`),b=document.querySelector(`#clear`),x=document.querySelector(`#filter-summary`),S=document.querySelector(`#back`),C=a(),w,T,E,D=0,O=[],k=()=>matchMedia(`(max-width: 750px)`).matches;function A(e,t){w=e,E=t,D=window.scrollY;for(let e of h.querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e===t));let n=new f;n.recipe=e,_.replaceChildren(n),m.classList.add(`reading`),k()&&(window.scrollTo(0,0),S.focus({preventScroll:!0}))}function j(){let e=Object.entries(C).filter(([e,t])=>e!==`search`&&!!t).length;x.textContent=e?`Filter recipes (${e} active)`:`Filter recipes`,b.hidden=!e&&!C.search.trim();let t=o(T.recipes,C);h.replaceChildren(),g.textContent=`${t.length} of ${T.recipes.length} recipes`,w&&!t.includes(w)&&(w=void 0,E=void 0,_.textContent=`Select a recipe to begin.`,m.classList.remove(`reading`));for(let e of t){let t=document.createElement(`button`);t.type=`button`,t.className=`recipe-row`,t.setAttribute(`aria-pressed`,String(e===w));let n=document.createElement(`img`);n.alt=``,n.loading=`lazy`,n.src=d(e.imageThumbnail||`default-thumbnail.svg`),n.addEventListener(`error`,()=>{n.src=d(`default-thumbnail.svg`)},{once:!0});let r=document.createElement(`span`);r.textContent=e.title,t.append(n,r),e===w&&(E=t),t.addEventListener(`click`,()=>A(e,t)),h.append(t)}t.length||(h.textContent=`No matching recipes. Try another search or clear filters.`)}async function M(){try{if(c)T=i.fromJSON(c.cookbook);else if(p){let e=p.textContent,t=JSON.parse(e);T=i.fromJSON(await t)}else{let e=await fetch(`./data.json`,{cache:`no-cache`});if(!e.ok)throw Error(`HTTP ${e.status}`);T=i.fromJSON(await e.json())}let e=[[`course`,`Course`,T.lookups.courses],[`meal`,`Meal`,T.lookups.meals],[`cuisine`,`Cuisine`,T.lookups.cuisines],[`source`,`Source`,T.lookups.sources],[`mainIngredient`,`Main ingredient`,T.lookups.mainIngredients],[`activity`,`Activity`,T.lookups.activities]];for(let[t,n,r]of e){let e=document.createElement(`label`);e.textContent=n;let i=document.createElement(`select`);i.add(new Option(`All`,``));for(let e of r)i.add(new Option(e,e));e.append(i),document.querySelector(`#filters`).append(e),O.push(i),i.addEventListener(`change`,()=>{C[t]=i.value,j()})}v.addEventListener(`input`,()=>{C.search=v.value,j()}),y.addEventListener(`change`,()=>{C.familyOnly=y.checked,j()}),b.addEventListener(`click`,()=>{C=a(),v.value=``,y.checked=!1;for(let e of O)e.value=``;j()}),S.addEventListener(`click`,()=>{m.classList.remove(`reading`),E?.focus({preventScroll:!0}),window.scrollTo(0,D)}),j()}catch(e){g.textContent=`Unable to load cookbook: ${e instanceof Error?e.message:String(e)}`}}M();