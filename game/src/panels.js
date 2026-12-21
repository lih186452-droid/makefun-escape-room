const btn=(action,text=action)=>`<button data-a="${action}">${text}</button>`
function content(g){
switch(g.panel){
case 'Story':return `<svg class="seal" viewBox="-70 -70 140 140">${face(11,0)}</svg><p>At eleven, the clockmaker vanished. On his bench lies a letter in your handwriting.</p><i>“I spent my last hour building three locks. Open the drawer, the vault and the door. Bring back the dawn.”</i><p>Inspect the room. Select a tool, then its target.</p>`+btn('Begin','Begin')+'　<small>Esc to skip</small>'
case 'Drawer' :return g.step<2?'A brass keyhole beneath the lamp.':`<div class="tray">${icon('UV torch')}<i>“Violet light brings the mountains back to life.”</i></div>`+(g.step===2?btn('Collect','Take torch & note'):'Drawer emptied')
case 'Books':return '<div class="books">'+['☾ 7','✦ 2','☀ 5'].map(t=>'<b>'+t+'</b>').join('')+'</div>Three volumes from the celestial atlas.'
case 'Painting':return `<div class="painting">${landscape}${g.step>=4?'<strong>8:35</strong>':''}</div>`+(g.step>=4?'Violet ink glows in the sky.':'Faint scratches catch the light.')
case 'Clock':return `<svg class="face" viewBox="-70 -70 140 140">${face(g.hour,g.minute)}</svg>`+btn('Hour',g.hour+' h +')+btn('Minute',String(g.minute).padStart(2,'0')+' m +')+btn('Wind')
case 'Safe':return g.step<6?'A gear is missing from the dial.':g.step>=7?'Empty. The sun slip is in your journal.':`
<div class="dial"><svg viewBox="-120 -120 240 240">${repeat(10,i=>`<text x="${99*Math.sin(i*Math.PI/5)}" y="${7-99*Math.cos(i*Math.PI/5)}" fill="#ffdd94" text-anchor="middle" font-size="21">${i}</text>`)}<g style="transform:rotate(${g.dial*36}deg)"><circle r="76" fill="url(#steel)" stroke="url(#gold)" stroke-width="8"/>${repeat(50,i=>`<path transform="rotate(${i*7.2})" stroke="#ccad7d" stroke-width="2" d="M0 70v-7"/>`)}<path fill="#ffbe62" d="M0 -72L-10 -48H10Z"/></g><text y="16" font-size="48" text-anchor="middle" fill="#fff3cc">${g.dial}</text></svg></div>
<div class="slots">${repeat(3,i=>`<b>${['☀','☾','✦'][i]} <strong>${g.sequence[i]||'–'}</strong></b>`)}</div>`+btn('Left','↶')+btn('Set')+btn('Right','↷')
case 'Keypad':return g.step<7?'Insert a keycard to power the keypad.':!g.active?'Select the keycard, then touch the reader.':`☀ then ☾<h2>${g.code.padEnd(4,'_')}</h2><div class="pad">${'123456789⌫0✓'.split('').map(x=>btn(x)).join('')}</div>`
case 'Hint':return g.tip
case 'Victory':return `<div class="medal">${g.hintCount===0&&g.seconds<=600?"S":g.hintCount<=3?"A":"B"}</div><h1>You escaped</h1><h2>${time()}　·　Hints ${g.hintCount}</h2><p>Beyond the door, the first bells of dawn.</p>`+btn('Restart','Play again')
case 'Reset':return 'Discard your progress? '+btn('Restart')
}}
