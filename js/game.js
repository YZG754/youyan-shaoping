// 游戏流程/UI/粒子（玩法与原版一致）
let me,foe,sel,acts,busy,uid=0,flask,log=[];
const card=k=>({k,id:++uid,fresh:1});
let dropping=false;
const score=c=>resolve(c.k,flask).steps.reduce((v,{e})=>v+(e.d||0)+(e.s||0)*.6+(e.h&&foe.hp<48?e.h:0)+(e.r||0)*4+((e.b||0)+(e.p||0))*3+(e.q||0)*3,0)+Math.random()*4;
const best=list=>list.map(c=>[score(c),c]).sort((a,b)=>b[0]-a[0])[0][1];
const plan=()=>{foe.intent=C[best(foe.hand).k][3]};
const KIND={阳:'阳离子',阴:'阴离子'};
const draw=(w,n)=>{while(n-->0&&w.hand.length<7)w.hand.push(card(POOL[Math.random()*POOL.length|0]))};
const fill=w=>draw(w,7-w.hand.length);
const COL={Cu:'#2f9cff',Fe:'#d8962a',I:'#a0602a'};
function showFlask(){const chip=(t,h,c)=>`<i class="${c||''}" style="--h:${h}">${t}</i>`;
const cnt=a=>[...a.reduce((m,x)=>m.set(x,(m.get(x)||0)+1),new Map())];
$('flask').innerHTML=cnt(flask.ions).map(([k,n])=>chip((n>1?n:'')+(SPEC[k]||C[k][0]),SPEC[k]?210:C[k][2])).join('')
+cnt(flask.ppt).map(([p2,n])=>chip((n>1?n:'')+p2+'↓',0,'ppt')).join('')||'<span>瓶内是清水</span>';
[...$('flask').children].forEach((el,i)=>{const keys=cnt(flask.ions).map(x=>x[0]);el.onclick=()=>{if(!dropping||busy||i>=keys.length)return;flask.ions.splice(flask.ions.indexOf(keys[i]),1);dropping=false;me.drop=0;sfx('water');showFlask();render()}});
if(S){const k=flask.ions.find(k=>COL[k]);S.liquid(k?COL[k]:'#3fe0d0',flask.ppt.map(p=>(IR.find(r=>r[4]==p)||[])[5]||'#fff'))}}
function start(){[me,foe]=[0,1].map(()=>({hp:60,s:0,b:0,p:0,r:0,rx:0,dmg:0,hand:[]}));fill(me);fill(foe);flask={ions:[],ppt:[]};sel=[];log=[];acts=2;busy=false;dropping=false;me.chain=foe.chain=0;me.drop=1;plan();showFlask();$('ov').style.display='none';$('msg').textContent='离子会留在瓶里，谁引发反应，效果归谁。可连选 2–3 张离子牌预反应后一起投入（耗 2 行动）。';render()}
function panel(el,w,name){$(el).innerHTML=`<div class="row"><b>${name}</b><span class="st">${w.s?'护盾 '+w.s+' ':''}${w.b?'灼烧 '+w.b+' ':''}${w.p?'中毒 '+w.p+' ':''}${w.r?'持续回复 '+w.r:''}</span><span>${Math.max(0,w.hp)} / 60</span></div><div class="bar"><i></i></div>`;const i=$(el).querySelector('i');i.style.width=(w.last??w.hp)/.6+'%';i.offsetWidth;i.style.width=Math.max(0,w.hp)/.6+'%';w.last=Math.max(0,w.hp)}
function render(){panel('foe',foe,`对手 ${foe.hand.length} 张${busy?'':' · 想投：'+(KIND[foe.intent]||foe.intent)}`);panel('me',me,`你（行动 ${acts}）`);
const h=$('hand'),old=new Map([...h.children].map(b=>[+b.dataset.id,b])),keep=new Set(me.hand.map(c=>c.id));
old.forEach((b,id)=>{if(!keep.has(id)){b.remove();old.delete(id)}});
let freshN=0;const selIdx=sel.map(c=>me.hand.indexOf(c));
me.hand.forEach((c,i)=>{let b=old.get(c.id);
if(!b){const[f,n,hue]=C[c.k];b=document.createElement('button');b.className='card';b.style.setProperty('--h',hue);if(RARE.includes(c.k))b.classList.add('rare');
b.innerHTML=`<span class="ord"></span><b>${f}</b><span class="art"><span class="mol">${atoms(c.k).map(a=>`<i style="--a:${AC[a]}"></i>`).join('')||`<em>${f}</em>`}</span></span><small>${n}</small>`;
b.dataset.id=c.id;b.addEventListener('animationend',e=>{if(e.animationName=='deal'){b.classList.remove('deal');b.style.animationDelay=''}});if(c.fresh){b.classList.add('deal');b.style.animationDelay=(freshN++*.06)+'s'}}
c.fresh=0;b.classList.toggle('sel',sel.includes(c));b.classList.toggle('near',!sel.includes(c)&&selIdx.some(j=>Math.abs(i-j)==1));b.querySelector('.ord').textContent=sel.includes(c)?sel.indexOf(c)+1:'';
b.onclick=()=>{if(busy)return;const ion=['阳','阴'].includes(C[c.k][3]),cap=acts>=2?3:1;
if(sel.includes(c))sel=sel.filter(x=>x!=c);
else if(!ion)sel=[c];
else if(sel.length&&!['阳','阴'].includes(C[sel[0].k][3]))sel=[c];
else if(sel.length>=cap){if(cap==1)sel=[c];else{$('msg').textContent='预反应最多选 3 张，再多一次就打穿了';sfx('pick');return}}
else sel=[...sel,c];
sfx('pick');render()};
if(h.children[i]!==b)h.insertBefore(b,h.children[i]||null)});
[...h.children].forEach((b,i,a)=>{const d=i-(a.length-1)/2,cw=b.offsetWidth,R=b.offsetHeight*2.7,gap=Math.min(cw*.62,(h.clientWidth-cw-72)/Math.max(1,a.length-1));b.style.setProperty('--a',d*gap/R*57.3+'deg');b.style.marginLeft=i?(-cw+gap)+'px':'0px'});
if(S){S.foe(foe.hand.length);if(!busy)S.show(sel.map(c=>c.k))}
document.body.classList.toggle('low',me.hp<=20);
$('pot').textContent=!sel.length?'选牌（离子牌可连选 2–3 张预反应）':sel.length==1?'投入 '+C[sel[0].k][0]:`已选 ${sel.length} 张 · 预反应后投入（耗 2 行动）`;
const syn=sel.length>1?synthOf(sel.map(c=>c.k)):null;$('go').textContent=syn?'合成 '+C[syn][0]:sel.length>1?'预反应投入':'投入反应';
if(sel.length>1){let f={ions:[],ppt:[]},st=[];for(const c of sel){const o=resolve(c.k,f);f={ions:o.ions,ppt:o.ppt};st.push(...o.steps)}
$('msg').textContent=syn?'合成预览：'+sel.map(c=>C[c.k][0]).join(' + ')+' → '+C[syn][0]+'（'+C[syn][1]+'），合成牌回到手牌，耗 2 行动':st.length?'预反应预览：'+st.map(x=>x.eq).join('；')+'（'+st.map(x=>text(x.e)).filter(Boolean).join('，')+'）':'预反应预览：这几张之间不反应，投入后留在瓶里'}
$('go').disabled=busy||!acts||!sel.length;$('drop').disabled=busy||!me.drop||!flask.ions.length;$('drop').textContent=dropping?'点离子吸走':'滴管 '+me.drop;
$('flask').classList.toggle('pick',dropping);$('end').disabled=busy}
// 粒子
const cv=$('fx'),g=cv.getContext('2d');let W,H,P=[],last=0,run=false;
function size(){const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}
size();onresize=size;
setTimeout(()=>filter());
const sprites={};
function glow(c){if(!sprites[c]){const s=document.createElement('canvas');s.width=s.height=32;const x=s.getContext('2d'),q=x.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'#fff');q.addColorStop(.25,c);q.addColorStop(1,'transparent');x.fillStyle=q;x.fillRect(0,0,32,32);sprites[c]=s}return sprites[c]}
const FX={boom:[['#ffb347','#ff5e3a','#ffe9a8'],110,7,.12],fire:[['#ff7a2f','#ffc14d','#e8432e'],90,3,-.09],water:[['#5cc8ff','#a9ecff','#3a8dff'],90,4,.1],bubble:[['#8ff5d2','#cfffee','#4fd6c0'],60,2,-.07],flash:[['#ffffff','#dbe8ff','#fff1c2'],120,8,0],gas:[['#b7e34b','#7fbf3f','#e4f59a'],70,1.6,-.015],crystal:[['#c7a6ff','#8fe3ff','#ffffff'],70,4,.05]};
function burst(type,x,y,scale=1){const[cols,n,v,gr]=FX[type];for(let i=0;i<n*scale;i++){const a=Math.random()*7,s=v*(.2+Math.random());P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:gr,t:1,dec:.012+Math.random()*.018,r:type=='gas'?10+Math.random()*14:2+Math.random()*5,c:cols[i%3],k:type})}
if(type=='boom'||type=='flash')P.push({ring:1,x,y,t:1,dec:.035,c:cols[0],vx:0,vy:0,g:0});P=P.slice(-500);if(!run){run=true;last=0;requestAnimationFrame(tick)}}
function tick(now){const dt=last?Math.min(3,(now-last)/16.7):1;last=now;g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
P=P.filter(p=>(p.t-=p.dec*dt)>0);
for(const p of P){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.vx*=.97**dt;p.vy*=.98**dt;g.globalAlpha=p.k=='gas'?p.t*.07:p.t;
if(p.ring){g.strokeStyle=p.c;g.lineWidth=5*p.t;g.beginPath();g.arc(p.x,p.y,(1-p.t)*170,0,7);g.stroke()}
else if(p.k=='bubble'){g.strokeStyle=p.c;g.lineWidth=1;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.stroke()}
else if(p.k=='crystal'){g.fillStyle=p.c;g.save();g.translate(p.x,p.y);g.rotate(p.t*6);g.fillRect(-p.r/2,-p.r,p.r,p.r*2);g.restore()}
else g.drawImage(glow(p.c),p.x-p.r*2,p.y-p.r*2,p.r*4,p.r*4)}
g.globalAlpha=1;if(P.length)requestAnimationFrame(tick);else run=false}
const pot3=()=>S?S.at(0,-.2,0):mid($('stage'));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
addEventListener('resize',()=>me&&render());
function cardSkin(rare){const c=document.createElement('canvas');c.width=240;c.height=340;const g=c.getContext('2d'),r=(a,b)=>a+Math.random()*(b-a);
const blot=(n,col,max)=>{for(let i=0;i<n;i++){const x=r(0,240),y=r(0,340),s=r(8,max),q=g.createRadialGradient(x,y,0,x,y,s);q.addColorStop(0,col);q.addColorStop(1,'transparent');g.fillStyle=q;g.fillRect(x-s,y-s,s*2,s*2)}};
blot(26,'rgba(0,0,0,.34)',60);blot(10,'rgba(120,90,50,.18)',50);
for(let i=0;i<900;i++){g.fillStyle=i%3?'#0006':'#fff2';g.fillRect(r(0,240),r(0,340),r(1,2),r(1,2))}
for(let i=0;i<14;i++){const x=r(0,240),y=r(0,340);g.strokeStyle='#fff1';g.beginPath();g.moveTo(x,y);g.lineTo(x+r(-30,30),y+r(-40,40));g.stroke()}
const m=g.createLinearGradient(0,0,240,340);(rare?['#fff3c0','#8a621c','#ffe29a','#6a4712','#f7d37a']:['#c9bda0','#4a4234','#a89b7c','#332d24','#8d8169']).forEach((col,i)=>m.addColorStop(i/4,col));
g.strokeStyle=m;g.lineWidth=10;g.strokeRect(5,5,230,330);g.lineWidth=2;g.strokeRect(16,16,208,308);g.strokeStyle='#000b';g.strokeRect(11,11,218,318);
g.fillStyle=m;[[16,16,1,1],[224,16,-1,1],[16,324,1,-1],[224,324,-1,-1]].forEach(([x,y,a,b])=>{g.beginPath();g.moveTo(x,y);g.lineTo(x+34*a,y);g.quadraticCurveTo(x+10*a,y+10*b,x,y+34*b);g.fill();g.beginPath();g.arc(x+8*a,y+8*b,4,0,7);g.fillStyle='#1a120a';g.fill();g.fillStyle=m});
return c.toDataURL()}
document.body.style.setProperty('--skin',`url(${cardSkin()})`);document.body.style.setProperty('--gskin',`url(${cardSkin(1)})`);
const nc=document.createElement('canvas'),ng=nc.getContext('2d');nc.width=nc.height=96;
const im=ng.createImageData(96,96);for(let i=0;i<im.data.length;i+=4){const v=60+Math.random()*135;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}ng.putImageData(im,0,0);
document.body.style.setProperty('--noise',`url(${nc.toDataURL()})`);
function filter(){document.body.classList.toggle('rough',retro);ROUGH.value=retro?1:0}
const TINT={boom:'#ff7a20',fire:'#ff4010',water:'#2080ff',bubble:'#20c8a0',flash:'#ffffff',gas:'#70a010',crystal:'#8860e0'};
function flash(type){$('flash').animate([{opacity:0,background:TINT[type]},{opacity:type=='flash'||type=='boom'?.85:.35,background:TINT[type],offset:.1},{opacity:0,background:TINT[type]}],{duration:type=='gas'?1600:700})}
function banner(title,sub='',color='#f4ead6',ms=1700){const b=$('banner');b.innerHTML=`<b style="color:${color}">${title}</b><span>${sub}</span>`;b.getAnimations().forEach(a=>a.cancel());b.animate([{opacity:0,transform:'scale(1.25)'},{opacity:1,transform:'none',offset:.15},{opacity:1,offset:.8},{opacity:0}],{duration:ms})}
const mid=el=>{const r=el.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]};
function float(el,t,col){const[x,y]=mid($(el)),d=document.createElement('div');d.className='float';d.textContent=t;d.style.cssText=`left:${x}px;top:${y-20}px;color:${col}`;document.body.append(d);d.animate([{opacity:0,marginTop:'10px'},{opacity:1,marginTop:'-10px',offset:.2},{opacity:0,marginTop:'-55px'}],{duration:1100}).onfinish=()=>d.remove()}
function hurt(w,el,n){const block=Math.min(w.s,n);
if(w==me&&n>block){$('blood').animate([{opacity:0},{opacity:1,offset:.12},{opacity:0}],{duration:900});$('app').animate([{transform:'translate(-9px,4px)'},{transform:'translate(8px,-3px)'},{transform:'translate(-5px,2px)'},{transform:'none'}],{duration:380})}sfx(block==n?'shield':'hurt');w.s-=block;w.hp-=n-block;float(el,block==n?'格挡':'−'+(n-block),'#ff8a7a')}
function fly(from,color){sfx('throw');const[x,y]=from,[tx,ty]=pot3(),d=document.createElement('div');d.style.cssText=`position:fixed;z-index:6;left:${x-22}px;top:${y-30}px;width:44px;height:60px;border-radius:9px;background:${color};box-shadow:0 0 20px ${color}`;document.body.append(d);const trail=setInterval(()=>{const q=d.getBoundingClientRect();burst('fire',q.x+q.width/2,q.y+q.height/2,.06)},30);setTimeout(()=>clearInterval(trail),430);d.style.background=`var(--skin) 0 0/100% 100%,${color}`;return d.animate([{transform:'none',opacity:1},{transform:`translate(${(tx-x)*.5}px,${(ty-y)*.5-84}px) perspective(600px) rotateY(180deg) rotate(-6deg) scale(.82)`,opacity:1,offset:.55},{transform:`translate(${tx-x}px,${ty-y}px) perspective(600px) rotateY(360deg) rotate(6deg) scale(.34)`,opacity:.92}],{duration:580,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'}).finished.then(()=>d.remove())}
async function play(w,cards){const mine=w==me,o=mine?foe:me,me_=mine?'me':'foe',o_=mine?'foe':'me';
const froms=cards.map(c=>!mine&&S?S.at(0,.1,-3.1):mid(document.querySelector(`[data-id="${c.id}"]`)||$('foe')));
w.hand=w.hand.filter(x=>!cards.includes(x));if(mine){sel=[];acts-=cards.length>1?2:1}render();
const syn=cards.length>1?synthOf(cards.map(c=>c.k)):null;
if(syn){await Promise.all(cards.map((c,i)=>wait(i*130).then(()=>fly(froms[i],`hsl(${C[c.k][2]} 65% 50%)`))));
w.hand.push(card(syn));float('pot','合成 '+C[syn][0],'#ffd36a');banner(cards.map(c=>C[c.k][0]).join(' + ')+' → '+C[syn][0],'合成牌回到手牌',mine?'#f4ead6':'#ff9a8a');
log.push({who:mine?'你':'对手',eq:cards.map(c=>C[c.k][0]).join(' + ')+' → '+C[syn][0],eff:'合成'});sfx('crystal');burst('crystal',...pot3());$('msg').textContent=(mine?'':'对手：')+'合成 '+C[syn][0];render();await wait(700);return}
await Promise.all(cards.map((c,i)=>wait(i*130).then(()=>fly(froms[i],`hsl(${C[c.k][2]} 65% 50%)`))));
let out;
if(cards.length>1){let f={ions:[],ppt:[]},steps=[];
for(const c of cards){const q=resolve(c.k,f);f={ions:q.ions,ppt:q.ppt};steps.push(...q.steps)}
float('pot','预反应！','#ffd36a');
let cur={ions:[...flask.ions],ppt:[...flask.ppt,...f.ppt].slice(-6)};
for(const ion of f.ions){const q=resolve(ion,cur);cur={ions:q.ions,ppt:q.ppt};steps.push(...q.steps)}
out={ions:cur.ions,ppt:cur.ppt,steps}}
else out=resolve(cards[0].k,flask);
const[x,y]=pot3();
if(S){S.react(cards.map(c=>c.k),[],`hsl(${C[cards[0].k][2]},70%,55%)`);S.lay(cards.map(c=>c.k),mine)}
if(!out.steps.length){flask={ions:out.ions,ppt:out.ppt};showFlask();$('msg').textContent=(mine?'':'对手：')+cards.map(c=>C[c.k][0]).join(' + ')+(cards.every(c=>['EV','FL','Zn'].includes(c.k))?' 没有作用':' 留在瓶中');await wait(500)}
let n=0;for(const st of out.steps){w.rx++;if(st.e.d)w.dmg+=st.e.d;log.push({who:mine?'你':'对手',eq:st.eq,eff:text(st.e)});const m=[1,1.5,2][Math.min(w.chain,2)],e={...st.e},type=st.fx;w.chain++;if(e.d)e.d=Math.round(e.d*m);
if(n++||m>1){float('pot',m>1?'连锁 ×'+m:'连锁反应！','#ffd36a');await wait(500)}
$('msg').textContent=(mine?'':'对手：')+st.eq;burst(type,x,y);sfx(type);flash(type);if(S)S.fx(type,st.col);if(st.evap&&S)S.fx('steam');
banner(st.eq,(mine?'':'对手 · ')+text(e),mine?'#f4ead6':'#ff9a8a');navigator.vibrate&&vibOn&&navigator.vibrate(type=='boom'?[60,40,90]:30);
if(e.d){document.body.classList.remove('shake');document.body.offsetWidth;document.body.classList.add('shake')}
await wait(350);
if(e.d)hurt(o,o_,e.d);
if(e.s){sfx('shield');w.s+=e.s;float(me_,'护盾 +'+e.s,'#b9d8ff')}
if(e.h){sfx('heal');const got=Math.min(60-w.hp,e.h),overH=e.h-got;w.hp+=got;
if(got)float(me_,'+'+got,'#8ff5a8');
if(overH>=2){w.s+=Math.floor(overH/2);await wait(250);float(me_,'溢出转护盾 +'+Math.floor(overH/2),'#b9d8ff')}}
if(e.r){w.r=Math.min(3,(w.r||0)+e.r);float(me_,'持续回复','#8ff5a8')}
if(e.b)o.b+=e.b;if(e.p)o.p+=e.p;
if(e.q&&o.hand.length){o.hand.splice(Math.random()*o.hand.length|0,1);float(o_,'手牌 −1','#dff')}
render();await wait(1000)}
flask={ions:out.ions,ppt:out.ppt};showFlask();render();await wait(300)}
function over(){if(me.hp>0&&foe.hp>0)return false;busy=true;const win=foe.hp<=0;sfx(win?'win':'lose');
const stat=(v,l)=>`<div class="end-stat"><b>${v}</b><span>${l}</span></div>`;
$('ov').innerHTML=`<div class="end-box ${win?'win':'lose'}">
<div class="atlas-orn">✦ ✦ ✦</div>
<div class="end-flask">${win?'⚗':'☠'}</div>
<h1 class="small">${win?'反应完全，你赢了':'实验失败，对手获胜'}</h1>
<p class="sub">${win?'漂亮的配平。瓶中最后一缕幽焰，为你而燃。':'留意能生成新反应物的组合，下一瓶会更好。'}</p>
<div class="end-stats">${stat(Math.max(0,me.hp),'你的剩余生命')}${stat(me.rx,'你引发的反应')}${stat(me.dmg,'你造成的伤害')}${stat(flask.ppt.length,'瓶中沉淀')}</div>
<div class="end-review"><div class="end-review-head">本局反应复盘 · 共 ${log.length} 次</div>
${log.map((x,i)=>`<div class="end-row ${x.who=='你'?'mine':'foe'}"><span class="end-no">${i+1}</span><span class="end-who">${x.who}</span><span class="end-eq">${x.eq}</span><span class="end-eff">${x.eff}</span></div>`).join('')||'<p class="sub">本局没有发生反应</p>'}</div>
<p class="end-flaskline">终局瓶中：${[...flask.ions.map(k=>SPEC[k]||C[k][0]),...flask.ppt.map(p=>p+'↓')].join(' · ')||'一瓶清水'}</p>
<div class="end-btns"><button class="btn go big" id="end-again">再来一局</button>
<button class="btn big" id="end-atlas">✦ 反应图鉴</button>
<button class="btn big" id="end-home">⌂ 回首页</button></div></div>`;
$('ov').style.display='flex';
$('end-again').onclick=()=>{$('ov').style.display='none';start()};
$('end-atlas').onclick=()=>{renderAtlas();$('atlas').style.display='flex'};
$('end-home').onclick=()=>{$('ov').style.display='none';$('home').style.display='flex';busy=true};
if(win){burst('flash',W/2,H/3);burst('crystal',W/2,H/2,2)}return true}
function status(w,el){if(w.r&&w.hp>0){const got=Math.min(60-w.hp,4);w.hp+=got;w.r--;if(got){float(el,'回复 +'+got,'#8ff5a8');burst('water',...mid($(el)),.3)}}if(w.b){w.hp-=w.b;float(el,'灼烧 −'+w.b,'#ffb347');burst('fire',...mid($(el)),.3);w.b--}if(w.p){w.hp-=w.p;float(el,'中毒 −'+w.p,'#b7e34b');burst('gas',...mid($(el)),.3);w.p--}render()}
async function foeTurn(){busy=true;banner('对手回合','','#ff6a5a',900);render();foe.s=0;status(foe,'foe');await wait(900);if(over())return;
const pool=foe.hand.filter(c=>C[c.k][3]==foe.intent);
foe.chain=0;
let combo=null,comboScore=score(best(foe.hand))+6;
const ions=foe.hand.filter(c=>['阳','阴'].includes(C[c.k][3]));
for(const a of ions)for(const b of ions){if(a==b)continue;let f={ions:[],ppt:[]},st=[];
for(const c of[a,b]){const q=resolve(c.k,f);f={ions:q.ions,ppt:q.ppt};st.push(...q.steps)}
const v=st.reduce((t,{e})=>t+(e.d||0)+(e.s||0)*.6+(e.h&&foe.hp<48?e.h:0)+(e.r||0)*4+((e.b||0)+(e.p||0))*3,0);
if(st.length&&v>comboScore){comboScore=v;combo=[a,b]}}
await play(foe,combo||[best(pool.length?pool:foe.hand)]);if(over())return;
fill(foe);me.s=0;status(me,'me');if(over())return;fill(me);acts=2;me.chain=0;me.drop=1;plan();busy=false;render();banner('你的回合','行动 2 次','#f1c76b',900)}
$('drop').onclick=()=>{if(busy)return;dropping=!dropping;sfx('pick');render()};
$('go').onclick=async()=>{if(busy||!acts||!sel.length)return;busy=true;await play(me,[...sel]);if(over())return;busy=false;render();if(!acts)foeTurn()};
$('end').onclick=()=>{if(!busy){sel=[];dropping=false;foeTurn()}};
// 首页 / 设置 / 全屏
const fullToggle=()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
else{const p=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();
if(p&&p.catch)p.catch(()=>{});try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}};
const QNAMES={1:'流畅',1.5:'均衡',2:'高清'};
function refreshSettings(){$('set-sfx').textContent='音效：'+(sfxOn?'开':'关');
$('set-music').textContent='音乐：'+(musicOn?'开':'关');
$('set-vib').textContent='震动：'+(vibOn?'开':'关');
$('set-quality').textContent='画质：'+(QNAMES[quality]||quality)}
const openSettings=()=>{refreshSettings();$('settings').style.display='flex'};
$('set').onclick=openSettings;$('home-set').onclick=openSettings;
$('set-close').onclick=()=>$('settings').style.display='none';
$('set-sfx').onclick=()=>{sfxOn=!sfxOn;applyAudioSettings();refreshSettings();sfx('pick')};
$('set-music').onclick=()=>{musicOn=!musicOn;startAudio();applyAudioSettings();refreshSettings()};
$('set-vib').onclick=()=>{vibOn=!vibOn;saveSettings();refreshSettings();if(vibOn&&navigator.vibrate)navigator.vibrate(30)};
$('set-quality').onclick=()=>{quality=quality==1?1.5:quality==1.5?2:1;saveSettings();if(S)S.res(Math.min(quality,devicePixelRatio||1));refreshSettings()};
$('set-full').onclick=fullToggle;
$('set-home').onclick=()=>{$('settings').style.display='none';busy=true;$('home').style.display='flex';render()};
// 反应图鉴
const ATLAS=[...IR.map(r=>({a:r[0],b:r[1],eq:r[2],e:r[3],ppt:r[4],col:r[5]})),
...Object.entries(DIS).map(([ppt,[back,eq]])=>({a:'H',b:'',eq,e:{d:6},ppt:'',col:'',cat:'特殊'})),
{a:'Na',b:'',eq:'2Na+2H₂O → 2Na⁺+2OH⁻+H₂↑',e:{d:6},cat:'特殊'},
{a:'Zn',b:'Cu',eq:'Zn+Cu²⁺ → Zn²⁺+Cu',e:{d:7,s:6},cat:'特殊'},
{a:'Zn',b:'H',eq:'Zn+2H⁺ → Zn²⁺+H₂↑',e:{d:9},cat:'特殊'},
{a:'Zn',b:'Ag',eq:'Zn+2Ag⁺ → Zn²⁺+2Ag',e:{d:10},cat:'特殊'},
{a:'CO2',b:'OH',eq:'CO₂+2OH⁻ → CO₃²⁻+H₂O',e:{s:6,r:1},cat:'特殊'},
{a:'NaCl',b:'',eq:'NaCl → Na⁺+Cl⁻（生理盐水）',e:{h:8},cat:'特殊'},
{a:'EV',b:'',eq:'蒸发结晶：瓶中离子配对析出盐',e:{},cat:'特殊',note:'每种盐 护盾 6、伤害 2；析出 NaCl 额外治疗 5'},
{a:'FL',b:'',eq:'过滤：滤走瓶中全部沉淀',e:{},cat:'特殊',note:'每份沉淀 伤害 5'}];
const atlasCat=x=>x.cat||(x.ppt?'沉淀':x.eq.includes('↑')?'气体':(x.e.h||x.e.s||x.e.r)?'治疗护盾':'伤害');
let atlasTab='全部';
const chip=k=>k&&C[k]?`<span class="chip" style="--h:${C[k][2]}">${C[k][0]}<small>${C[k][1]}</small></span>`:'';
function renderAtlas(){const qv=$('atlas-q').value.trim().toLowerCase();
const list=ATLAS.filter(x=>(atlasTab=='全部'||atlasCat(x)==atlasTab)&&(!qv||(x.eq+x.ppt+(C[x.a]?.[1]||'')+(C[x.b]?.[1]||'')+x.a+x.b).toLowerCase().includes(qv)));
$('atlas-grid').innerHTML=list.map(x=>`<article class="atlas-card">
<div class="atlas-chips">${chip(x.a)}${x.b?'<span class="plus">+</span>'+chip(x.b):''}
${x.ppt?`<span class="ppt-dot" style="background:${x.col||'#fff'}"></span>`:''}</div>
<div class="atlas-eq">${x.eq}</div>
<div class="atlas-eff">${x.note||text(x.e)}</div>
<span class="atlas-cat">${atlasCat(x)}</span></article>`).join('')||'<p class="sub">没有找到这个反应，换个离子试试</p>'}
$('atlas-tabs').innerHTML=['全部','沉淀','气体','治疗护盾','伤害','特殊'].map(c=>
`<button class="tab${c==atlasTab?' on':''}" data-c="${c}">${c}</button>`).join('');
$('atlas-tabs').onclick=e=>{const b=e.target.closest('.tab');if(!b)return;atlasTab=b.dataset.c;
document.querySelectorAll('#atlas-tabs .tab').forEach(x=>x.classList.toggle('on',x==b));renderAtlas()};
$('atlas-q').oninput=renderAtlas;
$('home-atlas').onclick=()=>{renderAtlas();$('atlas').style.display='flex';sfx('pick')};
$('atlas-close').onclick=()=>$('atlas').style.display='none';
$('home-start').onclick=()=>{$('home').style.display='none';startAudio();start()};
if(S)S.res(Math.min(quality,devicePixelRatio||1));
start();busy=true;$('home').style.display='flex';render();
