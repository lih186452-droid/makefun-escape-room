export const icons={
 'Brass key':'<g transform="rotate(-38 50 32)" stroke="url(#gold)" fill="none" stroke-width="8"><circle cx="21" cy="32" r="13"/><path d="M34 32H90m-9 0v16m-12-16v10"/></g>',
 'UV torch':'<g transform="rotate(-28 50 32)"><path fill="#ba88ff88" d="M70 20L106 6V58L70 44Z"/><rect x="10" y="21" width="58" height="22" rx="5" fill="url(#steel)" stroke="#c2c4dc"/><path fill="url(#gold)" d="M51 21L67 13H77V51H67L51 43Z"/><ellipse cx="76" cy="32" rx="6" ry="18" fill="#dfbdff"/><circle cx="37" cy="29" r="4" fill="#bc84ff"/></g>',
 Note:'<g transform="rotate(10 50 32)"><path fill="#ecc68e" d="M27 3H74V60H27Z"/><path stroke="#834632" stroke-width="3" d="M35 14h31M35 23h26M35 32h30"/><circle cx="60" cy="46" r="10" fill="#a43030"/></g>',
 Gear:'<text x="20" y="54" fill="url(#gold)" font-size="61">⚙</text>',
 Keycard:'<rect x="9" y="7" width="82" height="50" rx="6" fill="url(#gold)"/><path stroke="black" stroke-width="11" d="M9 21H91"/><text x="60" y="51">☀</text>'
}
export const icon=name=>`<svg viewBox="0 0 100 64">${icons[name]}</svg>`
export function inventory(g){
return '<b>Inventory</b>'+Object.keys(icons).map((name,i)=>g.step>=[1,3,3,5,7][i]?`<button data-a="${name}" class="${g.selected===name?'chosen':''}">${icon(name)}${name}</button>`:'<span>◇</span>').join('')}
