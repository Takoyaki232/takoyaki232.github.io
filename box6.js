const mailServer='https://takoyaki-2026.keyzhu098.workers.dev',api=async(op,data)=>{
const res=await fetch(mailServer+'/api/'+op,{signal:AbortSignal.timeout(8000),...(data?{method:'POST',headers:{'Content-Type':'application/json','X-Key-Mail':'2026'},body:JSON.stringify(data)}:{cache:'no-store'})})
if(!res.ok)throw Error('request failed')
return res.json()}
let publicKey,mailUnavailable=false
const receipts=()=>JSON.parse(localStorage.getItem('my-receipts')||'[]')
function createReceipt(){
let entry={id:Array.from(crypto.getRandomValues(new Uint8Array(24)),x=>x.toString(16).padStart(2,'0')).join(''),secret:b64(crypto.getRandomValues(new Uint8Array(32)))}
localStorage.setItem('my-receipts',JSON.stringify([...receipts(),entry]))
return entry}
const decode64=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0))
async function checkAnswers(open=false){
try{
let all=receipts(),out=[]
for(let i=0;i<all.length;i+=40){
let rows=await api('check',all.slice(i,i+40).map(x=>x.id))
for(let row of rows){
let secret=all.find(x=>x.id===row.ticket).secret,buf=decode64(row.answer)
let key=await crypto.subtle.importKey('raw',decode64(secret),'AES-GCM',false,['decrypt'])
let msg=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},key,buf.slice(12)))
out.push({...row,msg})}}
out.sort((a,b)=>b.at-a.at)
if(!out.length)return
if(!open&&$('sms').hidden&&out[0].at>Number(localStorage.lastSeen||0)){read=false;badge()}
if(open){
localStorage.lastSeen=out[0].at;$('answers').replaceChildren()
for(let row of out){let div=document.createElement('div'),time=document.createElement('time');time.textContent='Takoyaki 的回复 · '+new Date(row.at).toLocaleDateString();div.append(time,row.msg);$('answers').append(div)}
$('answers').parentElement.scrollTop=0}
}catch{if(open)$('answers').textContent='回复暂时加载失败，请稍后重新打开。'}}
api('config').then(info=>{publicKey=info.key;if(location.hash==='#messages'){select(5);mail()}else checkAnswers()}).catch(()=>{mailUnavailable=true;if(location.hash==='#messages')mail()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkAnswers(!$('sms').hidden&&!editing)})
