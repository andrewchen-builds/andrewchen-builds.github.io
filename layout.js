// Layout keys reference the existing fields. There is only one copy of the text.
function pageBlocks(page) {
  const rows=[], items=new Map();
  function item(id,kind,object,key,extra={}){
    items.set(id,{id,kind,object,key,...extra});
    return id;
  }
  const add=(...args)=>rows.push([item(...args)]);
  if(!page.sections){
    add('tag','tag',page,'tag');
    add('heading','heading',page,'heading');
    add('bio','paragraph',page,'bio');
    if(page.portrait[0])add('portrait','portrait',page.portrait,1);
    add('actions','actions',page,'actions');
  }else{
    add('role','tag',page,'role');
    add('heading','heading',page,'heading');
    add('cover','photo',page.cover,1);
    if(page.intro)add('intro','intro',page,'intro');
    page.sections.forEach((s,i)=>{
      const prefix=s.uid||('s'+i);
      const meta={section:i};
      if(s.title!==undefined)add(prefix+'-title','title',s,'title',meta);
      if(s.subtitle)add(prefix+'-subtitle','subtitle',s,'subtitle',meta);
      if(s.byline)add(prefix+'-byline','byline',s,'byline',meta);
      (s.text||[]).forEach((text,j)=>add(prefix+'-p'+j,'paragraph',s.text,j,meta));
      if(s.facts)add(prefix+'-facts','facts',s,'facts',meta);
      (s.photos||[]).forEach((photo,j)=>{
        const key=item(prefix+'-f'+j,'photo',photo,1,meta);
        if(j%2)rows.at(-1).push(key);else rows.push([key]);
      });
      if(s.link)add(prefix+'-link','link',s.link,0,meta);
      if(s.video)add(prefix+'-video','video',s,'video',meta);
    });
  }
  for(const block of page.extra||[]){
    if(block.photo)add(block.id,'photo',block.photo,1,{extra:block});
    else add(block.id,block.kind,block,'text',{extra:block});
  }
  if(!page.layout)return {items,rows};
  const used=new Set(), ordered=[];
  for(const row of page.layout){
    const valid=row.filter(id=>items.has(id)&&!used.has(id)&&used.add(id));
    if(valid.length)ordered.push(valid);
  }
  // Fields added from the side panel appear next to their section's previous field.
  for(const row of rows){
    const missing=row.filter(key=>!used.has(key));
    if(!missing.length)continue;
    const section=items.get(missing[0]).section;
    const previous=ordered.findLastIndex(group=>group.some(key=>items.get(key).section===section));
    if(section===undefined||previous<0)ordered.push(missing);
    else ordered.splice(previous+1,0,missing);
  }
  return {items,rows:ordered};
}

function moveBlock(rows,source,target,edge){
  if(source===target)return rows;
  const result=rows.map(row=>row.filter(id=>id!==source)).filter(row=>row.length);
  const dest=result.findIndex(row=>row.includes(target));
  if(dest<0)return rows;
  if(edge==='before'||edge==='after'){
    result.splice(dest+(edge==='after'?1:0),0,[source]);
  }else{
    const row=result[dest];
    if(row.length>1)return rows;
    row.splice(edge==='left'?0:1,0,source);
  }
  return result;
}

// Shared by the editor, local preview and static site. All sizes are relative
// to a grid cell except font size and the optional minimum text height.
const typefaces={
  'DM Sans':'DM, Arial, sans-serif',
  'IBM Plex Mono':'Mono, monospace',
  'Arial':'Arial, sans-serif',
  'Georgia':'Georgia, serif',
  'Times New Roman':'"Times New Roman", serif',
  'Trebuchet MS':'"Trebuchet MS", sans-serif',
  'Verdana':'Verdana, sans-serif',
  'Courier New':'"Courier New", monospace'
};
function paintType(node,fmt={}){
  if(!node)return;
  let {font,size,color,align}=fmt;
  const style=node.style;
  style.fontFamily=Object.hasOwn(typefaces,font)?typefaces[font]:'';
  style.fontSize=size?Math.min(120,Math.max(10,size))+'px':'';
  style.color=/^#[a-f0-9]{6}$/i.test(color)?color:'';
  style.textAlign=['left','center','right'].includes(align)?align:'';
  style.justifyContent=({left:'flex-start',right:'flex-end',center:'center'})[align]||'';
  node.classList.toggle('custom-type',!!(font||size||align||color));
  node.classList.toggle('custom-color',!!style.color);
  node.classList.toggle('large-type',size>40);
}
function paintBox(box,fmt={}){
  const {width,height,anchor,offset}=fmt;
  box.style.width=width?Math.max(10,Math.min(100,width))+'%':'';
  box.style.minHeight=height?Math.min(1000,Math.max(0,height))+'px':'';
  box.style.justifySelf=width?({left:'start',center:'center',right:'end'})[anchor]||'center':'';
  box.style.marginInlineStart=width&&offset?Math.max(0,Math.min(offset,100-width))+'%':'';
  box.classList.toggle('sized',!!(width||height));
}
function paintUnit(box,fmt={}){
  paintBox(box,fmt);
  paintType(box.querySelector('h1,h2,h3,p,.eyebrow,figcaption,.external'),fmt);
}
function paintCard(card,p){
  const formats=p.formats||{};
  paintBox(card,formats.tile);
  paintType(card.querySelector('h3'),formats.cardTitle);
  paintType(card.querySelector('.label'),formats.cardLabel);
  paintType(card.querySelector('.overlay p'),formats.summary);
  paintType(card.querySelector('.touch-summary'),formats.summary);
}
