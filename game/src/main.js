
const $=s=>document.querySelector(s)
const spots={Plant:[65,352,122,194],Books:[10,105,150,242],Drawer:[377,391,167,94],Painting:[464,71,190,127],Clock:[684,63,164,470],Safe:[191,388,185,181],Keypad:[884,102,197,426],Rug:[120,577,780,90]}
let timeout,idle=0
let lastRoom
function render(){
 const focus=document.activeElement?.dataset?.a
 const roomState=g.step===7?'reader':g.step===8?'escaped':g.step>=5?'wound':'stopped'
 if(roomState!==lastRoom){
 lastRoom=roomState
 $('#room').innerHTML=workshop(g.step===8,g.step>=5)+Object.entries(spots).map(([name,[x,y,w,h]])=>`<button class="spot ${g.step===7&&name==="Keypad"?"beacon":""}" aria-label="${name}" data-a="${name}" style="left:${x/11}%;top:${y/6.8}%;width:${w/11}%;height:${h/6.8}%"><span>${name}</span></button>`).join('')
 }
 const entries=notes.slice(0,g.step+1).filter((_,i)=>i!==6&&(i>=3||g.step<3||i===2))
 if(g.books)entries.splice(g.step>=5?entries.indexOf(notes[5])+1:entries.length,0,notes[6])
 $('footer').innerHTML=inventory(g)
 $('aside').innerHTML=`<h2>Locks　${[2,7,8].filter(n=>g.step>=n).length} / 3</h2><div class="locks">${['Drawer','Safe','Door'].map((n,i)=>`<div class="${g.step>=[2,7,8][i]?'open':''}"><span></span>${n}</div>`).join('')}</div><article><h2>Clues　${[3,4,5,7].filter(n=>g.step>=n).length+Number(g.books)} / 5</h2>${entries.reverse().slice(0,4).map(n=>'<p>'+n+'</p>').join('')}</article><div class="mission"><b>Last hour　${g.step}/8</b><div class="chain">${repeat(8,i=>'<i class="'+(i<g.step?'lit':'')+'"></i>')}</div>${['Find the hidden key.','Unlock the desk.','Search the drawer.','Reveal the lost hour.','Restart the clock.','Restore the vault dial.','Crack the vault.','Use the card to escape.','Workshop unlocked.'][g.step]}</div>${g.step<8?btn('Hint','✦　Hint　[H]'):''}`
 $('#panel').innerHTML=g.panel?`<div class="box ${g.panel}">${btn('Close','×')}<h2>${({Story:'The last hour',Drawer:'Desk drawer',Safe:'Vault dial',Clock:'Grandfather clock',Victory:'The last hour',Hint:'Hint '+g.hint+' / 3'})[g.panel]||g.panel}</h2>${content(g)}</div>`:''
 $('time').textContent='◷ '+time()
 if(focus)document.querySelector('[data-a="'+focus+'"]')?.focus?.({preventScroll:true})
 if(g.panel==='Victory')$('#panel').insertAdjacentHTML('beforeend',repeat(23,i=>`<i class="gear" style="left:${i*47%99}%;top:${i*31%95}%;font-size:${1+i%3}em">⚙</i>`))
}
function message(text,error=false){
 const el=$('output')
 el.textContent=text
 clearTimeout(timeout)
 timeout=setTimeout(()=>el.textContent='',3200)
 if(error){
 play('error')
 el.animate([{transform:'translateX(-9px)'},{transform:'translateX(9px)'},{}],{duration:180,iterations:2})
 }
}
function advance(panel=''){
 g.step++
 g.hint=idle=0
 g.selected=''
 g.panel=panel
 play(g.step===8?'win':'unlock')
 if(panel==='Safe'&&!g.books)message('Inspect the books for the dial numbers.')
 if(!panel)message(notes[g.step].replace('<br>',' · '))
}
function act(a){
 message('')
 if(a==='Begin')a='Close'
 play()
 if(a==='Restart')return location.href=location.pathname
 if(a==='Sound'){toggle();$('[data-a=Sound]').textContent=muted?'Sound off':'Sound on';return}
 if(a==='Reset'||a==='Close'){g.panel=a==='Reset'?a:'';g.selected='';return}
 if(g.step===8){g.panel='Victory';return}
 if(a==='Hint'){
 g.panel=a
 g.hintCount++
 g.hint=Math.min(3,g.hint+1)
 g.tip=hints[g.step][g.hint-1]
 return
 }
 if(Object.hasOwn(icons,a)){
 g.panel=''

 g.selected=g.selected===a?'':a
 if(g.selected)message('Using '+a+' · choose a target')
 return
 }
 if(a in spots){
 if(g.selected){
 const target={'Brass key':'Drawer','UV torch':'Painting',Gear:'Safe',Keycard:'Keypad'}[g.selected]
 if(target!==a)return message('That item doesn’t fit here.',true)
 g.selected=''
 if(a==='Keypad')g.active=true
 if(({Drawer:1,Painting:3,Safe:5})[a]===g.step)return advance(a)
 }
 if(a==='Plant')return g.step===0?advance():message('Only soil and roots remain.')
 if(a==='Rug')return message('A trail of soil leads to the planter.')
 if(a==='Books')g.books=true
 if(a==='Clock'&&g.step>=5)return message('Clock slip　☾ 41　 /　 ☀ → ☾ → ✦')
 g.panel=a
 return
 }
 if(a==='Collect'&&g.step===2)return advance()
 if(a==='Hour')g.hour=g.hour%12+1
 if(a==='Minute')g.minute=(g.minute+5)%60
 if(a==='Wind'){
 if(g.step!==4)return message('Find the missing time first.',true)
 if(g.hour===8&&g.minute===35)return advance()
 message('The hands spring back. Check the canvas.',true)
 }
 if(['Left','Right'].includes(a))turn(g.dial+(a==='Left'?9:1))
 if(a==='Set'){
 g.sequence+=g.dial
 if(g.sequence==='572')return advance()
 if(g.sequence.length===3){g.sequence='';message('The pins reset. Check the spine order.',true)}
 }
 if(g.panel==='Keypad'&&g.active){
 if(a==='⌫')g.code=g.code.slice(0,-1)
 if(/^\d$/.test(a))g.code+=a
 if(a==='✓'||g.code.length===4){
 if(g.code==='9341')return advance('Victory')
 g.code=''
 message('Access denied. Sun before moon.',true)
 }
 }
}
function turn(n){g.dial=n%10;play('tick')}
function run(a){act(a);render()}
document.onclick=e=>{
 const b=e.target.closest('button')
 if(b)run(b.dataset.a)
 else if(e.target.id==='panel')run('Close')
}
document.onkeydown=e=>{
 if(e.key==='Escape')run('Close')
 if(e.key.toLowerCase()==='h')run('Hint')
 if(g.panel==='Keypad'&&g.active&&/^([0-9]|Backspace)$/.test(e.key))run(e.key==='Backspace'?'⌫':e.key)
}
let dialBox
function drag(e){
 if(!dialBox)return
 const {x,y,width:w}=dialBox
 const n=Math.round(5*Math.atan2(e.clientX-x-w/2,y+w/2-e.clientY)/Math.PI+10)%10
 if(n!==g.dial){turn(n);render()}
}
document.onpointerdown=e=>{const d=e.target.closest('.dial');if(d){dialBox=d.getBoundingClientRect();drag(e)}}
document.onpointermove=drag
document.onpointerup=document.onpointercancel=()=>dialBox=null
render()
if(!shot){

 setInterval(()=>{
 if(g.step===8||g.panel==='Story'||document.hidden)return
 g.seconds++
 $('time').textContent='◷ '+time()
 if(++idle%60===0)message('Stuck? '+hints[g.step][0]+'　[H] for help')
 },1000)
}
