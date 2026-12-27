import {music} from './music.js'
let audio,playMusic,fallback=false
function startMusic(){
 if(!fallback)return
 try{
  if(!audio){
   audio=new AudioContext()
   playMusic=music(audio)
  }
  audio.resume().catch(()=>{})
  playMusic(true)
 }catch{}
}
import {app,send,socket} from './main.js'
let state={},pointer,origin,interval
export function start(){
 app.className='phone'
 socket.addEventListener('close',()=>audio?.close())
 app.innerHTML='<form class="card"><h1>Capit Ceria</h1>Masukkan kode di TV<input aria-label="Kode" pattern="[0-9]{6}" required inputmode="numeric" maxlength="6"><button>Hubungkan</button><small></small></form>'
 const form=app.querySelector('form')
 form.onsubmit=e=>{e.preventDefault();send({type:'join',code:form.querySelector('input').value})}
 const code=new URLSearchParams(location.search).get('code')
 if(code)send({type:'join',code})
}
function action(type,x=0,y=0){send({type,x,y,id:state.id})}
function stop(){
 if(pointer==null)return
 pointer=null
 clearInterval(interval)
 action('move')
 const knob=document.querySelector('#knob')
 if(knob)knob.style.cssText=''
}
const portrait=matchMedia('(orientation: portrait)')
function orient(){
 stop()
 app.classList.toggle('rotate',portrait.matches&&!!state.mode)
 if(portrait.matches&&(state.mode==='aim'||(state.mode==='grab'&&state.rescue)))action('pause')
}
window.onresize=orient
window.onblur=document.onvisibilitychange=stop
function controls(){
 const pad=document.querySelector('#pad'),knob=document.querySelector('#knob')
 let x=0,y=0
 pad.onpointerdown=e=>{
  if(pointer!=null)return
  pointer=e.pointerId
  pad.setPointerCapture(pointer)
  origin=e
  knob.style.left=e.clientX-pad.getBoundingClientRect().left+'px'
  knob.style.top=e.clientY-pad.getBoundingClientRect().top+'px'
  interval=setInterval(()=>action('move',x,y),50)
 }
 pad.onpointermove=e=>{
  if(pointer!==e.pointerId)return
  let dx=e.clientX-origin.clientX,dy=e.clientY-origin.clientY
  let r=Math.max(64,Math.hypot(dx,dy))
  x=dx/r;y=dy/r
  knob.style.transform='translate('+x*55+'px,'+y*55+'px)'
  action('move',x,y)
 }
 pad.onlostpointercapture=pad.onpointercancel=pad.onpointerup=e=>{if(pointer===e.pointerId)stop()}
 document.querySelector('#grab').onpointerdown=()=>{stop();action('grab')}
}
export function receive({error,state:s}){
 const enabled=s?.music
 if(enabled!==undefined){
  fallback=enabled
  playMusic?.(enabled)
  return
 }
 if(error){app.querySelector('small').textContent=error;return}
 if(!s)return
 stop()
 state=s
 const btn=(id,label)=>'<button data-action="'+id+'">'+label+'</button>'
 const album=btn('album','Album Koleksi')
 const end=btn('confirm','Akhiri sesi')
 const {mode,training,sound}=s
 const screens={
 practice:'Latihan selesai'+btn('retry','Ulangi latihan')+btn('skip','Mulai Arcade'),
 ready:'Capit Ceria · Arcade'+btn('start','Mulai')+album,
 album:'Lihat album di TV'+btn('back','Kembali'),
 next:'Giliran berikutnya'+btn('next','Lanjut')+album+end,
 result:s.message+btn('again','Main lagi')+album+end,
 pause:'Jeda'+btn('resume','Lanjut')+btn('sound','Suara '+(sound?'aktif':'mati'))+album+end,
 confirm:'Akhiri sesi?'+btn('cancel','Batal')+btn('end','Akhiri sesi'),
 grab:'Lihat TV…'
 }
 app.innerHTML=mode==='aim'?'<header>● Terhubung '+(training?btn('skip','Lewati latihan'):'')+btn('pause','Jeda')+'</header><div id="pad"><div id="knob"></div></div><button id="grab">CAPIT</button>':'<section class="card menu">'+screens[mode].replace('<button','<div class="actions"><button')+(mode==='grab'?'':'</div>')+'</section>'
 if(mode==='grab'&&s.rescue){
  const go=s.rescue==='go'
  app.innerHTML='<header>Arcade '+btn('pause','Jeda')+'</header><strong class="cue">'+(go?'TEKAN!':'Tunggu…')+'</strong><button id="grab" class="tighten '+(go?'go':'')+'">KENCANGKAN</button>'
  document.querySelector('#grab').onpointerdown=()=>action('tighten')
  if(go)navigator.vibrate?.(60)
 }
 if(mode==='aim'){
  controls()
  if(s.power)document.querySelector('#grab').classList.add('super')
 }
 orient()
 if(['next','result'].includes(mode))navigator.vibrate?.(70)
 app.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>{
  if(['start','resume','again','next'].includes(b.dataset.action))startMusic()
  if(b.dataset.action==='start'&&app.requestFullscreen){
   app.requestFullscreen().then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{})
  }
  action(b.dataset.action)
 })
}
