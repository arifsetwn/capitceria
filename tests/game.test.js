import test from 'node:test'
import assert from 'node:assert/strict'
import {board,target,move} from '../public/game.js'
test('24 posisi, empat boneka setiap jenis',()=>{
 const items=board()
 assert.equal(items.length,24)
 for(let i=0;i<6;i++)assert.equal(items.filter(t=>t.type===i).length,4)
 for(const t of items){
  assert.equal(target(items,t.x,t.y).item,t)
  assert(target(items,t.x,t.y).hit)
  assert(target([t],t.x+.32,t.y).hit)
  assert(!target([t],t.x+.321,t.y).hit)
  assert(target([t],t.x+.6,t.y).near)
  assert(!target([t],t.x+.601,t.y).near)
 }
 assert(!target([],0,0).hit)
})
test('batas rel',()=>{
 let p={x:0,y:0}
 move(p,{x:1,y:1},9)
 assert.deepEqual(p,{x:7.78,y:2.22})
})

import {aim,award,populate,hop,SANDAL,BOX} from '../public/game.js'
import {lockGrip,rescueResult,finishTurn} from '../public/game.js'
test('boneka pura-pura tidur, memberi peringatan lalu melompat',()=>{
 const items=populate(board())
 const v=items.find(t=>t.home!=null)
 hop(items,1)
 assert(v.sleeping)
 hop(items,2)
 assert(v.warning)
 hop(items,2.6)
 assert.notEqual(v.x,v.home)
 assert.equal(items.length,26)
 for(const t of items)assert.equal(aim({pos:t,items}).item,t)
})
test('Super Capit satu kali setelah tiga gagal, maksimal dua benda',()=>{
 const items=[0,SANDAL,BOX].map((type,x)=>({type,x,y:0}))
 const g={items,pos:items[1],left:6,misses:0,focus:{caught:[]}}
 for(let i=1;i<=3;i++){
  g.left--
  finishTurn(g)
  assert.equal(g.power,i===3)
 }
 g.focus=aim(g)
 assert.equal(g.focus.caught.length,2)
 finishTurn(g)
 assert(g.usedPower&&!g.power)
})
test('kotak dapat berisi duplikat, sandal dan pasangannya memberi lencana',()=>{
 const g={items:[SANDAL,BOX,0].map((type,x)=>({type,x,y:0})),album:Array(8).fill(0),prizes:[0],sandals:0}
 for(const x of [0,1,2]){
  g.pos={x,y:0}
  g.focus=lockGrip(g,()=>0)
  if(x===1)assert.deepEqual(g.focus.choices,[1,0])
  award(g,()=>0)
 }
 assert(g.badge)
 assert.deepEqual(g.prizes,[0,0,0])
 assert.equal(g.album[BOX],1)
})
import {lowMemory,resolution} from '../public/quality.js'
test('Auto mendeteksi TV dan RAM kecil, pilihan manual diutamakan',()=>{
 for(const userAgent of ['SMART-TV Tizen','Web0S','Android TV','HbbTV','BRAVIA']){
  assert(lowMemory({userAgent}))
 }
 assert(lowMemory({deviceMemory:2}))
 assert(!lowMemory({deviceMemory:8,userAgent:'Chrome'}))
 assert.equal(resolution('Auto',true),1280)
 assert.equal(resolution('Auto',false),1600)
 assert.equal(resolution('Ringan',false),1280)
 assert.equal(resolution('Penuh',true),1600)
})

test('batas penyelamatan dan hasil gagal',()=>{
 const g={items:[{type:0,x:0,y:0}],pos:{x:.3,y:0},prizes:[],album:[0]}
 g.focus=lockGrip(g)
 assert(g.focus.risk)
 assert.equal(rescueResult(.599),'early')
 assert.equal(rescueResult(.6),'saved')
 assert.equal(rescueResult(1.599),'saved')
 assert.equal(rescueResult(1.6),'late')
 g.focus.slip=true
 award(g)
 assert.deepEqual(g.album,[0])
 assert.equal(g.items.length,1)
 for(const safe of [{power:true},{pos:{x:.08,y:0}}]){
  assert.equal(lockGrip({...g,...safe}).risk,false)
 }
})
