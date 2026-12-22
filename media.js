let mediaKey=()=>{}
function openMedia(slot){
 const music=slot===2,root=$('media')
 const titles=music?['Carrie & Lowell','Popstar','you seem pretty sad for a girl so in love','LUX','Wishbone']:['一切善良的市民们','Slow Horses','Tiptoe','Hacks','罗斯','峡湾','可能的爱','黑球','晒后假日']
 const notes=music?[
 '音乐是我的生活当中绝对无法割舍的一部分，我常常会将自己的感官感受和过去的事件联系在一起。',
 '印象极其深刻的是上次挑选室内香薰时，我用相似的味道匹配到了26年6月份的潜水员戴夫的DLC，这是非常绮丽而浪漫的体验——音乐也是如此。',
 '每次听到OR的恋女何悲，都会立刻回想到26年暑假每一个燥热难耐的，从地铁站骑行回家的傍晚，百无聊赖的蝉鸣，每次听到LUX，都会回想起26年年初常常经过的上海南站地铁站的中转路线上拥挤的人群。',
 '同样，优秀的音乐也在改变着我的心情，每当点开舒肤佳的父母专，都可以快速让整个人静下来，体会每一句话背后幽微的情绪波动，每当点开Popstar或是brat，都可以快速的兴奋起来，这真是百试不厌的冬日起床后进入状态的小技巧。',
 '其实去年一年听的远不止这些，但很多都是过去已经听过，或是没有这几张专辑的意义那么重大。',
 '无论如何，感谢音乐（gxyy）'
 ]:[
 '这里面有些是电影，有些是电视剧。电影我大多是特意挑选一段完整的时间欣赏的，电视剧就都是碎片化的浏览了。',
 '其实去年看的剧里面只有Hacks让我会觉得尤为惊艳吧，举重若轻。',
 '电影今年确实是太精彩了，除了晒后假日和一切善良的市民们这两个是之前的电影（这两部我都强推和舒肤佳的父母专一起食用啊，实在美妙），黑球、罗斯、可能的爱、峡湾都是精彩的作品，总之如果你看到这里，非常推荐你去看。'
 ]
 let pos=0,mode='shelf',previous='shelf'
 const img=i=>`<img draggable="false" alt="${titles[i]}" src="/media${(music?7489:7498)-i}.webp">`
 const key=i=>`<button data-av="${i}" aria-pressed="${music&&pos===i}">${img(i)}</button>`
 show('media')
 root.innerHTML='<header><span id="avHead"></span><span id="avCount"></span></header><div id="avBody"></div><footer><button id="avLeft"></button><button id="avBack"></button></footer>'
 const body=$('avBody')
 pixel('avHead',music?'MUSIC':'CINEMA');pixel('avBack','BACK')
 function set(next){
  mode=next
  pixel('avLeft',mode==='notes'?(music?'DISCS':'FILMS'):'NOTES')
  pixel('avCount',mode==='notes'?'2026':mode==='shelf'&&!music?'09':('0'+(pos+1)+'/0'+titles.length))
  if(mode==='notes'){
   body.innerHTML=`<div class="avDeck"><div class="avBand">${music?'LINER NOTES':'END CREDITS'} <span>TAKOYAKI</span></div><div id="avText" tabindex="0"><div class="avRibbon">${(music?[0,1,2,3,4]:[3,8,7,4,6]).map(img).join('')}</div>${notes.map(x=>'<p>'+x+'</p>').join('')}<center>✦　2026　✦</center></div><div class="avMeter"><i></i></div></div>`
   const paper=$('avText')
   paper.onscroll=()=>body.querySelector('.avMeter i').style.width=100*(paper.clientHeight+paper.scrollTop)/paper.scrollHeight+'%'
   paper.onscroll();paper.focus({preventScroll:true})
   return
  }
  const nav=`<div class="avNav"><button aria-label="上一张">◀</button><span class="${music&&pos===2?"longTitle":""}">${titles[pos]}</span><button aria-label="下一张">▶</button></div>`
  if(mode==='zoom'){
   body.innerHTML=`<button class="avFull" aria-label="收起大图">${img(pos)}</button>${nav}`
   body.querySelector('.avFull').onclick=back
  }else if(music){
   body.innerHTML=`<div class="avDeck"><div class="avBand">CD CHANGER <span>05 DISC</span></div>
   <button class="avCase" aria-label="放大专辑封面"><i></i>${img(pos)}</button>${nav}
   <div class="avRack">${titles.map((_,i)=>key(i)).join('')}</div></div>`
   body.querySelector('.avCase').onclick=()=>set('zoom')
  }else{
   body.innerHTML=`<div class="avReel"><div class="avBand">TAKOYAKI FILM <span>35 MM</span></div>${[[0,1,2,3],[5],[4,6,7,8]].map(row=>'<div class="avStrip">'+row.map(key).join('')+'</div>').join('')}</div>`
  }
  body.querySelectorAll('[data-av]').forEach(b=>b.onclick=()=>{pos=Number(b.dataset.av);beep(780);set(music?'shelf':'zoom')})
  body.querySelectorAll('.avNav button').forEach((b,i)=>b.onclick=()=>turn(i?1:-1))
  if(mode==='shelf'){
   const note=document.createElement('button')
   note.className='avRead';note.textContent=music?'翻开内页  /  我的年度听感':'片尾手记  /  我的年度观影感想'
   note.onclick=read;body.append(note)
  }
 }
 function turn(step){pos=(pos+step+titles.length)%titles.length;beep(680);set(mode)}
 function read(){if(mode==='notes')set('shelf');else{previous=mode;set('notes')}}
 function back(){
  if(mode==='notes')return set(previous)
  if(mode==='zoom')return set('shelf')
  show('menu');select(slot);body.replaceChildren();cells[slot].focus({preventScroll:true})
 }
 $('avLeft').onclick=read;$('avBack').onclick=back
 let x
 body.onpointerdown=e=>{x=e.clientX}
 body.onpointercancel=()=>x=null
 body.onpointerup=e=>{
  if(x!=null&&Math.abs(e.clientX-x)>45&&mode!=='notes'&&(music||mode==='zoom'))turn(e.clientX<x?1:-1)
  x=null
 }
 mediaKey=e=>{
  if(e.key==='Escape')back()
  else if(mode!=='notes'&&(music||mode==='zoom')&&['ArrowLeft','ArrowRight'].includes(e.key))turn(e.key==='ArrowLeft'?-1:1)
 }
 set('shelf')
}
if(['#music','#cinema'].includes(location.hash)){index=location.hash==='#music'?2:3;openItem()}
