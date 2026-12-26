import {music} from './music.js'
import {modes,lowMemory,resolution} from './quality.js'
import {app,send} from './main.js'
import {board,move,names,labels,populate,hop,aim,award,lockGrip} from './game.js'
import {configure,lobby,arena,albumArt} from './art.js'
const g={mode:'lobby',id:0,sound:true,training:true}
const albumKey='capit.album.v1'
g.album=labels.map(()=>0)
try{
 const data=JSON.parse(localStorage.getItem(albumKey))
 if(Array.isArray(data)&&data.length===labels.length&&data.every(n=>Number.isSafeInteger(n)&&n>=0))g.album=data
}catch{g.temporary=true}
let beforeAlbum
let panel,stick,beforeConfirm,clock=performance.now(),audio,motor
function tone(freq,duration=.12){
 if(!g.sound||!audio||audio.state!=='running')return
 const osc=audio.createOscillator(),gain=audio.createGain()
 osc.frequency.value=freq
 gain.gain.value=.12
 gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration)
 osc.connect(gain).connect(audio.destination)
 osc.start();osc.stop(audio.currentTime+duration)
}
let playMusic
function updateAudio(){
 const enabled=g.sound&&!document.hidden
 playMusic?.(enabled)
 const fallback=enabled&&audio?.state!=='running'
 document.querySelector('#sound').textContent=g.sound?'Suara aktif':'Suara mati'
 if(g.mode!=='lobby')send({music:fallback})
}
function unlock(){
 if(g.sound&&audio?.state==='suspended')audio.resume().catch(()=>{})
}
function sound(){
 g.sound=!g.sound
 unlock()
 updateAudio()
 if(g.mode==='pause')sync()
}
const qualityKey='capit.quality'
let quality='Auto',limited=lowMemory(navigator),width,canvas
let pending=0,dirty=true,deadline=0,sampleStart=0,frames=0
try{
 const saved=localStorage.getItem(qualityKey)
 if(modes.includes(saved))quality=saved
}catch{}
function wake(){
 dirty=true
 deadline=sampleStart=frames=0
 if(!pending&&!document.hidden)pending=requestAnimationFrame(frame)
}
function applyQuality(){
 const next=resolution(quality,limited)
 if(width!==next){
  width=next
  configure(canvas,width)
 }
 document.querySelector('#quality').textContent=quality==='Auto'?'Auto · '+(limited?'Ringan':'Penuh'):quality
 wake()
}
function cycleQuality(){
 quality=modes[(modes.indexOf(quality)+1)%modes.length]
 try{localStorage.setItem(qualityKey,quality)}catch{}
 applyQuality()
}
export function start(){
 app.className='tv'
 app.innerHTML='<canvas></canvas><div id="panel"></div><nav><button id="sound">Suara mati</button><button id="quality" title="Kualitas grafis"></button><button id="exit" hidden>Keluar</button></nav>'
 canvas=app.querySelector('canvas')
 document.querySelector('#quality').onclick=cycleQuality
 applyQuality()
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
   cancelAnimationFrame(pending)
   pending=0
   if(g.mode==='aim')show('pause')
  }else{clock=performance.now();wake()}
 })
 document.fonts.ready.then(wake)
 panel=document.querySelector('#panel')
 document.querySelector('#sound').onclick=sound
 try{
  audio=new AudioContext()
  playMusic=music(audio)
  audio.onstatechange=updateAudio
  unlock()
 }catch{}
 updateAudio()
 for(const event of ['keydown','pointerdown','touchend'])window.addEventListener(event,unlock)
 document.addEventListener('visibilitychange',updateAudio)
 document.querySelector('#exit').onclick=()=>input({type:'confirm'})
 window.onkeydown=e=>{
  const buttons=[...app.querySelectorAll('button:not([hidden])')]
  if(e.key.startsWith('Arrow')){
   e.preventDefault()
   const dir=['ArrowUp','ArrowLeft'].includes(e.key)?-1:1
   buttons[(buttons.indexOf(document.activeElement)+dir+buttons.length)%buttons.length].focus()
  }
  if(e.key==='Enter'&&document.activeElement===document.body)buttons[0]?.focus()
  if(['Escape','Backspace','GoBack'].includes(e.key)||e.keyCode===10009){
   e.preventDefault();input({type:g.mode==='confirm'?'cancel':'confirm'})
  }
 }
 send({type:'tv'})
}
function reset(){
 Object.assign(g,{items:g.training?board():populate(board()),sandals:0,left:6,prizes:[],unique:[],message:''})
 prepare()
}
function prepare(){
 Object.assign(g,{power:g.left===3,pos:{x:3.95,y:1},time:15,anim:-1,notice:''})
}
function sync(){
 const {mode,id,training,sound,message}=g
 send({mode,id,training,sound,message,power:g.power})
}
function show(mode){
 g.mode=mode;g.id++;stick=null
 clock=performance.now()
 wake()
 document.querySelector('#quality').hidden=['aim','grab','album','confirm'].includes(mode)
 sync()
 const exit=document.querySelector('#exit')
 exit.hidden=['grab','confirm','album'].includes(mode)
 const score=new Set(g.prizes).size
 const screens={
  ready:'HP tersambung|Ambil 3 jenis boneka dalam 6 kali capit.<br>Kotak berisi boneka kejutan. Awas sandal!',
  next:'Giliran berikutnya|'+(g.power?'Super Capit! Ambil hingga 3 sekaligus.<br>':'')+score+' jenis terkumpul · '+g.left+' kesempatan lagi',
  pause:'Jeda|Tekan Lanjut di HP untuk bermain.',
  confirm:'Akhiri sesi?|<button id="cancel">Batal</button> <button id="end">Akhiri sesi</button>',
  result:g.message+'|'+g.prizes.length+' boneka · '+g.sandals+' sandal · '+score+' jenis<br>'+g.prizes.map(i=>names[i]).join(' · ')
 }
 panel.innerHTML=screens[mode]?'<section class="card"><h1>'+screens[mode].replace('|','</h1>')+(mode==='ready'?'<br>Tekan Mulai di HP.':'')+'</section>':''
 if(mode==='album'){
  panel.innerHTML='<section class="card album"><h1>Album Koleksi · '+g.album.filter(Boolean).length+'/8</h1><canvas width="1120" height="430"></canvas><small>'+(g.temporary?'Tersimpan sementara':'Tersimpan di browser TV ini')+'</small> <button id="back">Kembali</button></section>'
  albumArt(panel.querySelector('canvas'),g.album)
  document.querySelector('#back').onclick=()=>input({type:'back'})
  document.querySelector('#back').focus()
 }
 if(mode==='confirm'){
  for(const type of ['cancel','end'])document.getElementById(type).onclick=()=>input({type})
  document.querySelector('#cancel').focus()
 }
}
function input({type,x,y}){
 const m=g.mode
 if(m==='lobby')return
 if(type==='sound')return sound()
 if(m==='album'){
  if(type==='back'||type==='confirm')show(beforeAlbum)
  return
 }
 if(type==='album'&&['ready','pause','next','result'].includes(m)){
  beforeAlbum=m;return show('album')
 }
 if(type==='confirm'&&!['grab','confirm'].includes(m)){beforeConfirm=m;return show('confirm')}
 if(m==='confirm'){
  if(type==='cancel')show(beforeConfirm)
  if(type==='end')location.reload()
 }else if(m==='ready'&&type==='start')show('aim')
 else if(m==='result'&&type==='again'){reset();show('aim')}
 else if(m==='next'&&type==='next'){prepare();show('aim')}
 else if(m==='pause'&&type==='resume')show('aim')
 else if(m==='aim'){
  if(type==='move'&&Number.isFinite(x)&&Number.isFinite(y)&&Math.hypot(x,y)<=1.001)stick={x,y,at:performance.now()}
  if(type==='pause')show('pause')
  if(type==='skip'&&g.training){g.training=false;reset();show('aim')}
  if(type==='grab'){
   g.focus=lockGrip(g)
   if(!g.training)g.left--
   g.anim=0;g.notice='';show('grab')
  }
 }
}
export function receive(m){
 if(m.code&&g.mode==='lobby'){
  panel.innerHTML='<section class="ticket"><h1>Pindai untuk main</h1>Gunakan kamera HP<img alt="QR untuk menyambungkan HP"><div>atau buka <b></b></div><strong></strong></section>'
  panel.querySelector('img').src=m.qr
  panel.querySelector('b').textContent=m.url.split('//')[1]
  panel.querySelector('strong').textContent=m.code
 }
 if(m.joined){reset();show('ready');updateAudio()}
 if(m.input?.id===g.id)input(m.input)
 if(m.left)location.reload()
}
function advance(dt){
 const old=g.anim
 g.anim+=dt
 const {hit}=g.focus
 if(old<.8&&g.anim>=.8)tone(170)
 if(g.focus.slip&&old<1.55&&g.anim>=1.55){
  tone(520,.18);setTimeout(()=>tone(310,.25),110)
 }
 if(old<3.1&&g.anim>=3.1){
  g.notice=award(g)
  g.unique=[...new Set(g.prizes)]
  if(hit&&!g.focus.slip){
   if(!g.training){
    try{localStorage.setItem(albumKey,JSON.stringify(g.album))}
    catch{g.temporary=true}
   }
   tone(880,.5);setTimeout(()=>tone(1320,.55),140)
  }else tone(220,.35)
 }
 if(g.anim>=4.55){
  if(g.training){g.training=false;reset();show('aim')}
  else if(!g.left){
   g.message=new Set(g.prizes).size>=3?'Misi berhasil!':'Coba lagi, yuk!'
   show('result')
  }else{prepare();show('next')}
 }
}
function frame(now){
 pending=0
 if(document.hidden||!canvas.isConnected)return
 const active=g.mode==='aim'||g.mode==='grab'
 const animated=active||g.mode==='lobby'
 if(animated)pending=requestAnimationFrame(frame)
 if(!dirty&&(!animated||now+1<deadline))return
 dirty=false
 const period=g.mode==='lobby'?1000/20:width<1600?1000/30:0
 deadline=period?Math.max(now,Math.min(now+period,(deadline||now)+period)):0
 // Fall back once per page when sustained full-quality rendering misses 30 fps.
 if(active&&quality==='Auto'&&!limited){
  if(!sampleStart)sampleStart=now
  else frames++
  if(now-sampleStart>=3000){
   if(frames*1000/(now-sampleStart)<29){
    limited=true
    applyQuality()
   }
   sampleStart=frames=0
  }
 }
 const dt=Math.max(0,(now-clock)/1000)
 clock=now
 if(g.mode==='lobby')lobby(now/1000)
 else{
  if(g.mode==='aim'){
   if(stick&&now-stick.at<250){
    move(g.pos,stick,Math.min(dt,.1))
    if(Math.hypot(stick.x,stick.y)>.1&&(!motor||now-motor>125)){tone(115,.14);motor=now}
   }
   if(!g.training){
    const prev=Math.ceil(g.time)
    g.time=Math.max(0,g.time-dt)
    if(Math.ceil(g.time)<prev&&g.time<=3)tone(540)
    hop(g.items,15-g.time,g.pos)
    if(!g.time)input({type:'grab'})
   }
  }else if(g.mode==='grab')advance(dt)
  if(g.anim<0)g.focus=aim(g)
  arena(g,now/1000)
 }
}
