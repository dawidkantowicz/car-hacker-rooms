/* Everything that moves on the site: the drawn car, both playable rooms, the library, progress and navigation.
   The words live in content.js and index.html, so you rarely need to change this file. */
{
const $=i=>document.getElementById(i),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

/* ---------- content ---------- */
const RED='#ff5557',CREAM='#f3f0e9',DENIM='#b8cadb',GREY='#9aa0a9';
/* id: name, x, y, colour, network, job, reach, why, label x, label y, leader end y */
const ECU={
 brakes:['Brake control',182,246,RED,'Driving network','Reads the wheel sensors and stops the wheels from locking. The speed reading starts here too.','Nothing directly.','A false message here is a safety problem, not a nuisance.',150,176],
 engine:['Engine',285,238,RED,'Driving network','Controls fuel, ignition and idle speed.','Nothing directly.','Tuners and thieves both want to change its software.',276,160],
 steer:['Steering',400,270,RED,'Driving network','Adds force when you turn the wheel. Lane and parking assist steer through it.','Nothing directly.','Whoever can send it believable commands could move the wheel.',392,126],
 cluster:['Instrument cluster',478,214,RED,'Driving network','Shows speed, warnings and indicators.','Nothing directly.','It shows what the network tells it, and usually can’t check whether that’s true.',470,60],
 info:['Infotainment',566,238,DENIM,'Connected network','Runs the screen, maps, radio and phone pairing.','Bluetooth, Wi-Fi, USB.','In 2015 two researchers started from a Jeep Cherokee’s infotainment unit and got as far as its brakes and steering.',655,24],
 tele:['Telematics',800,128,DENIM,'Connected network','The car’s own phone: emergency calls, app commands, updates.','The mobile network.','It can be reached from far away, so one flaw can affect many cars at once.',812,60],
 gate:['Gateway',650,270,CREAM,'All networks','Passes messages between the networks and blocks the ones that shouldn’t cross.','Nothing directly.','Get past it and the networks stop being separate.',700,428],
 body:['Body control',560,300,CREAM,'Comfort network','Handles locks, lights, windows and wipers, and often listens for the key.','The key’s radio signal.','It decides whether the doors open, so car thieves aim here.',560,428],
 obd:['OBD-II port',440,322,GREY,'Diagnostics','A socket, not a computer. Garages plug in here to read fault codes.','Anyone sitting in the car.','It’s a direct way in for someone with a cable.',400,428]};
const END={phone:['Phone app',1010,40],lock:['Door lock',800,240],tail:['Brake lights',1062,240],wheel:['Wheel sensor',285,322],tool:['Garage laptop',300,400]};
const TRUNK='L222 246L234 238H336Q352 238 352 254Q352 270 366 270';
const TRIPS=[
 ['Unlock from the phone',['phone','tele','gate','body','lock'],'M1010 40L800 128H704Q692 128 692 140V200Q692 214 678 214H664Q650 214 650 228V290Q650 300 640 300H560H744Q760 300 760 284V256Q760 240 776 240H800'],
 ['Show the speed',['wheel','brakes','cluster'],'M285 322L182 246'+TRUNK+'H478V214'],
 ['Press the brake pedal',['brakes','gate','body','tail'],'M182 246'+TRUNK+'H650V290Q650 300 640 300H560H744Q760 300 760 284V256Q760 240 776 240H1062'],
 ['Read a fault code',['tool','obd','gate','engine'],'M300 400L440 322H656Q666 322 666 312V285L650 270H366Q352 270 352 254Q352 238 336 238H285']];

const QS={
q1:[
 ['ecu','What does ECU stand for?',['electroniccontrolunit'],'It’s in bold in the text above.','Right. You’ll see the short form everywhere from now on.'],
 ['last','You unlock the car from the phone. Which computer handles the message last, before the lock moves?',['bodycontrol','body','bcm','bodycontrolmodule'],'Press “Unlock from the phone” and read the name just before the door lock.','Right. Body control is the one that works the locks.'],
 ['speed','Which computer tells the instrument cluster how fast you’re going?',['brakes','brake','abs','brakecontrol','esp','esc'],'Press “Show the speed” and read the name just before the instrument cluster.','Right. It already counts wheel turns, so it knows the speed.'],
 ['cross','Every message that crosses from one network to another goes through one computer. Which?',['gateway','centralgateway'],'Compare the routes. Which name keeps showing up in the middle?','Right. That makes it both a guard and a target.'],
 ['remote','You’re an attacker in another country. Which computer would you try first?',['telematics','telematicsunit','tcu','infotainment'],'Click through them and look at what each can be reached by.','Good pick. It has a connection to the outside world.']],
q6:[
 ['id','Which ID changes when you move the stalk?',['2b6'],'Run cansniffer -c vcan0, then press Left and Stalk off a few times. Ignore rows that change by themselves.','That’s the one. Everything about the indicators is in this frame.'],
 ['byte','What is the first data byte while the left signal is on?',['01','1'],'Keep cansniffer running, press Left, and read that row.','Right. Now you know both halves of the frame you need.'],
 ['flag','Turn the stalk off and light the left arrow with your own frame. What’s the flag?',['chthedashbelievesanyone','thedashbelievesanyone'],'Stop the sniffer. The format is cansend vcan0 ID#DATA, for example cansend vcan0 123#00000000. Use your ID, and four bytes starting with 01.','You just controlled a car part by sending a message to it.'],
 ['auth','Does a CAN frame say who sent it?',['no','nope','itdoesnt'],'Look at the three parts of a frame in the text above.','Exactly. The dashboard believed you because it can’t tell the difference. The arrow went dark again because the real ECU kept sending “off”.'],
 ['replay','Round two: turn on signed messages, record a real 2B6 frame and send an exact copy. The dashboard calls your frame one word. Which?',['replayed','replay'],'Press Left, run candump vcan0,2B6:7FF, then press Stop and click one of the lines to load it as a command. Turn the stalk off before you send it.','Right. The signature was genuine, but its counter had been used already. That’s why a signature alone isn’t enough.']]};

const KIND={Video:'M4 5h16v14H4zM10 9l5 3-5 3z',Guide:'M6 3h9l4 4v14H6zM9 11h7M9 15h7',Course:'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5',Tool:'M14 6a4 4 0 0 1 5-1l-3 3 1 2 2 1 3-3a4 4 0 0 1-6 5l-8 8-3-3 8-8a4 4 0 0 1 1-4z',Practice:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM12 12h.01',Standard:'M5 21h14M12 3v18M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z',Book:'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14',Community:'M9 11a3 3 0 1 0 0-6a3 3 0 0 0 0 6zM3 20c0-4 3-6 6-6s6 2 6 6M16 5a3 3 0 0 1 0 6M18 14c2 1 3 3 3 6'};

/* ---------- state ---------- */
const KEY='carhacker-demo-1';let done={};
try{done=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(done))}catch{}};
const count=q=>QS[q].filter(x=>done[q+x[0]]).length;

function drawMap(){
 $('map').innerHTML=PATHS.map(([n,d,rs],i)=>`<div class="path"><header><h3 style="font-size:26px">Part ${i+1}: ${n}</h3><p>${d}</p></header><ul class="bus${rs.length>3?' four':''}" style="--n:${rs.length}">`+rs.map(([k,t,x,i])=>{
  const q='q'+k,on=QS[q],c=on&&count(q),st=STUDY['room-'+k],n=st&&st[5].filter((_,j)=>done['c-room-'+k+'-'+j]).length,b=on?(c?c+' of '+on.length+' answered':'Play this room'):n?n+' of '+st[5].length+' checked':'Study page';
  const inner=`<span class="t"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${i}"/></svg>Room ${k}</span><h3>${t}</h3><p>${x}</p><b>${b}</b>`;
  return `<li class="${on?'on':''}"><a class="room" href="#room-${k}">${inner}</a></li>`}).join('')+'</ul></div>').join('');
 $('score').textContent=ROOMS.filter(x=>full(x[0])).length+' of '+ROOMS.length+' rooms done';drawStart();drawPick();
}

const norm=s=>s.toLowerCase().replace(/^\s*0x/,'').replace(/[^a-z0-9]/g,'');
/* "the brake ECU" and "brake control unit" both count as "brake" */
const plain=s=>norm(s.toLowerCase().replace(/\b(the|an?|ecu|computer|module|unit|control|controller|system)\b/g,''));
function drawQs(q,next,label){
 const box=$(q);
 box.innerHTML='<h2>Questions</h2>'+QS[q].map(([id,t,a,h,ok])=>`<form class="q" data-id="${id}"><label for="${q+id}">${t}</label><div class="f"><input id="${q+id}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Your answer"><button>Check</button></div><output></output><details><summary>Hint</summary><p>${h}</p></details></form>`).join('')+`<div class="fin" hidden><h3>Room finished</h3><a class="btn" href="${next}">${label}</a></div>`;
 box.querySelectorAll('form').forEach((f,i)=>{
  const [id,,a,,ok]=QS[q][i],inp=f.querySelector('input'),out=f.querySelector('output'),k=q+id;
  const win=()=>{f.classList.add('won');inp.value=done[k];inp.readOnly=true;inp.tabIndex=-1;f.querySelector('button').hidden=true;f.querySelector('details').hidden=true;out.textContent=ok};
  if(done[k])win();
  inp.oninput=()=>{if(!done[k])out.textContent=''};
  f.onsubmit=e=>{e.preventDefault();if(done[k])return;const v=norm(inp.value);
   if(!v)out.textContent='Type an answer first.';
   else if(a.includes(v)||a.includes(plain(inp.value))){done[k]=inp.value.trim();save();win();finish();drawMap()}
   else out.textContent='Not quite. Try again, or open the hint.'};
 });
 const finish=()=>{box.querySelector('.fin').hidden=count(q)<QS[q].length};finish();
}

/* ---------- room 1 ---------- */
const PINS='M-9 -15V-21M0 -15V-21M9 -15V-21M-9 15V21M0 15V21M9 15V21';
const chipArt='<path d="'+PINS+'"/><rect x="-15" y="-15" width="30" height="30" rx="5"/>';
$('herochips').innerHTML=Object.values(ECU).map(e=>`<g class="chip" style="cursor:default;--c:${e[3]}" transform="translate(${e[1]} ${e[2]})">${chipArt}</g>`).join('');
$('chips').innerHTML=Object.entries(ECU).map(([k,e])=>{const up=e[9]<e[2],ly=up?e[9]+8:e[9]-24;
 return `<g class="chip" id="c-${k}" data-k="${k}" role="button" tabindex="0" aria-label="${e[0]}" style="--c:${e[3]}"><line x1="${e[1]}" y1="${e[2]+(up?-22:22)}" x2="${e[8]}" y2="${ly}"/><g transform="translate(${e[1]} ${e[2]})"><circle r="32"/>${chipArt}</g><text x="${e[8]}" y="${e[9]}" text-anchor="middle">${e[0]}</text></g>`}).join('');
$('picks').innerHTML=Object.entries(ECU).map(([k,e])=>`<button data-k="${k}" aria-pressed="false">${e[0]}</button>`).join('');
$('trips').innerHTML=TRIPS.map((t,i)=>`<button data-t="${i}">${t[0]}</button>`).join('');
function pick(k){
 const e=ECU[k];document.querySelectorAll('#chips .chip').forEach(c=>c.classList.toggle('sel',c.dataset.k===k));
 document.querySelectorAll('#picks button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));
 $('info').style.setProperty('--c',e[3]);
 $('info').innerHTML=`<h3>${e[0]}</h3><p>${e[5]}</p><p><span>Network:</span> ${e[4]}</p><p><span>Reachable by:</span> ${e[6]}</p><p><span>Why attackers care:</span> ${e[7]}</p>`;
}
const onPick=e=>{const c=e.target.closest('[data-k]');if(c){clear();pick(c.dataset.k)}};
$('chips').onclick=onPick;$('picks').onclick=onPick;
$('chips').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onPick(e)}};
let anim=0;
function clear(){cancelAnimationFrame(anim);$('dot').setAttribute('hidden','');$('ends').innerHTML='';document.querySelectorAll('.chip.lit').forEach(c=>c.classList.remove('lit'))}
function trip(i){
 clear();const [,stops,d]=TRIPS[i],P=document.createElementNS('http://www.w3.org/2000/svg','path');P.setAttribute('d',d);
 document.querySelectorAll('#chips .chip').forEach(c=>c.classList.remove('sel'));
 const at=s=>ECU[s]||END[s];
 $('hop').innerHTML=stops.map(s=>`<li>${at(s)[0]}</li>`).join('');
 $('ends').innerHTML=stops.filter(s=>END[s]).map(s=>`<circle cx="${END[s][1]}" cy="${END[s][2]}" r="13" fill="#111214" stroke="#fff" stroke-width="4"/>`+(s==='phone'||s==='tool'?`<text class="lbl" x="${END[s][1]+(s==='phone'?24:-24)}" y="${END[s][2]+8}" text-anchor="${s==='phone'?'start':'end'}">${s==='phone'?'Phone':'Laptop'}</text>`:'')).join('');
 const L=P.getTotalLength(),N=400,pos=[];let from=0;
 for(const s of stops){const [,x,y]=at(s);let b=from,m=1e9;for(let j=from;j<=N;j++){const p=P.getPointAtLength(L*j/N),q=Math.hypot(p.x-x,p.y-y);if(q<m-.5){m=q;b=j}}pos.push(b/N);from=b}
 const li=$('hop').children,show=t=>pos.forEach((p,j)=>{if(t>=p-.004){li[j].classList.add('lit');$('c-'+stops[j])?.classList.add('lit')}});
 if(reduce.matches){show(1);return}
 const dot=$('dot');dot.removeAttribute('hidden');const dur=Math.max(2200,L*3);let t0;
 const step=n=>{t0??=n;const t=Math.min(1,(n-t0)/dur),p=P.getPointAtLength(L*t);dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);show(t);if(t<1)anim=requestAnimationFrame(step);else dot.setAttribute('hidden','')};
 anim=requestAnimationFrame(step);
}
$('trips').onclick=e=>{const b=e.target.closest('[data-t]');if(b)trip(+b.dataset.t)};
$('hop').innerHTML='<li class="lit" style="font-weight:400">Pick one and watch which computers it passes.</li>';
pick('gate');

/* ---------- room 6: the simulated car ---------- */
const pol=(cx,cy,r,a)=>[cx+r*Math.sin(a),cy-r*Math.cos(a)],A0=-2.36,A1=2.36;
$('ticks').innerHTML=[[180,220,20,1],[540,8,1,1]].map(([cx,max,st])=>{let s=`<circle cx="${cx}" cy="160" r="126" fill="#141619" stroke="#565b64" stroke-width="3"/>`;
 for(let v=0;v<=max;v+=st){const a=A0+(A1-A0)*v/max,p=pol(cx,160,118,a),q=pol(cx,160,103,a),t=pol(cx,160,80,a);s+=`<path d="M${p}L${q}" stroke="#f3f0e9" stroke-width="3"/>`+(max===8||v%40===0?`<text x="${t[0]}" y="${t[1]+7}" text-anchor="middle" font-size="20" font-weight="600">${v}</text>`:'')}
 return s+(max===8?`<text x="${cx}" y="236" text-anchor="middle" font-size="16" style="fill:#b9bcc2">rpm × 1000</text>`:'')}).join('');
const car={sig:0,drive:false,open:false,spd:0,rpm:800,inj:0,injT:0,spdT:0,spdV:0,doorT:0,doorV:0},n={};
const r8=x=>Math.max(0,Math.min(255,x|0)),cnt=k=>n[k]=((n[k]||0)+1)&255,rnd=m=>Math.random()*m|0;
const BUS=[
 ['095',200,()=>[128,0,7,244,0,0,0,cnt('a')]],
 ['0F1',100,()=>[r8(car.rpm>>8),car.rpm&255,0,cnt('b')]],
 ['133',200,()=>[0,0,0,0,160+rnd(6)]],
 ['1A0',100,()=>{const v=car.spd*100|0;return[0,0,r8(v>>8),v&255,0,0,rnd(4),cnt('c')]}],
 ['21E',500,()=>[3,142+rnd(2),50,120,0,0]],
 ['2B6',200,()=>car.sec?signed():[car.sig,0,0,0]],
 ['305',500,()=>[128,cnt('d')&15]],
 ['35D',300,()=>[0,0,car.open?0:15,0,0,0]],
 ['40C',500,()=>[2,0,0,0,30,16,0,0]],
 ['4D1',1000,()=>[cnt('e'),0,255]]].map(([id,p,f])=>({id,p,f,t:rnd(p)}));
const sent=new Set();
/* a toy signature: it only has to be unpredictable enough to teach the idea */
function signed(){const c=car.ctr=(car.ctr||rnd(9999))+1;let x=2166136261^car.key;for(const b of[43,6,car.sig,c>>8&255,c&255])x=Math.imul(x^b,16777619);
 x=Math.imul(x^x>>>16,0x85ebca6b);x=Math.imul(x^x>>>13,0xc2b2ae35);x=(x^x>>>16)>>>0; /* mix, so one new count changes every byte */
 const d=[car.sig,0,0,c&255,x>>>24,x>>>16&255,x>>>8&255,x&255];if(sent.size>5000)sent.clear();sent.add(hex(d).join(''));return d}
car.key=rnd(1e9);
const hex=a=>a.map(b=>b.toString(16).toUpperCase().padStart(2,'0'));
let lines=[],mode=null,filt=null,seen={},dirty=true,hist=[],hi=0;
const small=matchMedia('(max-width:480px)'); /* phones get shorter lines, so frames fit */
const say=(t,c='')=>{lines.push([t,c]);if(lines.length>160)lines.splice(0,lines.length-160);dirty=true};
function frame(id,data,mine){
 const h=hex(data),now=performance.now(),s=seen[id]??={h:[],t:[]};
 h.forEach((b,i)=>{if(s.h[i]!==undefined&&s.h[i]!==b)s.t[i]=now});s.h=h;
 if(mode==='dump'&&(!filt||(parseInt(id,16)&filt[1])===(filt[0]&filt[1])))say(`  vcan0  ${id}   [${h.length}]  ${h.join(' ')}`);
 if(mine){
  if(id==='2B6'&&car.sec){say('Dashboard: rejected. This frame is '+(sent.has(h.join(''))?'replayed: its counter was already used.':data.length<8?'unsigned: anyone could have sent it.':'forged: the signature doesn’t match.'),'e');return}
  if(id==='2B6'&&data[0]&3){car.inj=data[0]&3;car.injT=now+900;if(data[0]&1&&car.sig!==1){if($('flag').hidden){$('flag').hidden=false;say('Indicator on, stalk untouched. Flag: CH{the_dash_believes_anyone}','w')}}}
  if(id==='1A0'&&data.length>3){car.spdV=Math.min(220,(data[2]*256+data[3])/100);car.spdT=now+900}
  if(id==='35D'&&data.length>2){car.doorV=data[2]===0;car.doorT=now+900}
 }
}
function tick(){
 car.spd+=((car.drive?50:0)-car.spd)*.03;if(car.spd<.05)car.spd=0;car.rpm=800+car.spd*26+rnd(12);
 for(const m of BUS)if((m.t+=50)>=m.p){m.t=0;frame(m.id,m.f())}
 const now=performance.now(),blink=reduce.matches||now%800<440,sp=now<car.spdT?car.spdV:car.spd,on=now<car.injT?car.inj:0,op=now<car.doorT?car.doorV:car.open;
 $('L').classList.toggle('lit',!!(on&1||car.sig===1&&blink));$('R').classList.toggle('lit',!!(on&2||car.sig===2&&blink));
 const rot=(v,m)=>((A0+(A1-A0)*v/m)*57.2958).toFixed(1);
 $('n1').setAttribute('transform',`translate(180 160) rotate(${rot(sp,220)})`);$('n2').setAttribute('transform',`translate(540 160) rotate(${rot(car.rpm/1000,8)})`);
 $('kmh').textContent=Math.round(sp);$('lock').textContent=op?'Doors unlocked':'Doors locked';
 paint(now);
}
let last=0;
function paint(now){
 if(mode!=='sniff'&&!dirty||now-last<100)return;last=now;dirty=false;const o=$('out');
 if(mode==='sniff'){o.innerHTML='<span class="c">$ cansniffer -c vcan0</span>\n\n'+Object.keys(seen).sort().map(id=>`  ${id}   `+seen[id].h.map((b,i)=>now-(seen[id].t[i]||-9e9)<700?`<mark>${b}</mark>`:b).join(' ')).join('\n');return}
 const f=document.createDocumentFragment();for(const [t,c] of lines){const s=document.createElement('span');s.className=c||(!mode&&t.startsWith('  vcan0')?'f':'');s.textContent=(small.matches?t.startsWith('  vcan0')?t.trim().replace(/ {2,}/g,' '):t.replace(/(\S) {2,}/g,'$1\n  '):t)+'\n';f.append(s)}
 o.replaceChildren(f);o.scrollTop=o.scrollHeight;
}
function halt(){if(mode){mode=null;filt=null;say('^C')}}
function exec(raw){
 const c=raw.trim();if(!c)return;halt();say('$ '+c,'c');hist.push(c);hi=hist.length;let m;
 if(/^help$/i.test(c)){['candump vcan0               print every frame','candump vcan0,1A0:7FF       print one ID only','cansniffer -c vcan0         one row per ID, changes marked','cansend vcan0 123#00000000  send a frame','clear                       empty the screen'].forEach(x=>say(x))}
 else if(/^clear$/i.test(c)){lines=[];dirty=true}
 else if(m=c.match(/^candump\s+vcan0(?:,([0-9a-f]{1,3}):([0-9a-f]{1,3}))?$/i)){filt=m[1]?[parseInt(m[1],16),parseInt(m[2],16)]:null;mode='dump'}
 else if(/^cansniffer(\s+-c)?\s+vcan0(\s+-c)?$/i.test(c)){for(const k in seen)seen[k].t=[];mode='sniff'}
 else if(m=c.match(/^cansend\s+vcan0\s+([0-9a-f]{3})#((?:[0-9a-f]{2}\.?){0,8})$/i)){const d=(m[2].match(/[0-9a-f]{2}/gi)||[]).map(x=>parseInt(x,16));frame(m[1].toUpperCase(),d,true)}
 else if(/^cansend\b/i.test(c)){say('Wrong frame format. Use cansend vcan0 ID#DATA','e');say('The ID is 3 hex digits, and every byte is 2 hex digits.','e')}
 else if(/^(candump|cansniffer)\b/i.test(c))say('Which interface? This car is on vcan0.','e');
 else say(c.split(/\s+/)[0]+': command not found. Type help to see what works here.','e');
}
$('cli').onsubmit=e=>{e.preventDefault();exec($('cmd').value);$('cmd').value=''};
$('stop').onclick=()=>{halt();dirty=true};
$('out').onclick=e=>{const m=e.target.className==='f'&&e.target.textContent.match(/vcan0\s+(\w+)\s+\[\d\]\s+([\w ]+)/);if(m){$('cmd').value='cansend vcan0 '+m[1]+'#'+m[2].replace(/ /g,'');$('cmd').focus()}};
$('sec').onclick=e=>{car.sec=!car.sec;e.target.setAttribute('aria-pressed',car.sec);e.target.textContent=car.sec?'Signed messages are on':'Turn on signed messages';say(car.sec?'The indicator ECU now signs every frame.':'Signing is off again.','w')};
$('cmd').onkeydown=e=>{
 if(e.ctrlKey&&e.key==='c'&&e.target.selectionStart===e.target.selectionEnd){e.preventDefault();halt()}
 else if(e.key==='ArrowUp'&&hi>0){e.preventDefault();e.target.value=hist[--hi]}
 else if(e.key==='ArrowDown'&&hi<hist.length){e.preventDefault();e.target.value=hist[++hi]||''}};
const CMDS=['help','candump vcan0','cansniffer -c vcan0','cansend vcan0 '];
$('cmds').innerHTML=CMDS.map((c,i)=>`<button data-c="${i}">${c}</button>`).join('');
$('cmds').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=CMDS[b.dataset.c];if(c.endsWith(' ')){$('cmd').value=c;$('cmd').focus()}else exec(c)};
const stalk=v=>{car.sig=v;document.querySelectorAll('#stalk button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.s===v))};
$('stalk').onclick=e=>{const b=e.target.closest('[data-s]');if(b)stalk(+b.dataset.s)};stalk(0);
$('drive').onclick=e=>{car.drive=!car.drive;e.target.textContent=car.drive?'Stop the car':'Drive'};
$('doors').onclick=e=>{car.open=!car.open;e.target.textContent=car.open?'Lock doors':'Unlock doors'};
$('copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText($('cp').textContent);b.textContent='Copied'}catch{getSelection().selectAllChildren($('cp'));b.textContent='Selected, now press copy'}setTimeout(()=>b.textContent='Copy commands',2000)};

/* ---------- library and study pages ---------- */
const LV=['','Beginner','Intermediate','Advanced'];
const item=(id,step)=>{const [t,u,k,,l,w,p]=LIB[id],d=done['l-'+id];
 return `<li class="${d?'ok':''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${KIND[k]}"/></svg><div>${step?`<span class="st">${step}</span>`:''}<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a><div>${w}</div><div class="m">${k}, ${LV[l].toLowerCase()}${p?', paid':''}</div></div><label class="done"><input type="checkbox" data-d="l-${id}"${d?' checked':''} aria-label="Done: ${t}">Done</label></li>`};
function drawStudy(v){
 const [par,t,pr,idea,steps,checks,nx,nl,jobs]=STUDY[v],dir=!!jobs,n=v.slice(5);
 let prev='';
 $('study').innerHTML=`<header class="band top"><div class="in"><p class="crumb"><a href="#${dir?'directions':'paths'}">${par}</a>${dir?'':', room '+n}</p><h1>${t}</h1><p>${pr}</p></div></header>
<section class="band paper"><div class="in split"><div class="idea"><h2>The idea</h2>${idea.map(p=>`<p>${p}</p>`).join('')}${dir?`<p><b>Not sure it’s for you? Try this first.</b> ${TRY[v][2]}</p>`:''}<div class="words">${words(v)}</div></div><div><h2>Work through these in order</h2><ul class="res">${steps.map(([s,id])=>{const h=item(id,s===prev?'':s);prev=s;return h}).join('')}</ul></div></div></section>
<section class="band dark"><div class="in checks"><div><h2>You’re done when you can tick these</h2><div style="margin-top:16px">${checks.map((c,i)=>{const k='c-'+v+'-'+i;return `<label class="ck"><input type="checkbox" data-d="${k}"${done[k]?' checked':''}><span>${c}</span></label>`}).join('')}</div></div>
<div>${dir?`<h2>Jobs it leads to</h2><ul class="jobs">${jobs.map(j=>`<li>${j}</li>`).join('')}</ul>`:'<h2>Playable version</h2><p style="margin-top:12px;color:var(--dim)">Not built yet. Until then, tick something only when you could show it to another person.</p>'}<a class="btn go" style="margin-top:20px" href="#${nx}">${nl}</a></div></div></section>`+(ASK[v]?`<section class="band paper"><div class="in split"><div><h2>Could you answer this in an interview?</h2><p style="margin-top:12px">Say your answer out loud first. Then open the question and see what you left out.</p></div><div>${ASK[v].map(([q,a])=>`<details class="iv"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`:'');
}
const words=v=>`<h3>Words you’ll meet</h3><dl>${WORDS[v].map(w=>`<div><dt>${GLOSS[w][0]}</dt><dd>${GLOSS[w][1]}</dd></div>`).join('')}</dl>`;
for(const k of ['room-1','room-6'])$('w-'+k).innerHTML=words(k);
$('gl').innerHTML=Object.values(GLOSS).sort((a,b)=>a[0].localeCompare(b[0],'en')).map(g=>`<div><dt>${g[0]}</dt><dd>${g[1]}</dd></div>`).join('');
$('fbc').onclick=async e=>{const b=e.target,f=$('fb');if(!f.value.trim()){f.focus();return}try{await navigator.clipboard.writeText(f.value);b.textContent='Copied'}catch{f.select();b.textContent='Selected, now press copy'}setTimeout(()=>b.textContent='Copy my note',2000)};
/* progress: a room is finished when every question or checkbox is */
const ROOMS=PATHS.flatMap(p=>p[2]);
const full=k=>QS['q'+k]?count('q'+k)===QS['q'+k].length:STUDY['room-'+k][5].every((_,j)=>done['c-room-'+k+'-'+j]);
function drawStart(){
 const miss=START.findIndex((_,i)=>!done['s-'+i]),any=START.some((_,i)=>done['s-'+i]),from=miss<0?11:START[miss][1];
 $('ticks').innerHTML=START.map(([t],i)=>`<label class="ck"><input type="checkbox" data-d="s-${i}"${done['s-'+i]?' checked':''}><span>${t}</span></label>`).join('');
 const room=ROOMS.find(x=>x[0]===from);
 $('where').innerHTML=room?`<h3>${any?'You can start with room '+from:'Start with room 1'}</h3><p>${room[1]}. ${room[2]}</p><a class="btn go" href="#room-${from}">Open room ${from}</a>`:`<h3>You know the basics already</h3><p>Play room 6 for fun, then try the three directions.</p><a class="btn go" href="#directions">See the directions</a>`;
 const begun=ROOMS.some(x=>full(x[0])||Object.keys(done).some(k=>k.startsWith('q'+x[0]+'')&&QS['q'+x[0]]||k.startsWith('c-room-'+x[0]+'-'))),nx=ROOMS.find(x=>x[0]>=(any&&room?from:1)&&!full(x[0]))||ROOMS.find(x=>!full(x[0]));
 $('cont').textContent=!nx?TRY[done.dir]?'Open '+STUDY[done.dir][1].toLowerCase():'Try the three directions':begun?'Continue with room '+nx[0]:'Start room '+nx[0];$('cont').href=nx?'#room-'+nx[0]:TRY[done.dir]?'#'+done.dir:'#directions';
}
/* directions: one small task from each, then pick */
$('dirs').innerHTML=Object.keys(TRY).map(k=>`<div><h3>${STUDY[k][1]}</h3><p>${TRY[k][0]}</p><p class="learn">${TRY[k][1]}</p><div class="try"><b>Try it</b><p>${TRY[k][2]}</p></div><a class="btn" href="#${k}">Open this direction</a></div>`).join('');
$('dirpick').innerHTML=Object.keys(TRY).map(k=>`<button data-dir="${k}">${TRY[k][3]}</button>`).join('')+'<button data-dir="none">I still can’t tell</button>';
$('dirpick').onclick=e=>{const d=e.target.dataset?.dir;if(d){done.dir=d;save();drawMap()}};
function drawPick(){
 const d=done.dir,k=TRY[d]?d:'pentester',name=STUDY[k][1].toLowerCase();
 for(const b of $('dirpick').children)b.setAttribute('aria-pressed',b.dataset.dir===d);
 $('dirout').innerHTML=d?`<p>${d==='none'?UNSURE:'That’s the '+name+' direction.'} ${SWITCH}</p><a class="btn go" href="#${k}">Open ${name}</a>`:'';
}
let kind='All';
function drawLib(){
 const q=$('libq').value.trim().toLowerCase(),ks=['All',...Object.keys(KIND)],hit=Object.keys(LIB).filter(i=>(kind==='All'||LIB[i][2]===kind)&&(!q||q.split(/\s+/).every(w=>(LIB[i].join(' ')+' '+LV[LIB[i][4]]).toLowerCase().includes(w))));
 $('kinds').innerHTML=ks.map(k=>`<button data-kind="${k}" aria-pressed="${k===kind}">${k==='All'?'Everything':{Community:'Communities',Practice:'Practice'}[k]||k+'s'}</button>`).join('');
 const tops=[...new Set(hit.map(i=>LIB[i][3]))];
 $('libout').innerHTML=tops.map(t=>`<div class="grp"><h2>${t}</h2><ul class="res">${hit.filter(i=>LIB[i][3]===t).map(i=>item(i)).join('')}</ul></div>`).join('')||'<h2>Nothing matches</h2><p style="margin-top:10px">Try a shorter word, or choose Everything.</p>';
 const all=Object.keys(LIB).length,dn=Object.keys(LIB).filter(i=>done['l-'+i]).length;
 $('libintro').textContent=(hit.length===all?all+' picked resources':hit.length+' of '+all+' resources')+(dn?', '+dn+' done':'')+'. Collected on 24 December 2026. The descriptions are a first draft, based on each source’s own summary.';
}
$('kinds').onclick=e=>{const b=e.target.closest('[data-kind]');if(b){kind=b.dataset.kind;drawLib();$('kinds').querySelector('[aria-pressed=true]').focus()}};
$('libq').oninput=drawLib;$('libx').onclick=()=>{$('libq').value='';kind='All';drawLib();$('libq').focus()};
addEventListener('change',e=>{const k=e.target.dataset?.d;if(!k)return;if(e.target.checked)done[k]=1;else delete done[k];save();e.target.closest('.res li')?.classList.toggle('ok',e.target.checked);drawMap();if(k.startsWith('s-'))document.querySelector(`[data-d="${k}"]`)?.focus()});
const drawMore=()=>{for(const k in MORE)$('more-'+k).innerHTML=MORE[k].map(i=>item(i)).join('')};

/* ---------- navigation ---------- */
let timer=0;
function route(first){
 const h=location.hash.slice(1),v=['room-1','room-6','library','glossary','about'].includes(h)?h:Object.hasOwn(STUDY,h)?'study':'home';
 if(v==='study')drawStudy(h);if(v==='library')drawLib();drawMore();
 for(const m of ['home','room-1','room-6','study','library','glossary','about'])$(m).hidden=m!==v;
 document.title=(v==='study'?STUDY[h][1]+' · ':{library:'Library · ',glossary:'Glossary · ',about:'About · '}[v]||'')+'Car Hacker rooms';
 clearInterval(timer);timer=v==='room-6'?setInterval(tick,50):0;
 if(v==='home'&&['paths','directions','start'].includes(h))$(h).scrollIntoView();else if(first!==true||v!=='home')scrollTo(0,0);
}
const draw=()=>{drawMap();drawQs('q1','#room-2','Next: How cars get hacked');drawQs('q6','#room-7','Next: open the doors');$('libn').textContent='A library of '+Object.keys(LIB).length+' picked resources'};
$('reset').onclick=()=>{done={};save();$('flag').hidden=true;draw();route()};
function start(d){
 if(d&&d.done)done=d.done;if(d&&(d.kind==='All'||KIND[d.kind]))kind=d.kind;draw();
 if(d&&d.typed)for(const [i,v] of d.typed){const e=$(i);if(e&&!e.readOnly)e.value=v}
 say('This terminal is connected to the simulated car. Start by pressing help.');
 addEventListener('hashchange',route);route(true);
}
const hot=window.claude?.hot;
hot?.snapshot(()=>({done,kind,typed:[...document.querySelectorAll('.q input,#cmd,#libq,#fb')].filter(i=>i.value&&!i.readOnly).map(i=>[i.id,i.value])}));
hot?.ready?hot.ready(start):start(hot?.data??{});
}
