const cells=Array.from($('grid').children)
cells.forEach((b,i)=>{
 let im=new Image();im.alt='';im.src='/foil'+i+'.webp';b.append(im)
 let bg=new Image();bg.src=screens[i]
})
const ringtoneScore=[[5.27, 66], [5.47, 66], [5.65, 69], [6.34, 71], [6.74, 69], [7.1, 68], [7.29, 69], [7.8, 71], [8.19, 69], [8.54, 68], [8.73, 69], [9.12, 68], [9.53, 68], [9.79, 69], [10.02, 68], [10.43, 0], [10.68, 66], [11.04, 66], [11.45, 68], [11.8, 69], [12.15, 71], [12.61, 69], [12.98, 68], [13.23, 69], [13.61, 71], [13.87, 73], [14.13, 69], [14.46, 68], [14.68, 69], [15.06, 71], [15.6, 68], [16.04, 69], [16.56, 69], [16.98, 0], [17.21, 68], [17.51, 69], [17.97, 71], [18.53, 69], [18.87, 68], [19.07, 69], [19.55, 71], [19.98, 69], [20.37, 68], [20.57, 69], [20.86, 68], [21.41, 68], [21.72, 68], [22.01, 66], [22.42, 61], [22.87, 0], [23.02, 66], [23.21, 68], [23.46, 69], [23.82, 71], [24.25, 69], [24.52, 68], [24.87, 69], [25.17, 71], [25.4, 73], [25.8, 69], [26.17, 68], [26.42, 69], [26.92, 0], [27.38, 73], [27.79, 74], [28.15, 74], [28.81, 73], [28.95, 71], [29.54, 69], [30.0, 68], [30.24, 69], [30.66, 68], [30.95, 69], [31.5, 68], [31.82, 66], [32.04, 71], [32.48, 66], [32.78, 68], [33.36, 69], [33.81, 0], [34.02, 74], [34.78, 71], [35.29, 69], [35.66, 71], [35.89, 69], [36.19, 73], [36.43, 71], [36.79, 69], [37.01, 71], [37.34, 69], [37.87, 71], [38.17, 69], [38.56, 68], [39.18, 69], [39.56, 68], [39.89, 69], [40.53, 69], [41.14, 0]]
const coverPage=$('cover'), signal=$('soundState')
let exited=location.hash==='#messages', firstTap=false, loopNode, analyser, meter, lastSignal=0
function renderRing(ctx){
 const r=44100,buffer=ctx.createBuffer(1,Math.round(35.87*r),r),y=buffer.getChannelData(0)
 for(let j=0;j<ringtoneScore.length-1;j++){
  const [s,n]=ringtoneScore[j],e=ringtoneScore[j+1][0]
  if(!n)continue
  const f=440*2**((n+12-69)/12),d=Math.min(.61,(e-s)*.83),i=Math.round((s-5.27)*r)
  const cycle=new Float32Array(4096)
  for(let k=1;k<16&&f*k<15900;k+=2)for(let q=0;q<4096;q++)cycle[q]+=Math.sin(2*Math.PI*k*q/4096)/k
  for(let q=0;q<d*r;q++){
   const t=q/r
   y[i+q]=cycle[Math.round(t*f*4096)&4095]*Math.min(1,t/.002,(d-t)/.014)*(.33*Math.exp(-29*t)+.67*Math.exp(-2.7*t))*13600/32768
  }
 }
 return buffer
}
function startCover(){
 if(coverPage.dataset.power==="off"||exited||coverPage.hidden||document.hidden)return
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)()
  if(audio.state!=='running')audio.resume().catch(()=>{})
  if(loopNode)return
  const src=audio.createBufferSource()
  src.buffer=renderRing(audio);src.loop=true
  analyser=audio.createAnalyser();analyser.fftSize=2048
  src.connect(analyser);analyser.connect(audio.destination)
  src.start();loopNode=src
  const samples=new Float32Array(2048)
  meter=setInterval(()=>{
   analyser.getFloatTimeDomainData(samples)
   const level=samples.reduce((a,b)=>Math.max(a,Math.abs(b)),0)
   if(level>.01)lastSignal=performance.now()
   const live=lastSignal&&performance.now()-lastSignal<900
   signal.dataset.level=live?Math.min(4,1+Math.floor(level*10)):0
   const label=live?'封面音乐播放中，轻触进入':'轻触开启声音'
   if(coverPage.getAttribute('aria-label')!==label)coverPage.setAttribute('aria-label',label)
  },75)
 }catch(err){console.warn('Cover audio',err)}
}
function holdForSound(){
 if(coverPage.dataset.power!=="off")return coverPage.dataset.power==="booting"
 coverPage.dataset.power="booting"
 startCover()
 setTimeout(()=>{coverPage.dataset.power="on"},750)
 return true
}
function suspendCover(){
 clearInterval(meter);lastSignal=0;signal.dataset.level=0;firstTap=false
 if(loopNode){loopNode.stop();loopNode.disconnect();analyser.disconnect();loopNode=null}
}
function stopCover(){exited=true;suspendCover()}
document.addEventListener('visibilitychange',()=>document.hidden?suspendCover():startCover())
window.addEventListener('pageshow',startCover)
window.addEventListener('pagehide',suspendCover)
document.addEventListener('WeixinJSBridgeReady',startCover)
startCover()
pixel('pressKey','PRESS ANY KEY TO START')
$('binStatus').src=$('status').src
$('bin').style.background=getComputedStyle($('sms')).background
for(const [id,t] of Object.entries({binTitle:'RECYCLE BIN',binTotal:'02',binOpen:'OPEN',binBack:'BACK',warningTitle:'TAKOYAKI OS'}))pixel(id,t)
let attempts=0,choice=0
const items=[$('exe'),$('txt')]
function chooseFile(i){
 choice=i
 items.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
}
function openBin(){
 show('bin');chooseFile(0);$('exe').focus()
}
const designNotes=`其实本质是先确定了酸性千禧年这个视觉风格，在可画上面不断浏览这一类素材，最终确定下来了整个设计的灵感。

当然，作为06年出生的我，并没有真正亲历过何谓千禧，但是我觉得这才是这一次年终总结设计的不一样的地方。

我会在部分地方特意添加一些明显不是千禧风的设计，比如说封面镭射感的2026，比如九宫格功能界面里九个功能图标的设计，其实都是在千禧风里面绝对不会出现的设计。

因为我本身就不是要再现千禧，而是利用千禧风的艺术风格加上自己的设计与想象。对于这些我觉得不会出现在千禧年代的设计，我都做了阴影，这样不会产生过强的冲突感。

对于整个年度总结的设计，我觉得既然是呈现给大家看的，所以在很多地方的设计更倾向于推荐与展示，而不是面向我自己的整理与总结，尤其是在专辑和影视这两个板块。

还有就是对于Gallery这一部分贴钻的设计，还是想要给大家的表达欲一些空间，加上整个制作过程中产生了很多素材可以复用，所以诞生了一个这样的设计。

很高兴你可以看到这里，在这里留一个小彩蛋吧，真的有人能听出来一开始的背景音乐是哪首歌吗（）

P.S. 回收站里的另外那个文件好像是可以打开来的

P.P.S. 这个手机好像还能关机`
function readFile(i){
 chooseFile(i)
 if(!i&&++attempts<3){
  beep(320)
  $('warningText').textContent=attempts===1?'这么无聊的内容你也要看吗？':'我都说了很无聊了'
  $('binShade').hidden=false
  $('directory').inert=$('binBack').parentElement.inert=true
  $('binX').focus()
  return
 }
 beep(840)
 $('directory').hidden=true
 $('openedFile').hidden=false
 $('fileName').textContent=items[i].textContent.trim()
 $('fileText').textContent=i?designNotes:'原来你也是和我一样无聊的人！'
 $('binOpen').style.visibility='hidden'
 const paper=$('fileText')
 paper.tabIndex=i?0:-1
 paper.scrollTop=0
 $('openedFile').scrollTop=0
 ;(i?paper:$('binBack')).focus({preventScroll:true})
}
items.forEach((el,i)=>el.onclick=()=>readFile(i))
$('binX').onclick=()=>{
 $('binShade').hidden=true
 $('directory').inert=$('binBack').parentElement.inert=false
 $('exe').focus();beep(600)
}
$('binOpen').onclick=()=>readFile(choice)
$('binBack').onclick=()=>{
 if(!$('binShade').hidden)return
 if(!$('openedFile').hidden){
  $('directory').hidden=false;$('openedFile').hidden=true
  $('binOpen').style.visibility='';items[choice].focus();beep()
 }else{show('menu');select(7);cells[7].focus()}
}
function binKey(e){
 if(!$('binShade').hidden){
  if(e.key==='Tab'||e.key==='Escape'){e.preventDefault();$('binX').focus()}
  return
 }
 if(e.key==='Escape')return $('binBack').click()
 if(!$('directory').hidden&&['ArrowUp','ArrowDown'].includes(e.key)){
  e.preventDefault();chooseFile(1-choice);items[choice].focus();beep()
 }
}

const settingsPane=$('utilities'), powerInput=$('powerLevel')
settingsPane.style.background=getComputedStyle($('sms')).background
$('utilStatus').src=$('status').src
pixel('utilBack','BACK')
pixel('osLogo','TAKOYAKI OS')
for(const [year,month] of [[2026,12],[2027,1]]){
 const calendar=document.createElement('div'), caption=document.createElement('div')
 calendar.className='month'
 caption.className='monthName'
 pixel(caption,year+' / '+String(month).padStart(2,'0'))
 calendar.append(caption)
 const grid=document.createElement('div')
 grid.className='dateGrid'
 const first=new Date(Date.UTC(year,month-1,1)).getUTCDay()
 const days=new Date(Date.UTC(year,month,0)).getUTCDate()
 for(const text of [...'日一二三四五六',...Array(first).fill(''),...Array.from({length:days},(_,i)=>String(i+1))]){
  const day=document.createElement('span')
  day.textContent=text
  grid.append(day)
 }
 calendar.append(grid);$('months').append(calendar)
}
function utilitiesView(i){
 const calendar=i===6
 show('utilities')
 $('months').hidden=!calendar
 $('about').hidden=calendar
 pixel('utilTitle',calendar?'CALENDAR':'SETTINGS')
 pixel('utilCode',calendar?'1-7':'1-9')
 $('utilBack').focus({preventScroll:true})
}
$('utilBack').onclick=()=>{
 if(!$('shutdown').hidden)return
 show('menu');select(index);cells[index].focus({preventScroll:true})
}
for(let j=0;j<10;j++)$('blocks').append(document.createElement('i'))
powerInput.value=100
powerInput.oninput=()=>{
 const level=Number(powerInput.value)
 $('percent').textContent=level+'%'
 powerInput.setAttribute('aria-valuetext',level+'%')
 Array.from($('blocks').children).forEach((el,i)=>el.style.opacity=level>i*10?'1':'.09')
 $('blocks').style.color=level<=20?'#bd1556':''
 if(level===0){
  $('shutdown').hidden=false
  document.querySelector('main').inert=true
  stopCover()
  if(audio)audio.suspend().catch(()=>{})
 }
}

const travelRoll=[
 ['徐州','手绘合照','徐州的烧烤真的好好吃啊大家都去吃，唯一的缺憾就是没有在下雨的那个早上打麻将啊啊啊啊'],
 ['盐城','晚霞下的六个背影','完全公路片！Safari那天最后的景色实在是太惊艳了！同时也是弥补了徐州没有狠狠打麻将（）'],
 ['高邮','落日与帆船','高邮有两个鸭蛋……'],
 ['上海 · colorwalk','紫色四格拼图','其实完全就是随便往哪里一坐就能聊上一整天的两个人'],
 ['交大','月光下的花枝','其实校园里面也真的很美啊']
]
const achievements=[
 ['实习','通勤路上，晨光和影子','暑期每天早上通勤的时候都觉得这个从东方明珠反射过来的光很神圣，今年也做了不少的实习工作，感谢每一位照顾过我的带教或是同事，感谢历城二中（）'],
 ['竞赛','美的集团研究报告封面','这部分应该是去年一整年让我短时间内投入最多精力的一个项目了，确实也在整个准备的过程中见证到了一些进步吧，还是蛮感动的。也特别鸣谢我的队友们还有去年一整年的各类小组作业合作过的成员们！！！'],
 ['学生工作','青春安泰年度宣传工作与运营复盘','宣传部是一个特别温馨的学工部门，非常怀念和大家一起工作的日子！希望宣传部越来越好！加油！']
]
function currentRoll(){return index===1?achievements:travelRoll}
function renderAlbum(){
 const roll=currentRoll(),award=roll===achievements,prefix=award?'/award':'/roll'
 $('panel').classList.toggle('achievement',award)
 beep(940)
 const nextIndex=(page+1)%roll.length
 const [place,alt,note]=roll[page],src=prefix+(page+1)+'.webp'
 pixel('count','0'+(page+1)+'/0'+roll.length)
 pixel('trip',award?'ACHIEVEMENT':'TRAVEL')
 $('card').innerHTML=`<b>${place}<small>2026 / ROLL 0${page+1}</small></b>
 <button id="shot" style="--photo:url(${src})"><span></span><img hidden alt="${alt}" fetchpriority="high" src="${src}"><canvas hidden width="1120" height="1120"></canvas></button>
 <div id="rollBar"><button id="previousShot" aria-label="上一张">◀</button><span id="rollHint"></span><button id="nextShot" aria-label="下一张">▶</button></div>`
 const shot=$('shot'),img=shot.querySelector('img'),canvas=shot.querySelector('canvas'),ctx=canvas.getContext('2d')
 const tiles=Array.from({length:3136},(_,i)=>i)
 for(let i=tiles.length-1;i;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[tiles[i],tiles[j]]=[tiles[j],tiles[i]]
 }
 let showing=false,frame=0,startX
 function label(){
  $('rollHint').textContent=showing?'再点一下看照片':'点击照片查看留言'
  shot.ariaLabel=showing?note+'，点击返回照片':place+'，'+alt+'，点击查看留言'
 }
 const message=shot.querySelector('span'),hint=$('rollHint')
 let ready=false,failed=false
 hint.textContent='照片读取中…'
 shot.ariaLabel=place+'，照片读取中'
 async function loadShot(){
  try{
   await img.decode()
   if(!shot.isConnected)return
   canvas.height=56*Math.round(20*img.naturalHeight/img.naturalWidth)
   img.hidden=false
   ready=true
   label()
   const nextImage=new Image()
   nextImage.fetchPriority='low'
   nextImage.src=prefix+(nextIndex+1)+'.webp'
  }catch{
   failed=true
   hint.textContent='点击重试'
   shot.ariaLabel=place+'，照片读取失败，点击重试'
  }
 }
 loadShot()
 shot.onclick=()=>{
  if(failed){renderAlbum();return}
  if(frame||!ready)return
  beep(720)
  showing=!showing
  label()
  if(showing){ctx.drawImage(img,0,0,1120,canvas.height);message.textContent=note}
  canvas.hidden=false
  img.hidden=true
  let cursor=0
  const start=performance.now()
  function tick(now){
   if(!shot.isConnected)return
   const limit=matchMedia('(prefers-reduced-motion: reduce)').matches?3136:Math.min(3136,Math.floor((now-start)*3136/680))
   while(cursor<limit){
    const tile=tiles[showing?cursor:3135-cursor],x=tile%56,y=Math.floor(tile/56),s=img.naturalWidth/56,h=img.naturalHeight/56,d=canvas.height/56
    if(showing)ctx.clearRect(x*20,y*d,20,d)
    else ctx.drawImage(img,x*s,y*h,s,h,x*20,y*d,20,d)
    cursor++
   }
   if(cursor<3136)frame=requestAnimationFrame(tick)
   else{frame=0;canvas.hidden=true;img.hidden=showing;if(!showing)message.textContent=''}
  }
  frame=requestAnimationFrame(tick)
 }
 $('previousShot').onclick=()=>{page=(page+roll.length-1)%roll.length;renderAlbum()}
 $('nextShot').onclick=()=>$('next').click()
 shot.onpointerdown=e=>{startX=e.clientX}
 shot.onpointerup=e=>{
  const dx=e.clientX-startX
  if(Math.abs(dx)>50)$(dx>0?'previousShot':'nextShot').click()
 }
}
if(location.hash==='#travel')openItem()

if(location.hash==='#achievement'){index=1;openItem()}

if(location.hash==='#design'){index=7;openBin();readFile(1)}
