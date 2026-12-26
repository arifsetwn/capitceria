export const app=document.querySelector('main')
export const socket=new WebSocket(location.origin.replace(/^http/,'ws'))
export function send(data){if(socket.readyState===1)socket.send(JSON.stringify(data))}
const phone=location.pathname==='/hp'
async function boot(){const client=await import(phone?'./phone.js':'./tv.js')
socket.onmessage=e=>client.receive(JSON.parse(e.data))
socket.onclose=()=>{app.innerHTML='<section class="card">Sesi berakhir<br><button onclick="location.href=location.pathname">Kembali</button></section>'}
if(socket.readyState===1)client.start()
else if(socket.readyState===0) socket.onopen=client.start
else socket.onclose()
}
boot()
