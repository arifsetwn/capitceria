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
  assert(target([t],t.x+.4,t.y).hit)
  assert(!target([t],t.x+.401,t.y).hit)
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
test('boneka nakal bergerak dan berhenti di dalam bidikan',()=>{
 const items=populate(board())
 assert.equal(items.length,26)
 const v=items.find(v=>v.home!=null)
 hop(items,.75,{x:20,y:20})
 assert.notEqual(v.x,v.home)
 const held=v.x
 hop(items,2,v)
 assert.equal(v.x,held)
 for(const t of items)assert.equal(aim({pos:t,items}).item,t)
})
test('super mengambil tiga, sandal tidak menambah misi, kotak memberi jenis baru',()=>{
 const items=[0,SANDAL,BOX,4].map((type,i)=>({type,x:i*.45,y:0}))
 const g={items,pos:items[0],power:true,album:Array(8).fill(0),prizes:[],sandals:0}
 g.focus=aim(g)
 assert.equal(g.focus.caught.length,3)
 award(g,()=>0)
 assert.deepEqual(g.prizes,[0,1])
 assert.equal(g.sandals,1)
 assert.deepEqual(g.album,[1,1,0,0,0,0,1,1])
 assert.equal(g.items.length,1)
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

import {lockGrip} from '../public/game.js'
test('jepitan lemah bisa jatuh tanpa mengubah album atau arena',()=>{
 const g={items:[{type:0,x:0,y:0}],pos:{x:.35,y:0},prizes:[],album:[0]}
 g.focus=lockGrip(g,()=>.1)
 assert.equal(g.focus.slip,true)
 assert.match(award(g),/lepas/)
 assert.deepEqual(g.album,[0])
 assert.equal(g.items.length,1)
 assert.equal(lockGrip(g,()=>.99).slip,undefined)
 for(const safe of [{training:true},{power:true},{pos:{x:0,y:0}}]){
  assert.equal(lockGrip({...g,...safe},()=>0).risk,0)
 }
})
