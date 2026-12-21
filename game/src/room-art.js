const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const gold='url(#gold)', wood='url(#wood)', ink='#130f1c',metal='url(#steel)'
const rect=(x,y,w,h,f,s=ink,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="2"/>`
const disc=(x,y,r,f,s=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="3"/>`
const label=(x,y,t,z=20,c='#ffe198')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${z}" fill="${c}">${t}</text>`
const gradient=(id,colors,rad=false)=>`<${rad?'radial':'linear'}Gradient id="${id}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="#${c}"/>`).join('')}</${rad?'radial':'linear'}Gradient>`
const glow=(x,y,r,id)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})" pointer-events="none"/>`
const frame=(x,y,w,h,f)=>rect(x-9,y-9,w+18,h+18,wood)+rect(x-4,y-4,w+8,h+8,gold)+rect(x,y,w,h,f)
function face(hour,minute){
return disc(0,0,67,gold)+disc(0,0,60,'#efd29c')+repeat(12,i=>label(46*Math.sin(i*Math.PI/6),5-46*Math.cos(i*Math.PI/6),i||12,15,ink))+
[hour*30+minute/2,minute*6].map((a,i)=>`<path transform="rotate(${a})" d="M0 10L-3 -22 0 -${i?43:31} 3 -22Z" fill="${ink}"/>`).join('')+disc(0,0,4,gold)}
const landscape=`<svg viewBox="0 0 160 100">${rect(0,0,160,100,'url(#sky)')}${disc(108,35,19,'#ffcc86','none')}<path fill="#484067" d="M0 67L50 15 88 70 138 38 160 50V100H0Z"/><path fill="#b5cddd" d="M27 39L50 15 67 40 48 30 44 38 41 32Z"/><path fill="#181933" d="M0 55Q80 108 160 51V100H0Z"/>${repeat(9,i=>`<path transform="translate(${i*18} ${65+i%4*7})" d="M-10 13L0 -20 10 13Z" fill="#181933"/>`)}</svg>`
function foregroundGear(x,y,size){
 return `<g transform="translate(${x} ${y}) scale(${size})" fill="none" stroke="#050411">
 <circle r="110" stroke-width="33"/><circle r="130" stroke-width="22" stroke-dasharray="25 26.05"/>
 ${repeat(4,i=>`<path transform="rotate(${i*45+14})" d="M-100 0H100" stroke-width="18"/>`)}
 <circle r="30" stroke-width="22"/></g>`
}
function workshop(won,wound){
return `<svg viewBox="0 0 1100 680"><defs>
${gradient('wood',['281321','733726','a25a32','52232a','2b1420'])}
${gradient('gold',['824824','ffd780','fff2b1','d38a36','784126'])}
${gradient('steel',['141827','485868','233041','111725'])}
${gradient('sky',['26204f','5587bb','e69599'],true)}
${gradient('wall',['586277','304057','17172c'],true)}
${gradient('fire',['ffed99','ff9b3099','ff720000'],true)}
${gradient('blue',['93f6ffcc','526aff55','344eff00'],true)}
<linearGradient id="beam" x2="0" y2="1"><stop stop-color="#fff6bd" stop-opacity=".68"/><stop offset="1" stop-color="#ffbe45" stop-opacity=".24"/></linearGradient>
<pattern id="paper" width="46" height="68" patternUnits="userSpaceOnUse"><path d="M23 0Q23 26 46 34Q23 40 23 68Q23 40 0 34Q23 26 23 0M23 22l6 12-6 12-6-12Z" stroke="#accbcf" opacity=".13" fill="none"/></pattern>
<clipPath id="arch"><path d="M196 357V160a108 108 0 0 1 216 0V357Z"/></clipPath>
<radialGradient id="shade"><stop offset=".5" stop-color="#09051b" stop-opacity="0"/><stop offset="1" stop-color="#09051b" stop-opacity=".58"/></radialGradient></defs>
${rect(0,0,1100,680,'url(#wall)')}${rect(0,0,1100,510,'url(#paper)')}
${repeat(14,i=>rect(i*80,365,80,160,wood)+rect(i*80+8,377,64,136,'#331c27'))}
${[0,14,350,510].map(y=>rect(0,y,1100,16,wood)).join('')}
${rect(0,526,1100,154,'#492933')}
${repeat(19,i=>`<path d="M${i*65} 526l${(i-8)*35} 154" stroke="#201424" stroke-width="3"/>`)}
${[546,577,623].map(y=>rect(0,y,1100,3,'#754036')).join('')}
<g transform="translate(520 613) scale(1 .17)">${[455,439,416,395,236,215,120].map((r,i)=>disc(0,0,r,['#201628','#a75943','#7b2437','#a96549','#592137','#ce885c','#832a39'][i])).join('')}${repeat(32,i=>`<path transform="rotate(${i*11.25})" d="M0 250L35 321 0 390-35 321Z" fill="#532139"/>`)}${label(0,65,'✴',190)}</g>
${glow(306,200,320,'blue')}
<path d="M196 357V160a108 108 0 0 1 216 0V357Z" stroke="#100f23" stroke-width="28"/>
<g clip-path="url(#arch)">${rect(190,50,230,310,'#10154d')}${glow(303,125,195,'blue')}
${repeat(56,i=>`<circle class="star" cx="${198+i*67%211}" cy="${60+i*41%193}" r="${1+i%3*.45}" fill="white"/>`)}
${disc(304,119,39,'#e1ffff','none')}
${repeat(11,i=>`<path fill="#171b38" d="M${190+i*22} 360v-100l12 -${i*37%65} 12 ${i*37%65}v100Z"/>${rect(197+i*22,269+i%3*11,5,11,'#ffce88')}`)}
${[251,351].map(x=>rect(x,55,9,303,ink)).join('')}${rect(190,174,230,10,ink)}${rect(190,295,230,9,ink)}</g>
${rect(171,353,270,17,wood)}
<path d="M210 200L360 200 705 596 386 596Z" fill="#87dfff" opacity=".09"/>
${frame(22,112,126,390,ink)}
${repeat(4,j=>repeat(6,i=>rect(24+i*20,124+j*94+i%3*6,19,80-i%3*6,['#803343','#276065','#88603a','#453950'][(i+j)%4])+rect(26+i*20,178+j*94,15,5,gold)+label(34+i*20,165+j*94,j===1?['☾','7','✦','2','☀','5'][i]:'•',17))+rect(15,204+j*94,140,12,wood))}
${repeat(14,i=>`<ellipse transform="rotate(${i*29-180} 127 466)" cx="127" cy="411" rx="13" ry="${32+i%4*9}" fill="${i%2?'#276059':'#498464'}" stroke="#112332"/>`)}
<path d="M87 470H168L155 549H101Z" fill="url(#wood)"/>${rect(81,460,92,17,gold)}
${glow(414,353,248,'fire')}
${frame(480,83,160,100,ink)}<g transform="translate(480 83) scale(.14545) translate(0 0)"><svg width="1100" height="687" viewBox="0 0 160 100">${landscape.replace('<svg viewBox="0 0 160 100">','').replace('</svg>','')}</svg></g>
${[210,548].map(x=>frame(x,402,98,142,wood)+rect(x+8,418,82,110,'#431f22','#bd7440')).join('')}
${rect(184,369,490,25,wood)}${rect(188,370,482,5,gold)}
${frame(321,403,215,68,wood)}${rect(329,411,199,52,'#783622','#dc8642')}
${[356,505].map(x=>disc(x,437,10,gold)).join('')}${disc(430,436,24,gold)}${disc(430,431,7,ink)}<path d="M430 431l-6 20h12Z"/>
${repeat(4,i=>rect(517+i%2*14,350-i*17,115,17,i%2?'#7e3940':'#225054')+rect(541,352-i*17,6,12,gold))}
${disc(483,346,23,gold)}${label(483,355,'⚙',27,ink)}
<path d="M309 300H433L486 369H255Z" fill="url(#beam)" style="filter:blur(3px)"/>
<ellipse cx="371" cy="371" rx="118" ry="5" fill="#fff4a7" style="filter:blur(4px)"/>
${rect(365,263,11,102,gold)}${rect(326,356,90,13,gold)}${disc(371,231,11,gold)}
${glow(369,294,148,'fire')}<path d="M337 234H404L440 300Q370 318 302 300Z" fill="#ffcf60" stroke="#9c5227" stroke-width="5"/><ellipse cx="371" cy="300" rx="65" ry="9" fill="#fff6a6"/>${glow(370,299,82,'fire')}
${glow(767,172,195,'fire')}
<g transform="translate(767 548) scale(1.055) translate(-767 -548)" style="filter:drop-shadow(0 0 8px #ffb43999)">
${frame(701,143,132,388,wood)}${frame(724,227,86,245,ink)}
${rect(763,226,8,184,gold)}${disc(767,403,36,gold)}${disc(767,403,27,wood)}${label(767,415,'✴',36)}
${disc(767,155,86,wood)}${disc(767,66,13,gold)}
<g transform="translate(767 155)">${wound?face(8,35):face(10,10)}</g>
${[226,484,529].map(y=>rect(678,y,178,19,wood)+rect(682,y,178,4,gold)).join('')}
</g>
${frame(887,105,181,422,won?'#b6efff':wood)}
${won?glow(965,345,318,'blue')+'<path fill="#a7e9ff77" d="M890 526H1065L1100 680H620Z"/><path fill="url(#wood)" d="M1068 105L1020 54V570L1068 527Z"/>':frame(910,138,134,171,'#47212a')+frame(910,349,134,147,'#44202a')+label(977,242,'☾',66)+disc(912,337,14,gold)}
${rect(196,391,178,175,metal,'#101124',13)}${rect(207,402,156,151,metal,'#839296',9)}
${[416,539].map(y=>disc(222,y,5,gold)+disc(348,y,5,gold)).join('')}
<circle class="lock-light" cx="283" cy="475" r="55"/>
${disc(283,475,54,ink)}${disc(283,475,48,gold)}${disc(283,475,41,metal)}
${repeat(24,i=>`<path transform="rotate(${i*15} 283 475)" d="M283 436v9" stroke="#ffe6ae" stroke-width="3"/>`)}
${disc(283,475,25,gold)}${disc(283,475,17,metal)}
<rect width="1100" height="680" fill="url(#shade)" pointer-events="none"/>
 ${won?'':'<rect class="lock-light" x="926" y="259" width="130" height="185" rx="5"/>'+rect(927,260,128,183,gold)+rect(932,265,118,173,metal)+
rect(940,274,102,37,'#061d26','#63ffe0')+
'<g style="filter:drop-shadow(0 0 4px #34ffce);font:bold 27px monospace">'+label(991,302,'0 0 0 0',23,'#92ffdf')+'</g>'+
repeat(12,i=>{
 const x=940+i%3*35,y=318+Math.floor(i/3)*29
 return rect(x,y,31,25,'#f4cd88')+label(x+15,y+20,'123456789*0#'[i],21,ink)
})}
${repeat(37,i=>`<circle cx="${273+i*79%234}" cy="${201+i*31%167}" r="${.5+i%2}" fill="#fff0bc" opacity=".66"/>`)}
<g pointer-events="none" opacity=".78" style="filter:blur(4px)">
${foregroundGear(24,706,1.22)}${foregroundGear(1104,684,.98)}
</g>
</svg>`}
