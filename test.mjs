import assert from 'node:assert/strict'
globalThis.location={search:process.argv[2]?'?shot='+process.argv[2]:''}
globalThis.window={}
const elements={}
globalThis.document={querySelector:key=>elements[key]??={animate(){},insertAdjacentHTML(){}}}
import {readFileSync} from 'node:fs'
import {runInThisContext} from 'node:vm'
for(const [,file] of readFileSync('game/index.html','utf8').matchAll(/script src=([^>]+)/g))runInThisContext(readFileSync('game/'+file,'utf8'))
const game=runInThisContext('game')
if(process.argv[2]){
 const [step,panel]=({cover:[7,''],story:[0,'Story'],drawer:[2,'Drawer'],safe:[6,'Safe'],victory:[8,'Victory']})[process.argv[2]]
 assert.equal(game.step,step)
 assert.equal(game.panel,panel)
 assert.ok(elements['#room'].innerHTML.includes('Keypad'))
 console.log(process.argv[2],'passed')
 process.exit()
}
function click(...actions){
 for(const a of actions) document.onclick({target:{closest:()=>({dataset:{a}})}})
}
assert.equal(game.panel,'Story')
click('Begin')
click('Hint','Hint','Hint')
assert.equal(game.hint,3)
assert.equal(game.hintCount,3)
click('Close','Plant','Brass key','Safe')
assert.equal(game.step,1)
click('Drawer','Collect','UV torch','Painting','Close','Clock','Wind')
assert.equal(game.step,4)
click(...Array(10).fill('Hour'),...Array(5).fill('Minute'),'Wind','Books','Close','Gear','Safe','Set','Set','Set')
assert.equal(game.sequence,'')
click(...Array(5).fill('Right'),'Set','Right','Right','Set',...Array(5).fill('Left'),'Set','Keycard','Keypad')
assert.equal(game.step,7)
for(const key of '00009341')document.onkeydown({key})
assert.equal(game.panel,'Victory')
console.log('Full puzzle path passed')
process.exit()
