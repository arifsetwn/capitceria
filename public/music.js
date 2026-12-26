// Original eight-bar toy piano loop. Synthesize once, then loop in Web Audio.
export function music(context){
 const rate=22050, step=.125
 const buffer=context.createBuffer(1,rate*16,rate)
 const samples=buffer.getChannelData(0)
 function pluck(beat,note,length,volume){
  const start=Math.round(beat*step*rate)
  const size=Math.round(length*step*rate)
  const pitch=2*Math.PI*440*2**((note-69)/12)/rate
  for(let i=0;i<size;i++){
   const phase=pitch*i
   const env=Math.min(1,i/90,(size-i)/180)*Math.exp(-4*i/size)
   samples[start+i]+=volume*env*(Math.sin(phase)+.3*Math.sin(phase*2)+.12*Math.sin(phase*3))
  }
 }
 const tune=[
  [76,79,84,79,81,79,76],[74,77,81,77,79,77,74],
  [72,76,79,84,83,81,79],[77,76,74,71,74,79,83],
  [84,79,76,79,81,84,88],[86,81,77,81,84,81,77],
  [76,79,81,84,83,79,74],[76,74,72,79,76,74,72]
 ]
 tune.forEach((bar,i)=>{
  const root=[48,53,48,43,48,53,43,48][i]
  bar.forEach((n,j)=>pluck(i*16+[0,2,4,7,8,10,12][j],n,j===6?4:2,.085))
  for(let j=0;j<4;j++){
   pluck(i*16+j*4,root+(j%2?7:0),3,.09)
   pluck(i*16+j*4+2,root+19,1,.044)
  }
 })
 const source=context.createBufferSource()
 source.buffer=buffer
 source.loop=true
 const gain=context.createGain()
 gain.gain.value=0
 source.connect(gain).connect(context.destination)
 source.start()
 return enabled=>gain.gain.setTargetAtTime(enabled?1:0,context.currentTime,.025)
}
