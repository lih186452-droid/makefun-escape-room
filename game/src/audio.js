let context
export let muted=false
export function toggle(){muted=!muted}
export function play(type){
 if(muted||!window.AudioContext)return
 context??=new AudioContext()
 const tones=({unlock:[440,660],win:[330,415,494,660,988],error:[145,98],tick:[950]})[type]||[480]
 tones.forEach((hz,i)=>{
 const osc=context.createOscillator(),gain=context.createGain(),t=context.currentTime+i*.102
 osc.frequency.value=hz
 osc.connect(gain).connect(context.destination)
 gain.gain.setValueAtTime(.09,t)
 gain.gain.exponentialRampToValueAtTime(.0001,t+(tones.length>1?.66:.08))
 osc.start(t)
 osc.stop(t+.7)
 })
}
