const $=id=>document.getElementById(id);
const paths={
  diagonal:'M5 19 19 5M6 5h13v13',down:'M12 3v18m-7-7 7 7 7-7',up:'M12 21V3m-7 7 7-7 7 7',
  right:'M3 12h18m-7-7 7 7-7 7',left:'M21 12H3m7-7-7 7 7 7',
  mail:'M3 4.5h18q1 0 1 1v13q0 1-1 1H3q-1 0-1-1v-13q0-1 1-1ZM2 6l10 8L22 6',
  expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  collapse:'M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6',
  close:'M5 5l14 14M5 19 19 5',zoom:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5M7.5 10.5h6m-3-3v6',
  minus:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5M7.5 10.5h6'
};
const icon=k=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="none">${k==='linkedin'?'<rect x="2" y="2" width="20" height="20" rx="2" fill="currentColor" stroke="none"/><path stroke="white" stroke-width="2.35" stroke-linecap="butt" d="M7 10v8M7 6v2M11 10v8M11 14q0-3.2 3.3-3.2 3 0 3 3.2v4"/>':`<path d="${paths[k]}"/>`}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const clean=str=>str.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
let {categories,projects}=window.portfolio;
function setProfile(data){
  const {about:a,style:t}=data;
  const q=sel=>document.querySelector(sel);
  q('.brand span').textContent=a.name;
  q('.base span').textContent='© '+a.name;
  renderHome(a);
  q('.reach a').textContent=a.email;
  document.querySelectorAll('.reach a:first-child,.actions a:last-child').forEach(el=>el.href='mailto:'+a.email);
  document.querySelectorAll('.reach a:last-child,.actions a:nth-child(2)').forEach(el=>{
    el.hidden=!/^https:\/\//i.test(a.linkedin);if(!el.hidden)el.href=a.linkedin;
  });
  const root=document.documentElement.style;
  root.setProperty('--blue',t.color);root.setProperty('--columns',t.columns);
  root.setProperty('--radius',t.radius+'px');
  q('.hero').classList.toggle('center',t.align==='center');
  paintType(q('.brand span'),a.formats?.name);
  paintType(q('.reach a'),a.formats?.email);
}
const actionsMarkup=document.querySelector('.actions').outerHTML;
const pic=([file,alt],lazy=true)=>`<img src="assets/${clean(file)}" alt="${clean(alt)}" ${lazy?'loading="lazy"':''}>`;
const zoomBtn=(i,title)=>`<button class="enlarge" data-image="${i}" aria-label="Enlarge ${clean(title)}">${icon('expand')}</button>`;
const external=([title,url])=>`<a class="external" target="_blank" rel="noopener" href="${clean(/^https?:\/\//i.test(url)?url:'#')}">${clean(title)} ${icon('diagonal')}</a>`;
function rowsHTML(page,render){
  const {rows,items}=pageBlocks(page);
  return rows.map(row=>`<div class="layout-row ${row.length===2?'duo':''}">${row.map(id=>{
    const part=items.get(id);
    return `<div class="unit kind-${part.kind}" data-part="${clean(id)}">${render(part)}</div>`;
  }).join('')}</div>`).join('');
}
function textHTML(b){
  const value=clean(b.object[b.key]||'');
  if(b.kind==='heading')return `<h1>${value.replace(/\.$/,'<span>.</span>')}</h1>`;
  if(b.kind==='title')return `<h2>${value}</h2>`;
  if(b.kind==='tag')return `<div class="eyebrow">${value}</div>`;
  return `<p>${value}</p>`;
}
function renderHome(a){
  const hero=$('about');
  const html=rowsHTML(a,b=>{
    if(b.kind==='actions')return actionsMarkup;
    if(b.kind==='portrait')return `<img class="portrait" src="assets/${clean(a.portrait[0])}" alt="${clean(a.portrait[1])}">`;
    if(b.kind==='photo')return `<figure>${pic(b.object)}<figcaption>${clean(b.object[1])}</figcaption></figure>`;
    return textHTML(b);
  });
  hero.innerHTML=`<div class="bio">${html}</div>`;
  const side=a.portraitPlacement||(!a.layout?'right':'inline');
  const split=!!a.portrait[0]&&['left','right'].includes(side);
  hero.classList.toggle('with-portrait',split);
  hero.classList.toggle('portrait-right',split&&side==='right');
  if(split){
    const bio=hero.querySelector('.bio'),photo=bio.querySelector('.kind-portrait');
    const text=document.createElement('div'),pane=document.createElement('div');
    text.className='intro-copy';pane.className='portrait-pane';
    pane.append(photo);
    for(const row of [...bio.children]){
      if(!a.tag?.trim())row.querySelector('.kind-tag')?.remove();
      if(!row.childElementCount)continue;
      row.classList.toggle('duo',row.childElementCount===2);
      text.append(row);
    }
    bio.replaceChildren(pane,text);
  }
  hero.querySelectorAll('.unit').forEach(box=>paintUnit(box,a.formats?.[box.dataset.part]));
}
setProfile(window.portfolio);
let filter='All', currentProject, visibleProjects, photos, index=0;
$('filters').innerHTML=categories.map(name=>`<button data-category="${name}">${name}</button>`).join('');
function showFilter(name){
  filter=name;
  for(const el of $('filters').children) el.setAttribute('aria-pressed',el.dataset.category===filter);
  visibleProjects=projects.filter(p=>filter==='All'||p.category===filter);
  photos=visibleProjects.map(p=>p.cover);
  $('grid').innerHTML=visibleProjects.map((p,i)=>`
    <article class="card" data-project="${p.id}" style="--i:${i}">
      <a href="#project/${p.id}" aria-label="${clean(p.title)}. ${clean(p.summary)}">
        <div class="thumb">${pic(p.cover,i>2)}<div class="overlay"><p>${clean(p.summary)}</p><span>View project ${icon('right')}</span></div></div>
        <div class="card-title"><h3>${clean(p.title)}</h3>${icon('diagonal')}</div>
        <div class="label">${clean(p.label)}</div>
        <p class="touch-summary" aria-hidden="true">${clean(p.summary)}</p>
      </a>${zoomBtn(i,p.title)}
    </article>`).join('')||`<div class="empty"><h3>${name} projects</h3><p>No projects in this category yet.</p><button class="external" data-category="All">Show all projects ${icon('right')}</button></div>`;
  $('grid').querySelectorAll('.card').forEach((card,i)=>paintCard(card,visibleProjects[i]));
  $('grid').dispatchEvent(new Event('cardsready'));
  $('resultCount').textContent=`${visibleProjects.length} projects shown in ${filter}`;
}
function detail(p){
  photos=[];
  const sections=rowsHTML(p,b=>{
    if(b.kind==='photo'){
      const photo=b.object,n=photos.push(photo)-1;
      return `<figure><button class="photo" data-image="${n}" aria-label="Enlarge image. ${clean(photo[1])}">${pic(photo,n>0)}<span>${icon('expand')}</span></button><figcaption>${clean(photo[1])}</figcaption></figure>`;
    }
    if(b.kind==='link')return external(b.object);
    if(b.kind==='video')return `<iframe loading="lazy" title="${clean(b.object.videoTitle)}" allowfullscreen src="https://www-ccv.adobe.io/v1/player/ccv/${clean(b.object.video)}/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View"></iframe>${external(['Watch on Adobe Portfolio','https://andrew-chen.myportfolio.com/'+p.id])}`;
    return textHTML(b);
  });
  const pool=visibleProjects.includes(p)&&visibleProjects.length>1?visibleProjects:projects;
  const next=pool[(pool.indexOf(p)+1)%pool.length];
  $('detail').innerHTML=`<a class="back" href="#projects">${icon('left')} Back to projects</a>
    <div class="story">${sections}</div>
    <div class="more"><a href="#projects">${icon('left')} Projects</a><a href="#project/${next.id}">${clean(next.title)} ${icon('right')}</a></div>`;
  $('detail').querySelectorAll('.unit').forEach(box=>paintUnit(box,p.formats?.[box.dataset.part]));
}
function route(initial=false){
  const hash=location.hash.slice(1)||'about';
  if(hash==='contact'||hash==='top'){
    (hash==='top'?document.body:$('contact')).scrollIntoView();
    return;
  }
  const p=projects.find(p=>'project/'+p.id===hash);
  const changed=currentProject!==p;
  currentProject=p;
  $('home').hidden=!!p;
  $('detail').hidden=!p;
  const profile=window.portfolio.about;
  document.title=p?p.title+' — '+profile.name:[profile.name,profile.tag].filter(Boolean).join(' — ');
  if(p) detail(p);
  else if(changed){$('detail').replaceChildren();showFilter(filter);}
  if(changed) $('main').focus({preventScroll:true});
  const target=hash==='projects'?$('projects'):document.body;
  target.scrollIntoView({behavior:initial||changed?'instant':'auto'});
}
showFilter('All');
route(true);
window.addEventListener('hashchange',()=>{if($('viewer').open)closeViewer();route();});
document.addEventListener('click',e=>{
  const link=e.target.closest('a');
  if(link&&link.getAttribute('href')===location.hash){e.preventDefault();route();}
  const category=e.target.closest('[data-category]');
  if(category){showFilter(category.dataset.category);if(!category.isConnected)$('filters').firstElementChild.focus({preventScroll:true});}
  const picture=e.target.closest('[data-image]');
  if(picture){openImage(+picture.dataset.image);$('viewer').showModal();$('close').focus();}
});
// The viewer uses the original local asset, independent of project navigation.
const viewer=$('viewer'),stage=$('stage'),big=$('big');
function zoom(on,x=.5,y=.5){
  stage.classList.toggle('zoomed',on);
  $('zoom').innerHTML=icon(on?'minus':'zoom');
  $('zoom').setAttribute('aria-label',on?'Zoom out':'Zoom in');
  stage.scrollLeft=x*stage.scrollWidth-stage.clientWidth/2;
  stage.scrollTop=y*stage.scrollHeight-stage.clientHeight/2;
}
function openImage(i){
  index=(i+photos.length)%photos.length;
  const [file,caption]=photos[index];
  big.src='assets/'+file;big.alt=caption;
  $('count').textContent=`${index+1} / ${photos.length}`;
  $('caption').textContent=caption;
  $('prev').hidden=$('next').hidden=photos.length<2;
  zoom(false);
}
function closeViewer(){viewer.close();}
viewer.addEventListener('close',()=>{
  if(document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{});
});
$('prev').onclick=()=>openImage(index-1);
$('next').onclick=()=>openImage(index+1);
$('close').onclick=closeViewer;
$('zoom').onclick=()=>zoom(!stage.classList.contains('zoomed'));
$('full').hidden=!document.fullscreenEnabled;
$('full').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}
  catch{$('full').hidden=true;}
};
document.addEventListener('fullscreenchange',()=>{
  $('full').innerHTML=icon(document.fullscreenElement?'collapse':'expand');
  $('full').setAttribute('aria-label',document.fullscreenElement?'Exit full screen':'Enter full screen');
});
viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft')openImage(index-1);
  if(e.key==='ArrowRight')openImage(index+1);
});
viewer.onclick=e=>{if(e.target===viewer||e.target===stage)closeViewer();};
big.onclick=e=>{
  const r=big.getBoundingClientRect();
  zoom(!stage.classList.contains('zoomed'),(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
};
let touch;
stage.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null;},{passive:true});
stage.addEventListener('touchend',e=>{
  if(!touch||stage.classList.contains('zoomed'))return;
  const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)openImage(index-Math.sign(dx));
  touch=null;
});

if(window.parent!==window) window.renderDraft=(data,id)=>{
  window.portfolio=data;
  projects=data.projects;
  setProfile(data);
  if(!id || !id.startsWith('project/')){
    currentProject=null;
    $('home').hidden=false;$('detail').hidden=true;
    showFilter(filter);
  }else{
    const project=projects.find(p=>'project/'+p.id===id);
    if(project){currentProject=project;$('home').hidden=true;$('detail').hidden=false;visibleProjects=projects;detail(project);}
  }
};
