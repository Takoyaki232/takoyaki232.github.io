let mediaKey=()=>{}
function openMedia(slot){
 const music=slot===2,root=$('media')
 const titles=music?['Carrie & Lowell','Popstar','you seem pretty sad for a girl so in love','LUX','Wishbone']:['一切善良的市民们','Slow Horses','Tiptoe','Hacks','罗斯','峡湾','可能的爱','黑球','晒后假日']
 const notes=music?["音乐是我的生活当中绝对无法割舍的一部分，我常常会将自己的感官感受和过去的事件联系在一起。", "印象极其深刻的是上次挑选室内香薰时，我用相似的味道匹配到了26年6月份的潜水员戴夫的DLC，这是非常绮丽体验——音乐也是如此。", "每次听到OR的恋女何悲，都会立刻回想到26年暑假每一个燥热难耐的，从地铁站骑行回家的傍晚，百无聊赖的蝉鸣，每次听到LUX，都会回想起26年年初常常经过的，上海南站地铁站的中转路线上拥挤的人群。我非常享受这样丰富的感官刺激挤进我的生活，它让我们的生活片段不再是按照时间顺序线性排列，而是可以用一种相同的感官刺激或情绪感受将散布在全年各个角落的生活碎片以另一种顺序串起来。给自己的生活赋上通感的修辞，是一件极浪漫的事。", "同样，优秀的音乐也会改变着我们的心情，每当点开舒肤佳的父母专，都可以快速沉静下来，细细体会每一句话背后幽微的情绪波动。每当点开Popstar或是brat，都可以快速的兴奋起来，这真是百试不厌的冬日起床后进入状态的小技巧。最令人享受的是，不为了自习，不为了清醒，不为了任何事，就是在一段小小的间隙里，点开一首听了很多遍的单曲，又觉得这首曾经没有那么出彩的歌也变得动听，或是点开一张想听很久，却一直觉得没有整理好自己的专辑，静静欣赏。", "其实去年一年听的远不止这些，但很多都是过去已经听过的专辑，或是没有这几张专辑的意义那么重大，因此只放这么几张。如果有“淇莱美”，年专会给到LUX，年歌会给到The cure。", "无论如何，感谢音乐（gxyy）"]:["影视是我另一觉得不可或缺的一部分。我曾和一部分人说过，我真的非常期望在一个阳光明媚的冬日下午，不需要赶任何的DDL，就是点开一部想看很久的电影，静静欣赏。可惜确实没有很多这样阳光明媚的下午，还好有几个勉强算得上是清朗的晚上。这些有些是电视剧，有些是电影。电视剧我很难推荐除了Hacks以外的另外两部，流人这一季确实和前几季比起来逊色不少，Tiptoe又觉得空有想要表达的东西，没有深入挖掘表现的形式。相比起来，去年的混沌少年时和All Her Fault不论是镜头语言、结构编排还是主旨表达都做得更好。Hacks是一部让我意料之外的作品，举重若轻，笑中带泪，精细而灵巧。", "今年优秀的电影就太多了，《黑球》《峡湾》《罗斯》《可能的爱》，还有其他几部想要看的还没有来得及看。《晒后假日》《一切善良的市民们》这两部是之前的电影，明媚但沉郁，搭配着舒肤佳的父母专简直是太对味了。我觉得影视作品是很好的对自我进行反思的工具吧，但是其实我看的电影也并不多。希望在未来新的一年里可以看更多优秀的作品"]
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
