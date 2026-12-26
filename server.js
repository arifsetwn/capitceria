import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {networkInterfaces} from 'node:os'
import {randomInt} from 'node:crypto'
import {WebSocketServer} from 'ws'
import QRCode from 'qrcode'

const lan=Object.values(networkInterfaces()).flat().filter(i=>!i.internal && i.family==='IPv4').sort((a,b)=>Number(b.address.startsWith('192.168'))-Number(a.address.startsWith('192.168')))[0]?.address
const port=Number(process.env.PORT||5198)
const publicOrigin=process.env.PUBLIC_URL?new URL(process.env.PUBLIC_URL).origin:null
const fonts={'/title.woff2':'lilita-one/files/lilita-one-latin-400-normal.woff2','/body.woff2':'nunito/files/nunito-latin-900-normal.woff2'}
const server=http.createServer(async(req,res)=>{
 const path=req.url.split('?')[0]
 if(path==='/healthz'){
  res.writeHead(200,{'Content-Type':'text/plain','Cache-Control':'no-store'})
  return res.end('ok')
 }
 const file=path==='/'||path==='/hp'?'/index.html':path
 try{
  if(!/^\/[\w-]+\.(js|html|css|svg|ico|woff2)$/.test(file)) throw Error()
  const data=await readFile(fonts[file]?'node_modules/@fontsource/'+fonts[file]:'public'+file)
  res.writeHead(200,{'Content-Type':{svg:'image/svg+xml',ico:'image/x-icon',html:'text/html',css:'text/css',js:'text/javascript',woff2:'font/woff2'}[file.split('.')[1]],'Cache-Control':'no-store'})
  res.end(data)
 }catch{res.writeHead(404).end()}
})
const rooms=new Map()
const send=(ws,data)=>{if(ws?.readyState===1)ws.send(JSON.stringify(data))}
new WebSocketServer({server,maxPayload:2048}).on('connection',(ws,req)=>{
 let room
 ws.on('message',async raw=>{
  let m
  try{m=JSON.parse(raw)}catch{return}
  if(!m||typeof m!=='object')return
  if(!room){
   if(m.type==='tv'){
    let code
    do code=String(randomInt(100000,1000000));while(rooms.has(code))
    room={code,tv:ws}
    rooms.set(code,room)
    const host=req.headers.host.replace(/^(localhost|127\.0\.0\.1)(?=:|$)/,lan||'localhost')
    const url=(publicOrigin||((req.headers['x-forwarded-proto']==='https'?'https':'http')+'://'+host))+'/hp'
    send(ws,{code,url,qr:await QRCode.toDataURL(url+'?code='+code,{width:480})})
   }else if(m.type==='join'){
    const r=rooms.get(m.code)
    if(!r||r.hp)return send(ws,{error:r?'Mesin sedang dipakai':'Kode tidak ditemukan'})
    room=r
    r.hp=ws
    send(r.tv,{joined:true})
   }
  }else if(room.tv===ws)send(room.hp,{state:m})
  else send(room.tv,{input:m})
 })
 ws.on('close',()=>{
  if(!room)return
  rooms.delete(room.code)
  if(room.tv===ws)room.hp?.close()
  else send(room.tv,{left:true})
 })
})
server.listen(port,'0.0.0.0',()=>console.log('TV http://'+(lan||'localhost')+':'+port))
