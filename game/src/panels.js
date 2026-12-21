import {face,landscape,repeat} from './room-art.js'
import {icon} from './inventory.js'
import {time} from './state.js'
export const btn=(action,text=action)=>`<button data-a="${action}">${text}</button>`
export function content(g){
switch(g.panel){
case 'Drawer':return g.step<2?'A brass keyhole beneath the lamp.':`<div class="tray">${icon('UV torch')}<i>“Violet light brings the mountains back to life.”</i></div>`+(g.step===2?btn('Collect','Take torch & note'):'Drawer emptied')
case 'Books':return '<div class="books">'+['☾ 7','✦ 2','☀ 5'].map(t=>'<b>'+t+'</b>').join('')+'</div>Three volumes from the celestial atlas.'
case 'Painting':return `<div class="painting">${landscape}${g.step>=4?'<strong>8:35</strong>':''}</div>`+(g.step>=4?'Violet ink glows in the sky.':'Faint scratches catch the light.')
case 'Clock':return `<svg class="face" viewBox="-70 -70 140 140">${face(g.hour,g.minute)}</svg>`+btn('Hour',g.hour+' h +')+btn('Minute',String(g.minute).padStart(2,'0')+' m +')+btn('Wind')
case 'Safe':return g.step<6?'A gear is missing from the dial.':g.step>=7?'Empty. The sun slip is in your journal.':`
<div class="dial"><svg viewBox="-120 -120 240 240">${repeat(10,i=>`<text x="${99*Math.sin(i*Math.PI/5)}" y="${7-99*Math.cos(i*Math.PI/5)}" fill="#ffdd94" text-anchor="middle" font-size="21">${i}</text>`)}<g style="transform:rotate(${g.dial*36}deg)"><circle r="76" fill="url(#steel)" stroke="url(#gold)" stroke-width="8"/>${repeat(50,i=>`<path transform="rotate(${i*7.2})" stroke="#ccad7d" stroke-width="2" d="M0 70v-7"/>`)}<path fill="#ffbe62" d="M0 -72L-10 -48H10Z"/></g><text y="16" font-size="48" text-anchor="middle" fill="#fff3cc">${g.dial}</text></svg></div>
<p>☀　☾　✦　 /　${g.sequence.padEnd(3,'_').split('').join(' ')}</p>`+btn('Left','↶')+btn('Set')+btn('Right','↷')
case 'Keypad':return g.step<7?'Insert a keycard to power the keypad.':!g.active?'Select the keycard, then touch the reader.':`☀ then ☾<h2>${g.code.padEnd(4,'_')}</h2><div class="pad">${'123456789⌫0✓'.split('').map(x=>btn(x)).join('')}</div>`
case 'Hint':return g.tip
case 'Victory':return `<div class="medal">⚙</div><h1>You escaped</h1>Three locks opened in ${time()}<p>Beyond the door, the first bells of dawn.</p>`+btn('Restart','Play again')
case 'Reset':return 'Discard your progress? '+btn('Restart')
}}
