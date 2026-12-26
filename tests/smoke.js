import assert from 'node:assert/strict'
import {once} from 'node:events'
import WebSocket from 'ws'

const origin=process.argv[2]||'http://localhost:5198'
const expected=process.argv[3]||origin
const timeout=setTimeout(()=>{throw Error('Timeout')},15000)
for(const path of ['/favicon.svg','/favicon.ico','/healthz','/','/hp','/main.js','/quality.js','/title.woff2','/body.woff2']){
 const res=await fetch(origin+path)
 assert.equal(res.status,200,path)
 assert((await res.arrayBuffer()).byteLength>0)
}
const connect=()=>new WebSocket(origin.replace(/^http/,'ws'))
const tv=connect()
const hp=connect()
try{
 await Promise.all([once(tv,'open'),once(hp,'open')])
 tv.send(JSON.stringify({type:'tv'}))
 const room=JSON.parse((await once(tv,'message'))[0])
 assert.match(room.code,/^\d{6}$/)
 assert.equal(room.url,expected+'/hp')
 assert(room.qr.startsWith('data:image/png'))
 hp.send(JSON.stringify({type:'join',code:room.code}))
 assert(JSON.parse((await once(tv,'message'))[0]).joined)
 tv.send(JSON.stringify({mode:'ready'}))
 assert.equal(JSON.parse((await once(hp,'message'))[0]).state.mode,'ready')
 hp.send(JSON.stringify({type:'start'}))
 assert.equal(JSON.parse((await once(tv,'message'))[0]).input.type,'start')
 console.log('OK: health, assets, QR URL, WebSocket TV dan HP')
}finally{
 clearTimeout(timeout)
 hp.close()
 tv.close()
}
