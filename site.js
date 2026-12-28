const $=id=>document.getElementById(id);
const paths={
  document:'M5 2h9l5 5v15H5ZM14 2v6h5M8.5 12h7m-7 4h7',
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

const {projects,collections,masthead,about,upcoming,style:theme}=window.portfolio;
const all={id:'projects',title:'All Projects',projects:projects.map(p=>p.id)};
const categories=[all,...collections];
const findProject=id=>projects.find(p=>p.id===id);
const findCollection=id=>categories.find(c=>c.id===id)||all;
const photoURL=file=>'assets/'+clean(file);
const pic=([file,alt,w,h],lazy=true)=>`<img ${w&&h?`width="${w}" height="${h}"`:''} src="${photoURL(file)}" alt="${clean(alt)}" ${lazy?'loading="lazy"':''}>`;
const zoomBtn=(i,title)=>`<button class="enlarge" data-image="${i}" aria-label="Enlarge ${clean(title)}">${icon('expand')}</button>`;
const external=([title,url])=>`<a class="external" target="_blank" rel="noopener" href="${clean(/^https?:\/\//i.test(url)?url:'#')}">${clean(title)} ${icon('diagonal')}</a>`;
const root=document.documentElement.style;
root.setProperty('--blue',theme.color);
root.setProperty('--columns',theme.columns);
root.setProperty('--radius',theme.radius+'px');
$('headline').innerHTML=clean(masthead.heading).replace(/overall system performance\.$/,'<span>$&</span>');
$('introduction').textContent=masthead.intro;
document.querySelector('.brand span').textContent=about.name;
document.querySelector('.base span').textContent='© '+about.name;
document.querySelector('.reach a span').textContent=about.email;
document.querySelectorAll('[data-email]').forEach(a=>a.href='mailto:'+about.email);
document.querySelectorAll('[data-linkedin]').forEach(a=>a.href=about.linkedin);

const actionsMarkup=document.querySelector('.actions').outerHTML;
function textHTML(b){
  const value=clean(b.object[b.key]||'');
  if(b.kind==='heading')return `<h1>${value.replace(/\.$/,'<span>.</span>')}</h1>`;
  if(b.kind==='title')return `<h2>${value}</h2>`;
  if(b.kind==='subtitle')return `<h3>${value}</h3>`;
  if(b.kind==='byline')return `<div class="byline">${value}</div>`;
  if(b.kind==='tag')return `<div class="eyebrow">${value}</div>`;
  return `<p>${value}</p>`;
}
function rowHTML(row,items,render){
  return `<div class="layout-row ${row.length===2?'duo':''}">${row.map(id=>{
    const part=items.get(id);
    return `<div class="unit kind-${part.kind}" data-part="${clean(id)}">${render(part)}</div>`;
  }).join('')}</div>`;
}
function renderAbout(a){
  const hero=$('about');
  const {rows,items}=pageBlocks(a);
  const html=rows.map(row=>rowHTML(row,items,b=>{
    if(b.kind==='actions')return actionsMarkup;
    if(b.kind==='portrait')return `<img class="portrait" src="${photoURL(a.portrait[0])}" alt="${clean(a.portrait[1])}">`;
    if(b.kind==='photo')return `<figure>${pic(b.object)}<figcaption>${clean(b.object[1])}</figcaption></figure>`;
    return textHTML(b);
  })).join('');
  hero.innerHTML=`<div class="bio"><div class="intro-copy">${html}</div></div>`;
  if(a.portrait[0]&&['left','right'].includes(a.portraitPlacement)){
    const portrait=hero.querySelector('.kind-portrait');
    const row=portrait.parentNode;
    hero.querySelector('.bio').prepend(portrait);
    if(!row.childElementCount)row.remove();
    hero.classList.add('with-portrait');
    hero.classList.toggle('portrait-right',a.portraitPlacement==='right');
  }
  hero.querySelectorAll('.unit').forEach(box=>paintUnit(box,a.formats?.[box.dataset.part]));
}

$('filters').innerHTML=categories.filter(c=>!c.hidden).map(c=>
  `<a href="#${c.id}">${clean(c.title)}</a>`
).join('')+'<a href="#about">About</a>';
if(upcoming)$('upcoming').innerHTML=`<div><h3>${clean(upcoming.title)}</h3><p>${clean(upcoming.role)}</p></div><span>Write-up in progress</span>`;

let photos=[], index=0, currentProject, collection=all;
const projectLink=(p,group)=>`#project/${p.id}${group===all?'':'?from='+group.id}`;
function showGrid(group){
  const selected=group.projects.map(findProject).filter(Boolean);
  photos=selected.map(p=>p.cover);
  $('projectsTitle').textContent=group.title;
  $('grid').innerHTML=selected.map((p,i)=>`
    <article class="card" data-project="${p.id}" style="--i:${i}">
      <a href="${projectLink(p,group)}" aria-label="${clean(p.title)}. ${clean(p.label)}. ${clean(p.summary)}">
        <div class="thumb">${pic([p.thumbnail||p.cover[0],p.cover[1]],i>2)}
          <div class="overlay"><p>${clean(p.summary)}</p><span>View project ${icon('right')}</span></div>
        </div>
        <div class="card-title"><h3>${clean(p.title)}</h3><span class="year">${p.year||''} ${icon('diagonal')}</span></div>
        <div class="label">${clean(p.label)}</div>
        <p class="touch-summary" aria-hidden="true">${clean(p.summary)}</p>
      </a>
      ${zoomBtn(i,p.title)}
    </article>`).join('');
  $('grid').querySelectorAll('.card').forEach((card,i)=>paintCard(card,selected[i]));
  $('upcoming').hidden=!upcoming||group!==all;
  $('resultCount').textContent=`${group.title}, ${selected.length} projects`;
}

function projectBlock(b){
  if(b.kind==='photo'){
    const photo=b.object,n=photos.push(photo)-1;
    return `<figure><button class="photo" data-image="${n}" aria-label="Enlarge image. ${clean(photo[1])}">${pic(photo,n>0)}<span>${icon('expand')}</span></button><figcaption>${clean(photo[1])}</figcaption></figure>`;
  }
  if(b.kind==='link')return external(b.object);
  if(b.kind==='video'){
    const {video,poster,videoTitle,width,height}=b.object;
    return `<figure><video controls playsinline preload="none" aria-label="${clean(videoTitle)}" width="${width}" height="${height}" poster="${photoURL(poster)}" src="${photoURL(video)}"></video>
      <figcaption>${clean(videoTitle)} · <a href="${photoURL(video)}">Open video</a></figcaption></figure>`;
  }
  if(b.kind==='facts')return `<dl>${b.object.facts.map(([term,desc])=>
    `<div><dt>${clean(term)}</dt><dd>${clean(desc)}</dd></div>`).join('')}</dl>`;
  return textHTML(b);
}

function detail(p,group){
  photos=[];
  const {items,rows}=pageBlocks(p);
  const blocks=[];
  // Keep adjacent text and figures together, even if a section is reordered.
  for(const row of rows){
    const section=items.get(row[0]).section;
    if(!blocks.length||blocks.at(-1).section!==section)blocks.push({section,rows:[]});
    blocks.at(-1).rows.push(row);
  }
  const headings=[];
  const body=blocks.map(block=>{
    const s=p.sections[block.section];
    const side=s?.alongside&&!p.layout;
    const contents=block.rows.map(row=>rowHTML(row,items,projectBlock));
    const image=side?contents.pop():'';
    if(s?.title)headings.push([block.section,s.short||s.title]);
    return `<div class="part${side?' alongside':''}${!s?' opening':''}" data-section="${block.section??'header'}">
      <div class="copy">${contents.join('')}</div>${image}</div>`;
  }).join('');
  const pool=group.projects.map(findProject).filter(Boolean);
  const next=pool[(pool.indexOf(p)+1)%pool.length];
  const base=projectLink(p,group);
  const contents=headings.length>4?`<aside class="contents">
    <details open><summary>On this page</summary>${headings.map(([n,title])=>`<a href="${base}${base.includes('?')?'&':'?'}section=${n}">${clean(title)}</a>`).join('')}</details>
    </aside>`:'';
  $('detail').innerHTML=`<a class="back" href="#${group.id}">${icon('left')} ${clean(group.title)}</a>
    <div class="study">${contents}<div class="story">${body}</div></div>
    <div class="more"><a href="#${group.id}">${icon('left')} ${clean(group.title)}</a>
      <a href="${projectLink(next,group)}"><span><small>Next project</small>${clean(next.title)}</span> ${icon('right')}</a></div>
    <section class="related"><h2>More projects</h2><div>${projects.filter(other=>other!==p&&other!==next).map(other=>
    `<a href="${projectLink(other,pool.includes(other)?group:all)}">${pic([other.thumbnail,''])}<span>${clean(other.title)}</span></a>`).join('')}</div></section>`;
  $('detail').querySelectorAll('.unit').forEach(box=>paintUnit(box,p.formats?.[box.dataset.part]));
  const toc=$('detail').querySelector('details');
  if(toc)toc.open=window.innerWidth>=1180;
}
function route(initial=false){
  const [path,query]=(location.hash.slice(1)||'home').split('?');
  const params=new URLSearchParams(query);
  const p=projects.find(p=>'project/'+p.id===path);
  const profile=path==='about';
  const group=findCollection(p?params.get('from'):path);
  const selected=p&&!group.projects.includes(p.id)?all:group;
  const changed=p!==currentProject||collection!==selected;
  $('home').hidden=!!p||profile;
  $('about').hidden=!profile;
  $('detail').hidden=!p;
  const title=p?p.title:profile?'About':selected!==all?selected.title:'';
  document.title=title?title+' — '+about.name:about.name+' — Mechanical Engineering';
  for(const link of $('filters').children){
    if(link.hash==='#'+(profile?'about':selected.id))link.setAttribute('aria-current',p?'location':'page');
    else link.removeAttribute('aria-current');
  }
  if(p){
    if(changed)detail(p,selected);
  }else{
    $('detail').replaceChildren();
    if(profile){
      $('grid').replaceChildren();
      if(!$('about').querySelector('.bio'))renderAbout(about);
    }
    if(!profile&&(initial||changed||!$('grid').children.length))showGrid(selected);
  }
  currentProject=p;
  collection=selected;
  const section=params.get('section');
  const part=p&&section!==null&&/^\d+$/.test(section)?$('detail').querySelector(`[data-section="${section}"]`):null;
  for(const a of $('detail').querySelectorAll('.contents a')){
    if(a.hash===location.hash)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
  const upcomingPage=upcoming&&(path===upcoming.id||path==='project/'+upcoming.id);
  const target=part||(path==='contact'?$('contact'):upcomingPage?$('upcoming'):categories.some(c=>c.id===path)?$('projects'):$('main'));
  if(part&&window.innerWidth<1180)$('detail').querySelector('details')?.removeAttribute('open');
  if(!initial){
    const focus=part?.querySelector('h2')||(target===$('projects')?target:$('main'));
    focus.tabIndex=-1;
    focus.focus({preventScroll:true});
  }
  target.scrollIntoView({behavior:initial||changed?'instant':'auto'});
}

window.addEventListener('hashchange',()=>{if($('viewer').open)closeViewer();route();});
document.addEventListener('click',e=>{
  const link=e.target.closest('a');
  if(link&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
    const href=link.getAttribute('href');
    if(href==='#top'||href==='#main'){
      e.preventDefault();
      const target=href==='#top'?document.querySelector('.brand'):$('main');
      target.focus({preventScroll:true});
      window.scrollTo({top:0,behavior:'auto'});
    }else if(href===location.hash){e.preventDefault();route();}
  }
  const picture=e.target.closest('[data-image]');
  if(picture){
    $('viewer').showModal();
    openImage(+picture.dataset.image);
    $('close').focus();
  }
});
route(true);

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
