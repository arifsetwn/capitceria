import {chromium} from 'playwright'
const browser=await chromium.launch({channel:'chrome'})
try{
 const tv=await browser.newPage({viewport:{width:1280,height:720}})
 const cpu=await tv.context().newCDPSession(tv)
 await cpu.send('Emulation.setCPUThrottlingRate',{rate:4})
 await cpu.send('Performance.enable')
 await tv.addInitScript(()=>{
  Object.defineProperty(navigator,'deviceMemory',{value:2})
  window.framesDrawn=0
  const proto=CanvasRenderingContext2D.prototype
  const draw=proto.drawImage
  proto.drawImage=function(source,...args){
   if(this.canvas.isConnected&&source.width>=900)framesDrawn++
   return draw.call(this,source,...args)
  }
 })
 const base='http://127.0.0.1:5198'
 await tv.goto(base)
 const code=await tv.locator('strong').innerText()
 const hp=await browser.newPage()
 await hp.goto(base+'/hp?code='+code)
 const click=name=>hp.getByRole('button',{name,exact:true}).click()
 await click('Mulai')
 await click('Lewati latihan')
 await hp.getByText('Lewati latihan').waitFor({state:'detached'})
 const sample=async()=>{
  const f=await tv.evaluate(()=>framesDrawn)
  const {metrics}=await cpu.send('Performance.getMetrics')
  return {f,...Object.fromEntries(metrics.map(m=>[m.name,m.value]))}
 }
 async function measure(label,ms){
  await tv.waitForTimeout(500)
  const a=await sample()
  await tv.waitForTimeout(ms)
  const b=await sample()
  console.log(label,await tv.locator('canvas').first().evaluate(c=>c.width+'x'+c.height),{
   fps:((b.f-a.f)/(b.Timestamp-a.Timestamp)).toFixed(1),
   taskMsPerSecond:Math.round(1000*(b.TaskDuration-a.TaskDuration)/(b.Timestamp-a.Timestamp))
  })
 }
 await measure('arena',5000)
 await click('Jeda')
 await measure('jeda',2000)
}finally{await browser.close()}
