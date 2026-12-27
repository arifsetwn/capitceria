import {BOX,labels} from './game.js'
let c
const ink='#50294a',white='#fffdf1',red='#ff4566',gold='#ffcf41',navy='#293862'
function fill(color,w=0,line=ink){
 c.fillStyle=color;c.fill()
 if(w){c.lineWidth=w;c.strokeStyle=line;c.stroke()}
}
function oval(x,y,w,h,color,stroke=0,angle=0){
 c.beginPath();c.ellipse(x,y,w,h,angle,0,Math.PI*2);fill(color,stroke)
}
function box(x,y,w,h,r,color,stroke=0){
 c.beginPath()
 if(c.roundRect)c.roundRect(x,y,w,h,r)
 else c.rect(x,y,w,h)
 fill(color,stroke)
}
function line(points,color,width){
 c.beginPath()
 for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
 c.lineWidth=width;c.strokeStyle=color;c.stroke()
}
function gradient(y,h,...colors){
 const g=c.createLinearGradient(0,y,0,y+h)
 colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
 return g
}
function star(x,y,r,color=gold,n=5){
 c.beginPath()
 for(let i=0;i<n*2;i++){
  let a=i*Math.PI/n-Math.PI/2,d=i%2?r*.49:r
  c.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)
 }
 c.closePath();fill(color)
}
function text(str,x,y,size,color=ink,outline=0,border=ink){
 c.font=size+'px Lilita, sans-serif'
 c.textAlign='center'
 if(outline){c.strokeStyle=border;c.lineWidth=outline;c.strokeText(str,x,y)}
 c.fillStyle=color;c.fillText(str,x,y)
}
const colors=[
 ['#fff688','#ffbb25'],['#ffbf76','#f58a49'],['#fff9fa','#ffc9da'],
 ['#fffefa','#d5d6eb'],['#c4fa84','#69d68d'],['#f7bc84','#c57a58']
]
export function plush(type,x,y,s=1,angle=0,blink=false,squish=1,mood=""){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(s*squish,s)
 if(type>=6){special(type);c.restore();return}
 const [a,b]=colors[type],fur=gradient(-60,120,a,a,b)
 const rabbit=type===2,panda=type===3,cat=type===1,frog=type===4
 for(const side of [-1,1]){
  c.save();c.scale(side,1)
  if(rabbit){
   oval(33,-78,16,39,a,4,.24);oval(34,-81,8,27,'#ffa1bb',0,.24)
  }else if(cat){
   c.beginPath();c.moveTo(17,-46);c.quadraticCurveTo(56,-91,60,-67);c.lineTo(65,-12);fill(a,4)
   line([36,-48,52,-62,57,-37],'#ff9591',6)
  }else if(type===0){
   if(side===1)oval(1,-54,10,17,a,4,.6)
  }else{
   oval(43,-43,23,22,panda?navy:a,4)
   if(!panda&&!frog)oval(43,-43,13,12,'#f49382')
  }
  c.restore()
 }
 oval(0,36,46,37,fur,4)
 oval(0,44,31,23,white)
 for(const i of [-1,1]){
  oval(i*45,mood==="wiggle"?18:33,15,23,panda?navy:a,4,-i*.52)
  oval(i*32,61,19,16,panda?navy:b,4)
  if(!panda)oval(i*32,61,10,8,'#ffdfcb')
 }
 oval(0,-9,68,50,gradient(-59,100,a,a,a,b),4)
 if(cat){
  for(let i=-1;i<=1;i++)oval(i*15,-49,5,9,'#d76d3c')
  oval(0,11,29,20,white)
 }
 if(type===5)oval(0,9,26,19,'#ffe7c7')
 for(const i of [-1,1]){
  const ex=i*(frog?39:29),ey=frog?-39:-8
  if(frog)oval(ex,ey,18,18,white)
  if(panda)oval(ex,ey,18,22,navy,0,-i*.42)
  if(mood==='laugh'||mood==='wiggle')line([ex-8,ey+3,ex,ey-5,ex+8,ey+3],ink,5)
  else if(blink)line([ex-6,ey,ex+6,ey],ink,4)
  else{
   oval(ex,ey,8,11,'#341f39')
   oval(ex-2,ey-4,3.5,3.5,'white')
   oval(ex+3,ey+5,1.7,1.7,'#f1c3bd')
  }
  oval(i*44,7,11,6,'#ff909b')
  if(cat)for(let j=0;j<2;j++)line([i*54,j*9,i*74,j*15-4],ink,3)
 }
 if(!type)oval(0,6,19,10,'#ff9630',3)
 else{
  if(!frog)oval(0,0,6,4,ink)
  c.beginPath();c.moveTo(-12,6);c.quadraticCurveTo(-7,16,0,8);c.quadraticCurveTo(7,16,12,6);c.strokeStyle=ink;c.lineWidth=3;c.stroke()
 }
 if(mood==='nervous'){
  oval(0,11,7,8,ink)
  oval(48,-27,7,12,'#42dafa',2,.35)
  oval(46,-30,2,4,white)
 }
 if(mood==='laugh'){
  oval(0,11,14,10,ink);oval(0,15,8,4,red)
  star(55,-36,15)
 }
 c.setLineDash([3,5]);line([-15,-34,0,-36,15,-34],'#87456340',2);c.setLineDash([])
 if(rabbit||type===5){
  for(let i of [-1,1])oval(i*13,42,12,10,red,3,i*.35)
  oval(0,42,7,7,'#ff8091',2)
 }
 c.restore()
}
function rearFinger(x,y,s){
 line([x,y,x-9*s,y+54*s,x,y+71*s],navy,21*s)
 line([x,y,x-9*s,y+54*s,x,y+71*s],'#99add5',12*s)
 oval(x,y+71*s,8*s,10*s,gold,3)
}
function claw(x,y,closed,s=1){
 c.save();c.translate(x,y);c.scale(s,s)
 line([0,-1200,0,-20],navy,19)
 line([-3,-1200,-3,-20],'#8496b9',5)
 for(const i of [-1,1]){
  const p=[i*21,0,i*(70-closed*13),39,i*(74-closed*26),75,i*(51-closed*33),100]
  line(p,navy,24);line(p,'#9caeda',15);line(p,white,5)
  oval(p[4],75,11,11,gold,4)
  line(p.slice(4),gold,12)
 }
 box(-29,-48,58,38,12,navy)
 box(-47,-28,94,54,22,red,6)
 box(-35,-19,69,8,4,'#ff97a2')
 star(0,0,16,white)
 c.restore()
}
export function init(canvas){
 c=canvas.getContext('2d')
 c.lineJoin=c.lineCap='round'
}
function cabinet(lobby){
 box(0,0,1600,900,0,gradient(0,900,'#ff8b92',red,'#e93660'))
 box(31,32,1538,836,55,'#922753',5)
 box(43,43,1514,807,48,'#ffe8ae')
 c.save()
 box(56,57,1488,780,38,gradient(57,780,'#51cfde','#aaf2ea','#fff5ce'),5)
 c.clip()
 for(let y=80;y<800;y+=38)for(let x=50+y%76;x<1600;x+=76)oval(x,y,4,4,'#ffffff48')
 for(let i=0;i<11;i++)oval(150*i,570+Math.sin(i)*60,155,127,'#ffffff88')
 if(lobby){
  for(let i=0;i<17;i++)box(30+i*96,26,96,99,43,i%2?'#fff9dc':'#ff7887',3)
  for(let i=0;i<19;i++)star(108+i*82,179+(i*137)%380,12+i%3*6,i%2?white:gold,4)
 }else{
  box(56,303,1488,540,0,gradient(303,540,'#68c8d9','#a4ede7'))
  for(let i=0;i<4;i++)line([60,306+i*147,1540,306+i*147],'#ffffff70',4)
  for(let i=0;i<7;i++)line([245+i*180,305,15+i*260,840],'#ffffff50',4)
  box(64,148,1472,32,14,navy)
  box(70,153,1460,10,5,'#98aace')
 }
 c.restore()
 for(let i=0;i<25;i++)for(let y of [17,881])oval(80+i*60,y,7,7,'#fff7aa')
 for(let i=0;i<13;i++)for(let x of [17,1583])oval(x,83+i*61,7,7,'#fff7aa')
}
let backdrop,light=false
const sprites=new Map()
export function configure(canvas,width){
 if(backdrop)backdrop.width=0
 backdrop=null
 for(const sprite of sprites.values())sprite.width=0
 sprites.clear()
 light=width<1600
 canvas.width=width
 canvas.height=width*9/16
 init(canvas)
 c.scale(width/1600,width/1600)
}
function background(lobby){
 if(backdrop?.lobby!==lobby){
  const screen=c
  if(!backdrop)backdrop=document.createElement('canvas')
  backdrop.width=screen.canvas.width
  backdrop.height=screen.canvas.height
  backdrop.lobby=lobby
  init(backdrop)
  c.scale(backdrop.width/1600,backdrop.width/1600)
  cabinet(lobby)
  c=screen
 }
 c.drawImage(backdrop,0,0,1600,900)
}
// Only neutral poses are cached. Animated expressions keep their vector detail.
function resting(type,x,y,size){
 let sprite=sprites.get(type)
 if(!sprite){
  const screen=c
  sprite=document.createElement('canvas')
  const ratio=light?.8:1
  sprite.width=170*ratio
  sprite.height=210*ratio
  init(sprite)
  c.scale(ratio,ratio)
  plush(type,85,122)
  c=screen
  sprites.set(type,sprite)
 }
 c.drawImage(sprite,x-85*size,y-122*size,170*size,210*size)
}
export function lobby(t){
 background(true)
 c.save();box(56,57,1488,780,38,'transparent');c.clip()
 let x=788+Math.sin(t)*37,y=187+Math.cos(t*1.5)*21
 rearFinger(x,y,1.24)
 plush(2,x,y+161,1.56,Math.sin(t)*.13,t%4<.16)
 claw(x,y,1,1.24)
 c.translate(398,337);c.rotate(-.085)
 for(const [word,dy,color] of [['Capit',-3,'#ff506a'],['Ceria',140,'#ffcf31']]){
  text(word,0,dy+12,192,ink,32)
  text(word,0,dy,192,white,30)
  text(word,0,dy,192,color,12)
 }
 c.restore()
 c.save();box(56,57,1488,780,38,'transparent');c.clip()
 for(let i=0;i<10;i++)oval(100+i*99,795,110,107,['#ff9dc0','#ffd25d','#b9a1ee'][i%3],5)
 ;[[4,145,625,1.36,-.19],[5,405,613,1.49,.07],[1,715,611,1.54,.13],[0,242,757,1.86,-.12],[3,556,764,1.75,.07],[4,867,774,1.65,-.15]].forEach(([k,x,y,s,a],i)=>plush(k,x,y,s,a,(t+i*.7)%5<.15))
 c.restore()
}
const project=({x,y})=>[342+x*146,407+y*150]
export function arena(g,t){
 background(false)
 const {items,pos,training,anim}=g
 const [x,y]=project(pos)
 let cx=x,cy=207,closed=0
 const {hit,near,item,caught,slip,risk}=g.focus
 const scale=g.power?1.23:.86
 const u=anim
 if(u>=0){
  const ramp=(a,b)=>Math.max(0,Math.min(1,(u-a)/(b-a)))
  closed=ramp(.72,1)-ramp(2.5,2.7)
  cy+=(y-90-cy)*(ramp(0,.72)-ramp(1,1.74))
  cx+=(171-x)*ramp(1.74,2.5)
  cy+=263*ramp(1.74,2.5)
 }
 if(slip&&u>=1.55)closed=Math.max(0,1-(u-1.55)*6)
 rearFinger(cx,cy,scale)
 for(const v of items){
  const [a,b]=project(v)
  oval(a,b+48,68,19,'#16558140')
  if(u>=1&&((caught.includes(v)&&(!slip||u<2.08))||(!hit&&v===item&&near&&u<1.64)))continue
  const laughing=v===item&&((!hit&&near&&u>=1.64)||(slip&&u>=2.08))
  const chosen=caught.includes(v)&&!laughing
  const bounce=laughing?Math.abs(Math.sin(t*13))*12:(v.jump||0)*14
  const blink=v.sleeping||(!light&&(t+a)%7<.15)
  const size=.89+v.y*.045
  if(!chosen&&!laughing&&!bounce&&!blink&&!v.warning)resting(v.type,a,b,size)
  else plush(v.type,a,b-bounce,size,(chosen||v.warning) ? .055*Math.sin(t*24) : (v.jump||0)*.13,blink,1,laughing?'laugh':chosen?'nervous':'')
  if(v.home!=null)text(v.sleeping?'Zzz':v.warning?'!!':'★',a+44,b-49-bounce,32,gold,6)
  if(v===g.partner)plush(6,a+38,b+44,.49,.4)
  if(v===g.partner&&chosen&&u>=0)star(a,b-80,20)

  if(g.power&&chosen&&u<0)star(a,b-54,19)
 }
 if(u<0){
  if(training){
   text("Geser joystick, lalu tekan CAPIT",800,806,38,white,10)
   const [a,b]=project(items[11])
   star(a,b-84+7*Math.sin(t*5),21)
  }
  c.setLineDash([9,11]);line([x,cy+73,x,y],navy,4)
  if(hit)c.setLineDash([])
  if(g.power){
   oval(x,y,219,225,'#ffdd3619')
   c.strokeStyle=gold;c.lineWidth=5;c.stroke()
  }
  oval(x,y,75,66,'#ffffff15')
  c.lineWidth=12;c.strokeStyle=navy;c.stroke()
  c.lineWidth=7;c.strokeStyle=risk?'#ff9526':hit?'#dfff00':white;c.stroke()
  c.setLineDash([])
  if(hit)for(let i of [-1,1])star(x+i*77,y,19,gold,4)
 }
 oval(172,644,92,27,navy,6)
 if(risk&&u<0)text('Tunggu aba-aba TEKAN!',800,262,38,gold,9)
 if(slip&&u>=1.55&&u<2.08){
  const [a,b]=project(item)
  const f=(u-1.55)/.53
  const start=297+(y-297)*(.19/.74)
  plush(item.type,x+(a-x)*f,start+(b-start)*f*f,1,f*.55,true)
 }else if(hit&&u>=1&&u<(slip?1.55:3.1)){
  c.save()
  c.beginPath();c.rect(0,0,1600,u>2.5?646:900);c.clip()
  caught.forEach((v,i)=>{
   const [a,b]=project(v)
   const pull=Math.min(1,(u-1)*2)
   const dx=(i-(caught.length-1)/2)*66
   const drop=Math.max(0,u-2.65)**2*1150
   plush(v.type,a+(cx+dx-a)*pull,b+(cy+(g.power?119:90)-b)*pull+drop+(g.rescue?12*g.wait:0),caught.length>1?.71:1,Math.sin((g.rescue?t:u)*19+i)*.17,false,.83,'wiggle')
  })
  c.restore()
 }
 if(!hit&&near&&u>=1&&u<1.64)plush(item.type,x,y-60*Math.sin((u-1)*4.91),1,.13)
 box(80,646,184,136,25,red,6)
 text('HADIAH',172,736,38,white)
 claw(cx,cy,closed,scale)
 box(80,61,1440,78,28,navy)
 text(training?'Latihan':'Sisa '+g.left+' kali',282,118,50,white)
 text(training?'Bidik bintang':Math.ceil(g.time)+' dtk',800,118,52,g.time<=3?'#ff9898':gold)
 const unique=g.unique
 for(let i=0;i<3&&i<unique.length;i++)resting(unique[i],1130+i*87,100,.45)
 text(Math.min(3,unique.length)+'/3',1420,118,50,white)
 if(g.time<=3&&!training&&u<0)text(String(Math.ceil(g.time)),164,287,78,gold,10)
 if(g.power&&u<0)text('SUPER CAPIT',528,116,35,gold)
 if(g.rescue){
  const go=g.rescue==='go'
  const gap=120*Math.max(0,1-g.wait/.6)
  for(const side of [-1,1]){
   const px=cx+side*(gap+8)
   line([px,210,px,280],navy,19)
   line([px,210,px,280],go?'#a5ff62':gold,12)
  }
  text(go?'TEKAN!':'Tunggu…',800,526,84,go?'#afff76':gold,15)
 }else if(g.focus.choices&&u>=1&&u<3.1){
  box(540,380,520,244,35,white,7)
  text('Tebak isi kotak!',800,434,48)
  for(const [i,type] of g.focus.choices.entries()){
   const x=690+i*220
   c.save()
   c.filter='brightness(0.25)'
   plush(type,x,532,.76)
   c.restore()
   text(labels[type],x,606,29)
  }
 }
 if(g.notice){
  text(g.notice,800,257,g.notice.length>42?32:46,white,12)
  if(u>=3.1&&(!hit||slip)){
   plush(g.left%6,800,565,1.3,.12*Math.sin(t*7),false,1,'laugh')
   box(560,588,480,78,19,white,6)
   text(['Aku duluan dong!','Kurang dikit!','Coba lagi, yuk!','Hampir saja!'][g.left%4],800,642,41)

  }else if(g.badge&&caught.some(v=>v===g.model)){
   plush(g.model.type,800,496,1.75,.15*Math.sin(t*7))
   plush(6,866,582,.85,.32)
   text('Sandal Cinderella',800,712,54,gold,12)
  }
 }
}

function special(type){
 if(type===BOX){
  box(-49,-30,98,90,12,'#7952cb',5)
  box(-11,-30,22,90,3,gold)
  for(const side of [-1,1])oval(side*17,-49,22,12,gold,4,-side*.6)
  box(-56,-39,112,25,7,'#ff6491',5)
  oval(0,17,30,30,white,4)
  text('?',0,36,54,navy)
 }else{
  c.rotate(.42)
  for(const offset of [8,0]){
   oval(0,offset,39,65,offset?navy:gold,5)
  }
  oval(0,0,31,56,'#ffeb96')
  for(const i of [-1,1]){
   line([0,-30,i*29,-5,i*31,19],ink,17)
   line([0,-30,i*29,-5,i*31,19],red,10)
  }
  star(0,-30,11,white)
 }
}
export function albumArt(canvas,counts){
 const screen=c
 init(canvas)
 counts.forEach((count,i)=>{
  const x=140+i%4*280,y=104+Math.floor(i/4)*213
  box(x-127,y-101,254,204,24,count?'#ffedc4':'#e7e1dc')
  c.globalAlpha=count?1:.22
  plush(i,x,y,.82)
  c.globalAlpha=1
  text(labels[i]+' × '+count,x,y+90,31)
 })
 c=screen
}
