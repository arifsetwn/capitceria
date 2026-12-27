export const names=['Bebek','Kucing','Kelinci','Panda','Katak','Beruang']
const columns=8, rows=3
export function board(){
 const types=Array.from({length:columns*rows},(_,i)=>i%names.length)
 for(let i=types.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[types[i],types[j]]=[types[j],types[i]]
 }
 return types.map((type,i)=>({type,x:i%columns+(Math.floor(i/columns)%2)*.45,y:Math.floor(i/columns)}))
}
export function target(items,x,y){
 let d=Infinity,item
 for(const t of items){
  const distance=Math.hypot(x-t.x,y-t.y)
  if(distance<d){item=t;d=distance}
 }
 return {item,hit:d<=.32000001,near:d<=.60000001}
}
export function move(pos,stick,dt){
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n))
 pos.x=clamp(pos.x+stick.x*dt*2.8,-1.12,columns-.22)
 pos.y=clamp(pos.y+stick.y*dt*.85,-.22,2.22)
}

export const SANDAL=6, BOX=7
export const labels=[...names,'Sandal','Mystery Box']
export function populate(items,random=Math.random){
 for(const type of [SANDAL,BOX]){
  const options=items.filter((v,i)=>v.type<6&&i!==11)
  const swap=options[Math.floor(random()*options.length)]
  items.push({x:type===BOX?-1:-.95,y:type===BOX?0:1,type:swap.type})
  swap.type=type
 }
 const runners=items.filter((v,i)=>i!==11&&i!==12&&v.type<6&&v.x>=0)
 const runner=runners[Math.floor(random()*runners.length)]
 runner.home=runner.x
 return items
}
export function hop(items,elapsed){
 const v=items.find(t=>t.home!=null)
 if(!v)return
 const phase=elapsed%3
 v.sleeping=phase<1.7
 v.warning=phase>=1.7&&phase<2.2
 v.jump=phase<2.2?0:Math.sin((phase-2.2)*Math.PI/.8)
 v.x=v.home+.42*v.jump*(Math.floor(elapsed/3)%2?-1:1)
}
export function aim(g){
 const {x,y}=g.pos
 const focus=target(g.items,x,y)
 const caught=focus.hit?[focus.item]:[]
 if(g.power&&focus.hit){
  const distance=v=>Math.hypot(v.x-x,v.y-y)
  caught.push(...g.items.filter(v=>v!==focus.item&&distance(v)<=1.5)
   .sort((a,b)=>distance(a)-distance(b)).slice(0,1))
 }
 const offset=focus.hit?Math.hypot(focus.item.x-x,focus.item.y-y):0
 const risk=!g.power&&focus.hit&&focus.item.type<6&&offset>.08000001
 return {...focus,caught,risk}
}
export function lockGrip(g,random=Math.random){
 const focus=aim(g)
 if(focus.caught.some(v=>v.type===BOX)){
  focus.prize=Math.floor(random()*6)
  const fake=(focus.prize+1+Math.floor(random()*5))%6
  focus.choices=random()<.5?[fake,focus.prize]:[focus.prize,fake]
 }
 return focus
}
export function rescueResult(seconds){
 return seconds<.6?'early':seconds<1.6?'saved':'late'
}
export function finishTurn(g){
 const won=!g.focus.slip&&g.focus.caught.some(v=>v.type!==SANDAL)
 g.misses=won?0:g.misses+1
 if(g.power)g.usedPower=true
 g.power=g.left>0&&!g.usedPower&&g.misses>=3
}
export function award(g,random=Math.random){
 if(g.focus.slip)return g.focus.result==='early'?'Terlalu cepat! Tunggu TEKAN!':'Terlambat! Boneka lepas.'
 const {caught,near}=g.focus
 if(!caught.length)return near?'Hampir! Geser sedikit ke tengah.':'Arahkan cincin ke boneka.'
 g.items=g.items.filter(v=>!caught.includes(v))
 if(g.training)return 'Dapat '+names[caught[0].type]+'!'
 const messages=[]
 for(const {type} of caught){
  g.album[type]++
  if(type===SANDAL){
   messages.push('Lho, sandal siapa ini?!')
   g.sandals++
   continue
  }
  let prize=type
  if(type===BOX){
   prize=g.focus.prize
   g.album[prize]++
   messages.push('Isi kotak: '+names[prize]+'!')
  }else if(caught.length===1)messages.push('Dapat '+names[type]+'!')
  g.prizes.push(prize)
 }
 if(g.partner&&caught.includes(g.partner)){
  g.badge=true
  g.model=g.partner
  g.partner=null
  messages.push('Sandal Cinderella lengkap!')
 }
 if(caught.some(v=>v.type===SANDAL)){
  const dolls=g.items.filter(v=>v.type<6)
  g.partner=dolls[Math.floor(random()*dolls.length)]
 }
 if(caught.length>1)messages.unshift('Super! '+caught.length+' tangkapan')
 return messages.join('  ·  ')
}
