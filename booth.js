const openBooth=(()=>{
 const colors=['#ffb1db','#c1adff','#82d5ff','#ceff74','#fff8ea','#fa4486','#233eaf','#211934']
 const names=['樱花粉','香芋紫','冰蓝','青柠','奶白','玫红','钴蓝','墨黑']
 const labels=['白钻','粉钻','蓝钻','银珠','粉心','冰蝶','银星','粉星','火焰','蓝星','蝴蝶结','心环','钻链','土星','水滴','花钻','地球','奖杯','耳机','相机','相册','信封','日历','冰桶','齿轮','紫钻','绿钻','金钻','紫蝶','蓝心','金星','银蝶结']
 const variants=[[1,295],[2,300],[1,75],[5,68],[4,245],[9,200],[10,110]]
 const paths=[
  'M600 1080 C525 1005 72 708 72 389 C72 90 432 60 600 267 C768 60 1128 90 1128 389 C1128 708 675 1005 600 1080Z',
  'M1140 600 A540 439 0 1 1 60 600 A540 439 0 1 1 1140 600Z',
  'M66 196 H1134 V1004 H66Z'
 ]
 const samples=[
  {shape:0,color:0,note:'开始创作吧',gems:[]},
  {shape:1,color:6,note:'还可以发表出来给大家看哦',gems:[]}
 ]
 const [heart,sky]=samples.map(d=>d.gems)
 // Trace both lobes with a graduated crystal chain.
 for(const side of [-1,1]){
  const points=[[600,1060],[525,985],[72,688],[72,389],[72,90],[432,60],[600,267]]
  for(let i=0;i<23;i++){
   const k=i<12?0:3,t=i<12?i/12:(i-12)/11,u=1-t
   const [x,y]=[0,1].map(j=>Math.round(points[k][j]*u**3+3*points[k+1][j]*u*u*t+3*points[k+2][j]*u*t*t+points[k+3][j]*t**3))
   if(i>0&&i<22)heart.push([i%3===0?1:0,600+side*(600-x),y,i%3===0?86:64,0])
  }
  for(const [type,dx,y,size,angle] of [[5,345,384,225,24],[6,265,692,135,13],[15,346,181,143,0],[7,445,541,139,12],[1,132,782,77,0],[0,212,458,63,0],[6,104,413,79,10]])heart.push([type,600+side*dx,y,size,angle*side])
 }
 heart.push([11,600,841,231,0],[4,600,1037,152,0],[10,600,239,406,0],[0,600,215,80,0])
 for(let i=0;i<40;i++){
  const a=i*Math.PI/20
  sky.push([[0,2,3,2][i%4],Math.round(600+536*Math.cos(a)),Math.round(600+435*Math.sin(a)),i%2?59:78,0])
 }
 for(const side of [-1,1]){
  for(const [type,dx,y,w,r] of [[9,412,378,195,20],[6,492,602,165,8],[15,384,859,161,8],[6,209,351,108,12],[14,246,841,131,33],[0,116,771,54,0],[2,314,723,59,0],[7,305,444,73,0]])sky.push([type,600+side*dx,y,w,r*side])
 }
 sky.push([13,600,251,347,-5],[31,600,924,318,0],[2,600,908,88,0],[6,721,166,104,11])
 let loading
 function assets(){
  if(!loading)loading=Promise.all(labels.slice(0,25).map(async(_,i)=>{
   const im=new Image();im.src=i<16?'/jewel'+i+'.webp':'/foil'+(i-16)+'.webp';await im.decode();return im
  })).then(arr=>{
   for(const [i,h] of variants){
    const tile=document.createElement('canvas');tile.width=tile.height=290
    const t=tile.getContext('2d');t.drawImage(arr[i],0,0,290,290)
    const img=t.getImageData(0,0,290,290),p=img.data
    for(let k=0;k<p.length;k+=4){
     const l=Math.min(p[k],p[k+1],p[k+2]),v=Math.max(p[k],p[k+1],p[k+2])-l
     for(let j=0;j<3;j++)p[k+j]=l+v*Math.max(0,Math.min(1,Math.abs(((h/60+6-j*2)%6)-3)-1))
    }
    t.putImageData(img,0,0);arr.push(tile)
   }
   return arr
  }).catch(e=>{loading=null;throw e})
  return loading
 }
 function paint(canvas,d,art,sel=-1){
  const c=canvas.getContext('2d'),n=canvas.width,s=n/1200
  c.setTransform(s,0,0,s,0,0);c.clearRect(0,0,1200,1200)
  const path=new Path2D(paths[d.shape])
  c.save();c.shadowColor='#27113366';c.shadowBlur=20*s;c.shadowOffsetY=14*s
  c.fillStyle=colors[d.color];c.fill(path);c.restore()
  c.save();c.clip(path)
  const g=c.createLinearGradient(280,0,940,1150)
  ;['#fff7','#fff1','#ffffff42','#0001','#fff4'].forEach((v,i)=>g.addColorStop(i/4,v))
  c.fillStyle=g;c.fillRect(0,0,1200,1200)
  c.strokeStyle='#ffffffcc';c.lineWidth=16;c.stroke(path)
  c.translate(600,600);c.scale(.94,.94);c.translate(-600,-600);c.setLineDash([9,10]);c.lineWidth=3;c.strokeStyle='#fff9';c.stroke(path);c.restore()
  const light=d.color>=6
  c.fillStyle=light?'#fff':'#240a37';c.textBaseline='middle';c.textAlign='center'
  c.font='70px KeyLCD, monospace'
  const chars=Array.from(d.note)
  const lines=d.note==='还可以发表出来给大家看哦'?['还可以发表出来','给大家看哦']:c.measureText(d.note).width<=748?[d.note]:[chars.slice(0,Math.ceil(chars.length/2)).join(''),chars.slice(Math.ceil(chars.length/2)).join('')]
  lines.forEach((str,i)=>c.fillText(str,600,590+(i-(lines.length-1)/2)*90,760))
  d.gems.forEach(([type,x,y,w,r],i)=>{
   c.save();c.translate(x,y);c.rotate(r*Math.PI/180)
   const im=art[type],scale=w/Math.max(im.width,im.height)
   c.shadowColor='#27063177';c.shadowBlur=9*s;c.shadowOffsetY=8*s
   c.drawImage(im,-im.width*scale/2,-im.height*scale/2,im.width*scale,im.height*scale)
   if(i===sel){c.shadowColor='transparent';c.strokeStyle='#fff';c.lineWidth=8;c.strokeRect(-w/2,-w/2,w,w);c.setLineDash([13,12]);c.lineWidth=5;c.strokeStyle='#781152';c.strokeRect(-w/2,-w/2,w,w)}
   c.restore()
  })
 }
 return async function(){
  show('booth')
  const root=$('booth')
  let art,owner=false,epoch=0,draft=null,token,history=[],selected=-1,downloadURL
  const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),x=>x.toString(16).padStart(2,'0')).join('')
  function screen(title,tag,body,left,action,right){
   if(downloadURL){URL.revokeObjectURL(downloadURL);downloadURL=null}
   epoch++
   root.innerHTML=`<header><span id="jbTitle"></span><span>2026</span></header><article><b>贴钻工坊<span>${tag}</span></b>${body}<div role="status" id="jbStatus"></div></article><footer><button id="jbGo"></button><button id="pbBack"></button></footer>`
   pixel('jbTitle',title);pixel('jbGo',left);pixel('pbBack','BACK')
   $('jbGo').onclick=action;$('pbBack').onclick=right
  }
  const status=t=>$('jbStatus').textContent=t
  function close(){epoch++;root.replaceChildren();show('menu');select(4)}
  function ask(text){
   const el=document.createElement('dialog')
   el.innerHTML='<div></div><div class="jr"><button>取消</button><button class="pink">确认</button></div>'
   el.firstChild.textContent=text
   root.querySelector('article').append(el)
   return new Promise(resolve=>{
    el.onclose=()=>{el.remove();resolve(el.returnValue==='yes')}
    el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>el.close(i?'yes':'no'))
    el.onkeydown=e=>e.stopPropagation()
    el.showModal()
   })
  }
  let visitor
  try{
   visitor=localStorage.getItem('gallery-viewer-v1')
   if(!/^[a-f0-9]{48}$/.test(visitor)){
    visitor=random()
    localStorage.setItem('gallery-viewer-v1',visitor)
   }
  }catch{visitor=null}
  function heart(row,place="wall"){
   const b=document.createElement('button')
   b.className='gemHeart'
   b.innerHTML='<svg aria-hidden="true" viewBox="0 0 16 14"><path d="M1 3H3V1H6V2H7V3H9V2H10V1H13V3H15V7H13V9H11V11H9V13H7V11H5V9H3V7H1Z"/></svg><span></span>'
   const draw=()=>{
    b.setAttribute('aria-pressed',String(!!row.liked))
    b.setAttribute('aria-label',(row.liked?'取消点赞':'点赞')+'，作品 '+row.id+'，'+row.likes+' 赞')
    b.lastChild.textContent=row.likes
    b.disabled=!!row.pending
   }
   ;(row.draws??=new Map()).set(place,draw)
   b.onclick=async()=>{
    if(row.pending)return
    if(!visitor){status('请允许浏览器存储后再点赞');return}
    row.pending=true
    row.draws.forEach(fn=>fn())
    try{
     const state=await api('gallery',{action:'heart',art:row.id,liked:!row.liked,token:visitor})
     row.liked=state.liked;row.likes=state.likes
    }catch{if(b.isConnected)status('点赞未同步，请再试一次')}
    finally{row.pending=false;row.draws.forEach(fn=>fn())}
   }
   draw();return b
  }
  let resume=null
  function gallery(){
   resume=null
   screen('GALLERY','作品墙','<div id="jbList"></div><button id="jbNew"></button>','CREATE',start,close)
   const list=$('jbList'),wallStatus=$('jbStatus')
   $('jbNew').textContent=draft?'继续创作':'＋ 开始创作'
   $('jbNew').onclick=start
   function start(){if(art)edit(draft||{shape:0,color:0,note:'',gems:[]})}
   function add(d,row){
    const btn=document.createElement('button'),tile=document.createElement('canvas')
    tile.width=tile.height=360;paint(tile,d,art)
    const card=document.createElement('div'),meta=document.createElement('div')
    card.className='gemCard';meta.className='gemMeta';btn.className='gemOpen'
    btn.setAttribute('aria-label','查看 '+(d.note||'作品 '+row?.id))
    btn.append(tile);meta.append(row?'NO. '+String(row.id).padStart(3,'0'):'样例 · 试做')
    if(row&&Number.isInteger(row.likes))meta.append(heart(row))
    btn.onclick=()=>{
     const nodes=[...root.children],top=list.scrollTop
     resume=()=>{
      if(downloadURL){URL.revokeObjectURL(downloadURL);downloadURL=null}
      root.replaceChildren(...nodes);epoch++;list.scrollTop=top
      btn.focus({preventScroll:true});resume=null
      if(loadNext)nearEnd()
     }
     view(d,row)
    }
    card.append(btn,meta);list.append(card)
   }
   let loadNext=null
   function nearEnd(){if(loadNext&&list.scrollHeight-list.scrollTop-list.clientHeight<160)loadNext()}
   list.onscroll=nearEnd
   async function more(before){
    wallStatus.textContent='正在读取作品…'
    try{
     art=await assets();await document.fonts.ready
     const result=await api('gallery',{action:'wall',before,token:visitor||random()}).catch(()=>api('gallery'+(before?'?before='+before:'')))
     if(!list.isConnected&&!resume)return
     owner=result.owner
     for(const row of result.rows)add(JSON.parse(row.design),row)
     if(result.more??(result.rows.length===12)){
      const next=document.createElement('button');next.className='gemMore';next.textContent='继续下翻 ↓';next.onclick=loadNext=()=>{loadNext=null;next.remove();more(result.rows.at(-1).id)};list.append(next)
     }else samples.forEach(d=>add(d,null))
     wallStatus.textContent=result.rows.length||before?'点击作品看大图 · 下滑查看更多':'还没有人发布，来做第一张吧！'
    }catch{
     if(before){wallStatus.textContent='加载失败 · 点此重试';wallStatus.onclick=()=>{wallStatus.onclick=null;more(before)};return}
     if(!list.isConnected)return
     if(art&&!before)samples.forEach(d=>add(d,null))
     status('画廊未连接，仍可创作和导出 · 点此重试');$('jbStatus').onclick=gallery
    }
   }
   more()
  }
  function view(d,row,own=false){
   const back=own?()=>edit(d):(resume||gallery)
   const next=()=>{if(own||row)(own?gallery:back)();else if(!draft||confirm('用这个样例替换未发布的草稿？'))edit(JSON.parse(JSON.stringify(d)))}
   screen('GALLERY',own?'PNG / 1200':row?'NO. '+row.id:'样例','<div id="jbView"></div>',row||own?'GALLERY':'CREATE',next,back)
   const el=$('jbView'),tile=document.createElement('canvas');tile.width=tile.height=1200;paint(tile,d,art)
   const img=new Image();img.src=tile.toDataURL('image/png');img.alt=d.note||'贴钻卡片';el.append(img)
   let secret
   try{if(row)secret=localStorage.getItem('gem-'+row.id)}catch{}
   if(own||secret){
    const id=epoch
    tile.toBlob(blob=>{
     if(epoch!==id||!blob)return
     downloadURL=URL.createObjectURL(blob)
     const a=document.createElement('a');a.href=downloadURL;a.download='Memory-Full-2026.png';a.textContent='下载透明底 PNG';el.append(a)
    },'image/png')
   }
   if(own){
    status('也可长按图片保存 · 尚未发布')
   }else if(!row){
    const b=document.createElement('button');b.textContent='用这个样例创作';b.onclick=next;el.append(b);status('样例可自由修改')
   }else{

    if(Number.isInteger(row.likes))el.append(heart(row,"view"))
    status('所有能访问本站的人都可以看到')
    if(secret||owner){
     const b=document.createElement('button');b.textContent='从画廊移除';el.append(b)
     const id=epoch
     b.onclick=async()=>{
      if(!await ask('确定从画廊移除这张作品？此操作无法撤销。'))return
      try{await api('gallery',{remove:row.id,token:secret||random()});if(epoch===id)gallery()}catch{if(epoch===id)status('移除失败，请重试')}
     }
    }
   }
  }
  function edit(d){
   if(d!==draft){history=[];selected=-1;token=random()}
   draft=d
   if(document.activeElement instanceof HTMLElement)document.activeElement.blur()
   screen('DECO LAB','DIY / 16 字',`<canvas id="jbArt" width="840" height="840"></canvas>
   <div class="jr"><button id="jbWrite">写字</button><input id="jbNote" type="text" enterkeyhint="done" aria-label="卡片短句" placeholder="点这里写一句话" autocomplete="off"></div>
   <div class="jr" id="jbShapes"></div><div class="jr" id="jbColors"></div>
   <div class="jr"><button id="jbTab">切换素材</button><button id="jbUndo">撤销</button><button id="jbDel">删除</button><button id="jbCopy">复制</button></div>
   <div id="jbTray"></div>
   <div class="jr"><label>大小<input type="range" id="jbSize" min="40" max="440"></label><label>旋转<input type="range" id="jbAngle" min="-180" max="180"></label></div>
   <div class="jr"><button id="jbSave">导出图片</button><button class="pink" id="jbShare">发布到画廊</button></div>`,'EXPORT',()=>view(d,null,true),gallery)
   const canvas=$('jbArt'),note=$('jbNote'),size=$('jbSize'),angle=$('jbAngle'),tray=$('jbTray')
   note.value=d.note
   function record(){
    history.push(JSON.stringify(d));if(history.length>60)history.shift()
    token=random()
   }
   function update(){
    paint(canvas,d,art,selected)
    if(!d.note){
     const ctx=canvas.getContext('2d')
     ctx.font='54px KeyLCD,monospace';ctx.fillStyle=d.color>=6?'#fffd':'#38113f99';ctx.fillText('＋ 点此写字',600,590)
    }
    const g=d.gems[selected]
    size.disabled=angle.disabled=$('jbDel').disabled=$('jbCopy').disabled=!g
    size.value=g?.[3]||180;angle.value=g?.[4]||0
    $('jbUndo').disabled=!history.length
    $('jbShare').disabled=!d.gems.length
    for(const [key,field] of [['jbShapes','shape'],['jbColors','color']])Array.from($(key).children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===d[field])))
    status(g?'拖动贴钻调整位置 · '+d.gems.length+'/72':'点素材添加，素材栏可左右滑动')
   }
   function place(g){
    if(d.gems.length>=72)return status('贴钻已满 72 颗')
    record();d.gems.push(g);selected=d.gems.length-1;update()
   }
   function limit(g){
    for(const j of [1,2])g[j]=Math.round(Math.max(g[3]/2,Math.min(1200-g[3]/2,g[j])))
   }
   function textChange(){
    const str=Array.from(note.value).slice(0,16).join('')
    if(note.value!==str)note.value=str
    if(str!==d.note){record();d.note=str;update()}
   }
   function connect(field,apply,done){
    let composing=false
    field.oncompositionstart=()=>{composing=true}
    field.oncompositionend=()=>{composing=false;apply()}
    field.oninput=e=>{if(!composing&&!e.isComposing)apply()}
    field.onchange=field.onblur=apply
    field.onkeydown=e=>{
     e.stopPropagation()
     if(e.key==='Enter'&&!composing&&!e.isComposing&&e.keyCode!==229){e.preventDefault();done()}
    }
   }
   connect(note,textChange,()=>note.blur())
   function write(){
    const dialog=document.createElement('dialog')
    dialog.innerHTML='<div>写在卡片中央 · 最多 16 字</div><input type="text" aria-label="编辑文字" enterkeyhint="done" placeholder="输入一句话" autocomplete="off"><div class="jr"><button>取消</button><button class="pink">写好了</button></div>'
    root.querySelector('article').append(dialog)
    const field=dialog.querySelector('input')
    field.value=note.value
    const trim=()=>{if(Array.from(field.value).length>16)field.value=Array.from(field.value).slice(0,16).join('')}
    function save(){trim();note.value=field.value;textChange();dialog.close()}
    connect(field,trim,save)
    dialog.onclose=()=>dialog.remove()
    dialog.onkeydown=e=>e.stopPropagation()
    dialog.querySelectorAll('button').forEach((b,i)=>b.onclick=i?save:()=>dialog.close())
    dialog.showModal();field.focus();field.select()
   }
   $('jbWrite').onclick=write
   for(const [key,field,options] of [['jbShapes','shape',['心形','椭圆','矩形']],['jbColors','color',names]])options.forEach((v,i)=>{
    const b=document.createElement('button');b.ariaLabel=v
    if(field==='shape')b.textContent=v;else b.style.background=colors[i]
    b.onclick=()=>{record();d[field]=i;update()};$(key).append(b)
   })
   let group=0
   const groups=[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[25,26,27,28,29,30,31],[16,17,18,19,20,21,22,23,24]]
   function fillTray(){
    tray.replaceChildren();tray.scrollTop=0
    $('jbTab').textContent=['水钻 ›','彩钻 ›','挂件 ›'][group]
    groups[group].forEach(i=>{
     const b=document.createElement('button'),im=new Image();im.alt=labels[i];im.src=art[i].src||art[i].toDataURL()
     b.append(im);tray.append(b)
     b.onclick=()=>{const a=d.gems.length*2.4;place([i,Math.round(600+315*Math.sin(a)),Math.round(600-275*Math.cos(a)),i<4?134:234,0])}
    })
   }
   $('jbTab').onclick=()=>{group=(group+1)%3;fillTray()}
   $('jbUndo').onclick=()=>{if(history.length){Object.assign(d,JSON.parse(history.pop()));selected=-1;token=random();note.value=d.note;update()}}
   $('jbDel').onclick=()=>{record();d.gems.splice(selected,1);selected=-1;update()}
   $('jbCopy').onclick=()=>{const g=d.gems[selected].slice();g[1]+=54;g[2]+=54;limit(g);place(g)}
   for(const [el,j] of [[size,3],[angle,4]]){
    el.onpointerdown=record;el.onkeydown=record
    el.oninput=()=>{const g=d.gems[selected];g[j]=+el.value;limit(g);update()}
   }
   let drag
   function pos(e){const r=canvas.getBoundingClientRect();return [1200*(e.clientX-r.left)/r.width,1200*(e.clientY-r.top)/r.height]}
   canvas.onpointerdown=e=>{
    if(drag)return
    const [x,y]=pos(e)
    selected=d.gems.findLastIndex(g=>Math.hypot(g[1]-x,g[2]-y)<Math.max(g[3]*.52,42))
    if(selected<0&&Math.abs(x-600)<375&&Math.abs(y-590)<110){write();return}
    if(selected>=0){
     record();const g=d.gems.splice(selected,1)[0];d.gems.push(g);selected=d.gems.length-1
     drag=[g[1]-x,g[2]-y,e.pointerId];canvas.setPointerCapture(e.pointerId)
    }
    update()
   }
   canvas.onpointermove=e=>{
    if(!drag||drag[2]!==e.pointerId)return
    const [x,y]=pos(e),g=d.gems[selected];g[1]=x+drag[0];g[2]=y+drag[1];limit(g);paint(canvas,d,art,selected)
   }
   canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null
   $('jbSave').onclick=()=>view(d,null,true)
   $('jbShare').onclick=async()=>{
    if(!await ask('发布后，所有能访问这个网站的人都能看到作品和短句。请不要填写隐私信息。确认发布？'))return
    const id=epoch,key=token
    root.inert=true;status('发布中…')
    try{
     const result=await api('gallery',{token:key,design:d})
     try{localStorage.setItem('gem-'+result.id,key)}catch{}
     if(epoch===id){draft=null;gallery()}
    }catch{if(epoch===id)status('未确认发布成功，请稍后重试')}
    finally{root.inert=false}
   }
   fillTray();update()
  }
  gallery()
 }
})()
if(['#gallery','#booth'].includes(location.hash)){index=4;openItem()}
