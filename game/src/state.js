const shot=new URLSearchParams(location.search).get('shot')
const game={
 step:({cover:7,drawer:2,safe:6,victory:8})[shot]||0,
 panel:({story:'Story',drawer:'Drawer',safe:'Safe',victory:'Victory'})[shot]||(shot?'':'Story'),
 books:['cover','safe','victory'].includes(shot),
 seconds:({cover:322,drawer:86,safe:248,victory:356})[shot]||0,
 selected:'',hour:10,minute:10,hintCount:0,dial:shot==='safe'?2:0,sequence:shot==='safe'?'57':'',code:'',hint:0
}
const g=game
const time=()=>[Math.floor(game.seconds/60),game.seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
const notes=[
 'The clockmaker hid a key where something still grows.',
 'Brass key found in the planter.',
 'The desk lock clicked open.',
 '“Violet light brings the mountains back to life.”',
 'The canvas reads 8:35. The clock has stopped.',
 'Clock slip　☾ 41<br>Dial order　☀ → ☾ → ✦',
 'Book spines<br>☾ 7　 ✦ 2　 ☀ 5',
 'Safe slip　☀ 93<br>Card reader active.',
 'The workshop is open.'
]
const hints=[
 ['Look for life.','Check the leaves.','Click the plant on the left.'],
 ['Find a keyhole.','Look beneath the lamp.','Select Brass key, then click the drawer.'],
 ['Inspect the open lock.','There is a tool inside.','Open Drawer and take the torch.'],
 ['Read the note.','Try violet light on the mountains.','Select UV torch and click the painting.'],
 ['Time has stopped.','Match the painted hour.','Set the clock to 8:35 and wind it.'],
 ['The gear fits steel.','The shelf pairs symbols with numbers.','Inspect Books. Select Gear and click Safe.'],
 ['Follow the clock slip.','Read sun, moon, star.','Turn to 5, press Set. Repeat for 7 and 2.'],
 ['Use the card on the exit.','Read sun before moon.','Select Keycard, click Keypad, enter 9341.']
]
