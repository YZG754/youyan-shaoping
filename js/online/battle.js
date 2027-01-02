// 对战画面（由单机版画面代码改成联机版：规则在服务器，这里只负责显示和发操作）
let me=null,foe=null,sel=[],acts=0,busy=true,flask=null,log=[],dropping=false,excess=false,endCD=0,marks=null,myTurn=false,round=1;
const COL={MnO4:'#7a1090',CoSCN4:'#2860e0',NiNH3:'#5858e0',CoNH3:'#b07820',AuCl4:'#e8c020',CoCl4:'#2450d8',Co:'#e8608a',Ni:'#38c070',UO2:'#c8e818',UO2c:'#d0e840',Ce:'#e8a818',CuCl4:'#4fbf5a',FeSCN:'#b00818',I2:'#8a4408',Cu:'#2f9cff',Fe:'#d8962a',Fe2:'#8fcf86',Br2:'#d86a18',CuNH3:'#1830c0',CrO4:'#f4d018',Cr2O7:'#f07010'};
const GASC={'SO₃':'#e8e8f0','Cl₂':'#b8e040','NO₂':'#b04810','SO₂':'#c8c8a0','O₂':'#9fd8ff','H₂':'#e8f4ff','CO₂':'#a8b0b8','NH₃':'#b8a8ff','H₂S':'#d8d060','N₂':'#8898c8','NO':'#c8d8d8','CO':'#909098','N₂O₄':'#d8d0c0'};
let showAll=false;const SPECT=['Na','K','NO3'];
function showFlask(){const chip=(t,h,c)=>`<i class="${c||''}" style="--h:${h}">${t}</i>`;
const cnt=a=>[...a.reduce((m,x)=>m.set(x,(m.get(x)||0)+1),new Map())];
const all=cnt(flask.ions),list=all.filter(([k])=>showAll||dropping||!SPECT.includes(k)),hid=all.length-list.length,keys=list.map(x=>x[0]),row=(n,h)=>h?`<div class="frow"><u>${n}</u>${h}</div>`:'';
const T=['冰冷','偏冷','室温','温热','灼热','白炽'][flask.t+2];
if(fogK&&!flask.ions.includes(fogK))fogK=null;
$('flask').innerHTML=`<div class="frow"><i class="rule">场地·${RULES[rule].n}</i><i class="risk${risk>=70?' hot':''}" style="--r:${risk}%">不稳定 ${risk}</i><i class="rule gear">${gear.n} ⇄</i><i class="rule quest"><span>任务·${quest[0]}</span><span>伤害 +${QBONUS}</span></i>${eqNow().length?'<i class="rule eqm">⇌ 化学平衡</i>':''}${toxics().length?'<i class="rule fume">🧪 吸收尾气</i>':''}${gear.act?`<i class="rule gear act" style="opacity:${me.act&&acts?1:.4}">${gear.act[1]}</i>`:''}</div>`+row('溶液',list.map(([k,n])=>chip((k==fogK?'？？':(RADIO.includes(k)?'☢ ':'')+(SPEC[k]||C[k][0]))+(n>1?' ×'+n:''),k==fogK?270:SPEC[k]?210:C[k][2],'ion')).join('')+(all.some(([k])=>SPECT.includes(k))&&!dropping?chip(showAll?'收起':'旁观离子 +'+hid,210,'more'):''))
+row('固体',cnt(flask.ppt).map(([k,n])=>chip(k+(n>1?' ×'+n:''),0,'ppt')).join(''))
+row('气体',cnt(flask.gas).map(([k,n])=>chip(k+(n>1?' ×'+n:''),0,'gas')).join(''))
+`<div class="frow stat">${chip(ph(flask)[0],ph(flask)[1])}${chip(T,flask.t>0?15:flask.t<0?200:120)}${chip(PNAME[flask.p||0],flask.p>0?5:flask.p<0?195:120)}${flask.ions.length+flask.ppt.length+flask.gas.length?'':'<span>瓶内是清水</span>'}</div>`;
$('flask').querySelector('.rule').onclick=$('flask').querySelector('.risk').onclick=()=>{$('msg').textContent=RULES[rule].n+'：'+RULES[rule].d+'。不稳定满 100 会炸，炸到谁扣 '+BOOM};
$('flask').querySelector('.gear').onclick=gearMenu;const em=$('flask').querySelector('.eqm');if(em)em.onclick=openEq;const fu=$('flask').querySelector('.fume');if(fu)fu.onclick=absorb;const ab=$('flask').querySelector('.act');if(ab)ab.onclick=gearAct;
const more=$('flask').querySelector('.more');if(more)more.onclick=()=>{showAll=!showAll;showFlask()};
[...$('flask').querySelectorAll('.ion')].forEach((el,i)=>el.onclick=()=>{if(!dropping||busy)return;dropping=false;act({a:'drop',key:keys[i]})});
if(S){S.solids(flask.ppt,flask.t||0);const k=Object.keys(COL).find(k=>flask.ions.includes(k));S.liquid(k?COL[k]:flask.ions.includes('OH')?'#ff4fa8':'#9fd8e8',flask.ppt.map(p=>(IR.find(r=>r[4]==p)||[])[5]||RAREPPT[p]||({'*Cu':1,Cu:'#c8602a',Fe:'#55504c',Al:'#c8ccd4',C:'#181818',S:'#f2dc5a',CuO:'#181818','Fe₂O₃':'#8a2c1c',Ag:'#dfe7f0',Mg:'#c0c8c0',Zn:'#8898a8'}[p])||'#eee'));S.gas(flask.gas.map(x=>GASC[x]||'#ccc'));S.temp(flask.t)}}
// 化学式不换行，放不下就按比例缩小
function fitCards(){const all=[...$('hand').children],cw=all[0]?.offsetWidth,gap=all[1]?Math.min(cw,parseFloat(all[1].dataset.gap)):cw;
all.forEach((b,i)=>{const t=b.querySelector('b');t.style.fontSize='';const open=i==all.length-1||b.classList.contains('sel'),max=(open?cw-12:gap-7),w=t.scrollWidth;
if(w>max)t.style.fontSize=Math.max(10,parseFloat(getComputedStyle(t).fontSize)*max/w)+'px'})}
// 血条：面板只建一次，之后改内容；掉血时白色残影慢慢退下
function panel(el,w,name,sub){const box=$(el),st=[sub,w.s?'护盾 '+w.s:'',w.b?'灼烧 '+w.b:'',w.p?'中毒 '+w.p:'',w.r?'回复 '+w.r:''].filter(Boolean).map(x=>`<span>${x}</span>`).join('');
if(box.dataset.who!==name){box.dataset.who=name;box.dataset.hp='';box.innerHTML=`<div class="row"><b>${name}</b><span class="hp"></span></div><div class="bar"><i class="trail"></i><i class="fill"></i></div><div class="st"></div>`}
const hp=Math.max(0,w.hp),pct=Math.min(100,hp*100/w.max)+'%',prev=box.dataset.hp===''?hp:+box.dataset.hp,num=box.querySelector('.hp'),fill=box.querySelector('.fill'),trail=box.querySelector('.trail');
num.textContent=hp+' / '+w.max;box.querySelector('.st').innerHTML=st;fill.style.width=pct;trail.style.width=pct;fill.classList.toggle('low',hp>0&&hp<=w.max*.25);
if(hp!==prev){if(hp<prev){num.classList.remove('bump');num.offsetWidth;num.classList.add('bump')}else{fill.classList.add('up');setTimeout(()=>fill.classList.remove('up'),800)}}
box.dataset.hp=hp}
function render(){draw0();maskCards()}
function draw0(){panel('foe',foe,tag(1),`${foe.hand.length}张手牌`);panel('me',me,tag(0),myTurn?`行动 ${acts}`:'等待对手');
const h=$('hand'),old=new Map([...h.children].map(b=>[+b.dataset.id,b])),keep=new Set(me.hand.map(c=>c.id));
old.forEach((b,id)=>{if(!keep.has(id)){b.remove();old.delete(id)}});
let freshN=0;const selIdx=sel.map(c=>me.hand.indexOf(c));
me.hand.forEach((c,i)=>{let b=old.get(c.id);
if(!b){const[f,n,hue]=C[c.k];b=document.createElement('button');b.className='card';b.style.setProperty('--h',hue);if(RARE.includes(c.k))b.classList.add('rare');
b.innerHTML=`<span class="ord"></span><b>${f}</b><span class="art"><span class="mol">${atoms(c.k).map(a=>`<i style="--a:${AC[a]}"></i>`).join('')||`<em>${f}</em>`}</span></span><small>${n}</small>`;
b.dataset.id=c.id;b.addEventListener('animationend',e=>{if(e.animationName=='deal'){b.classList.remove('deal');b.style.animationDelay=''}});if(c.fresh){b.classList.add('deal');b.style.animationDelay=(freshN++*.06)+'s'}}
c.fresh=0;b.classList.toggle('sel',sel.includes(c));b.classList.toggle('near',!sel.includes(c)&&selIdx.some(j=>Math.abs(i-j)==1));b.querySelector('.ord').textContent=sel.includes(c)?sel.indexOf(c)+1:'';
b.classList.toggle('swapmark',!!marks&&marks.includes(c));
b.onclick=()=>{if(busy)return;if(marks){marks=marks.includes(c)?marks.filter(x=>x!=c):[...marks,c];sfx('pick');render();return}const ion=['阳','阴'].includes(C[c.k][3]),cap=acts>=2?3:1;
if(sel.includes(c))sel=sel.filter(x=>x!=c);
else if(!ion)sel=[c];
else if(sel.length&&!['阳','阴'].includes(C[sel[0].k][3]))sel=[c];
else if(sel.length>=cap){if(cap==1)sel=[c];else{$('msg').textContent='预反应最多选 3 张，再多一次就打穿了';sfx('pick');return}}
else sel=[...sel,c];
sfx('pick');render()};
if(h.children[i]!==b)h.insertBefore(b,h.children[i]||null)});
[...h.children].forEach((b,i,a)=>{const d=i-(a.length-1)/2,cw=b.offsetWidth,R=b.offsetHeight*5.5,gap=Math.min(cw*.66,(h.clientWidth-cw-36)/Math.max(1,a.length-1));b.style.setProperty('--a',d*gap/R*57.3+'deg');b.dataset.gap=gap;b.style.marginLeft=i?-cw+'px':'0px'});
fitCards();
if(S){S.foe(foe.hand.length);if(!busy)S.show(sel.map(c=>c.k))}
document.body.classList.toggle('low',me.hp<=20);
$('pot').textContent=!sel.length?'选 1 张牌':sel.length==1?C[sel[0].k][0]+' '+C[sel[0].k][1]+' · '+C[sel[0].k][3]:`已选 ${sel.length} 张 · 预反应后投入（耗 2 行动）`;
if(sel.length!=1||acts<2)excess=false;
$('ex').disabled=busy||sel.length!=1||acts<2||['条件','操作'].includes(C[sel[0].k][3]);$('ex').textContent=excess?'过量':'适量';$('ex').classList.toggle('on',excess);
const syn=sel.length>1?synthOf(sel.map(c=>c.k)):null;$('go').textContent=syn?'合成 '+C[syn][0]:sel.length>1?'预反应投入':excess?'过量投入':'投入反应';
if(sel.length>1){let f=empty(),st=[];for(const c of sel){const o=resolve(c.k,f);f=o;st.push(...o.steps)}
$('msg').textContent=syn?'合成预览：'+sel.map(c=>C[c.k][0]).join(' + ')+' → '+C[syn][0]+'（'+C[syn][1]+'），合成牌回到手牌，耗 2 行动':st.length?'预反应预览：'+st.map(x=>x.eq).join('；')+'（'+st.map(x=>text(fixed(x))).filter(Boolean).join('，')+'）':'预反应预览：这几张之间不反应，投入后留在瓶里'}
if(sel.length&&!syn){let o;if(sel.length>1){let f=empty(),st=[];for(const c of sel){f=resolve(c.k,f);st.push(...f.steps)}
let cur=clone(flask);cur.ppt.push(...f.ppt);cur.gas.push(...f.gas);for(const ion of f.ions){cur=resolve(ion,cur);st.push(...cur.steps)}o={...cur,steps:st}}else o=resolve(sel[0].k,flask,excess);
if(ruleIs('熔炉'))o.t=Math.max(1,o.t);}$('pot').classList.remove('danger');
$('go').disabled=busy||!acts||!sel.length;$('drop').disabled=busy||!me.drop||!flask.ions.length;$('drop').textContent=dropping?'点离子吸走':'滴管 '+me.drop;
$('flask').classList.toggle('pick',dropping);$('dump').disabled=busy||!me.dump;
if(excess)$('msg').textContent='过量：投入两倍的量，可能得到不同产物（耗 2 行动）';$('end').disabled=busy||endCD>0;$('end').textContent=endCD>0?'结束回合 CD '+endCD:'结束回合';$('swap').disabled=busy||!me.swap;$('swap').textContent=marks?(marks.length?'确认换 '+marks.length+' 张':'取消'):me.swap?'换牌':'已换过'}
// 粒子
const cv=$('fx'),g=cv.getContext('2d');let W,H,P=[],last=0,run=false;
function size(){const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}
size();onresize=size;
setTimeout(()=>filter());
const sprites={};
function glow(c){if(!sprites[c]){const s=document.createElement('canvas');s.width=s.height=32;const x=s.getContext('2d'),q=x.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'#fff');q.addColorStop(.25,c);q.addColorStop(1,'transparent');x.fillStyle=q;x.fillRect(0,0,32,32);sprites[c]=s}return sprites[c]}
const FX={boom:[['#ffb347','#ff5e3a','#ffe9a8'],110,7,.12],fire:[['#ff7a2f','#ffc14d','#e8432e'],90,3,-.09],water:[['#5cc8ff','#a9ecff','#3a8dff'],90,4,.1],bubble:[['#8ff5d2','#cfffee','#4fd6c0'],60,2,-.07],flash:[['#ffffff','#dbe8ff','#fff1c2'],120,8,0],gas:[['#b7e34b','#7fbf3f','#e4f59a'],70,1.6,-.015],crystal:[['#c7a6ff','#8fe3ff','#ffffff'],70,4,.05],elec:[['#8fd8ff','#ffffff','#4a80ff'],90,6,0],thermite:[['#ffffff','#ffd060','#ff6010'],160,8,.22],ice:[['#dff6ff','#9fd8ff','#ffffff'],70,2,.03]};
function burst(type,x,y,scale=1){const[cols,n,v,gr]=FX[type];for(let i=0;i<n*scale;i++){const a=Math.random()*7,s=v*(.2+Math.random());P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:gr,t:1,dec:.012+Math.random()*.018,r:type=='gas'?10+Math.random()*14:2+Math.random()*5,c:cols[i%3],k:type})}
if(type=='boom'||type=='flash'||type=='thermite')P.push({ring:1,x,y,t:1,dec:.035,c:cols[0],vx:0,vy:0,g:0});P=P.slice(-500);if(!run){run=true;last=0;requestAnimationFrame(tick)}}
function tick(now){const dt=last?Math.min(3,(now-last)/16.7):1;last=now;g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
P=P.filter(p=>(p.t-=p.dec*dt)>0);
for(const p of P){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.vx*=.97**dt;p.vy*=.98**dt;g.globalAlpha=p.k=='gas'?p.t*.07:p.t;
if(p.ring){g.strokeStyle=p.c;g.lineWidth=5*p.t;g.beginPath();g.arc(p.x,p.y,(1-p.t)*170,0,7);g.stroke()}
else if(p.k=='bubble'){g.strokeStyle=p.c;g.lineWidth=1;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.stroke()}
else if(p.k=='crystal'||p.k=='ice'){g.fillStyle=p.c;g.save();g.translate(p.x,p.y);g.rotate(p.t*6);g.fillRect(-p.r/2,-p.r,p.r,p.r*2);g.restore()}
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
const TINT={boom:'#ff7a20',fire:'#ff4010',water:'#2080ff',bubble:'#20c8a0',flash:'#ffffff',gas:'#70a010',crystal:'#8860e0',elec:'#40a0ff',thermite:'#ffe0a0',ice:'#a0e0ff'};
const SND={elec:'flash',thermite:'boom',ice:'crystal'};
function flash(type){$('flash').animate([{opacity:0,background:TINT[type]},{opacity:type=='flash'||type=='boom'||type=='thermite'?.85:.35,background:TINT[type],offset:.1},{opacity:0,background:TINT[type]}],{duration:type=='gas'?1600:700})}
function banner(title,sub='',color='#f4ead6',ms=1700){const b=$('banner');b.innerHTML=`<b style="color:${color}">${title}</b><span>${sub}</span>`;b.getAnimations().forEach(a=>a.cancel());b.animate([{opacity:0,transform:'scale(1.25)'},{opacity:1,transform:'none',offset:.15},{opacity:1,offset:ms>4000?.92:.8},{opacity:0}],{duration:ms})}
const mid=el=>{const r=el.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]};
function float(el,t,col){const[x,y]=mid($(el)),d=document.createElement('div');d.className='float';d.textContent=t;d.style.cssText=`left:${x}px;top:${y-20}px;color:${col}`;document.body.append(d);d.animate([{opacity:0,marginTop:'10px'},{opacity:1,marginTop:'-10px',offset:.2},{opacity:0,marginTop:'-55px'}],{duration:1100}).onfinish=()=>d.remove()}
function fly(from,color){sfx('throw');const[x,y]=from,[tx,ty]=pot3(),d=document.createElement('div');d.style.cssText=`position:fixed;z-index:6;left:${x-22}px;top:${y-30}px;width:44px;height:60px;border-radius:9px;background:${color};box-shadow:0 0 20px ${color}`;document.body.append(d);const trail=setInterval(()=>{const q=d.getBoundingClientRect();burst('fire',q.x+q.width/2,q.y+q.height/2,.06)},30);setTimeout(()=>clearInterval(trail),430);d.style.background=`var(--skin) 0 0/100% 100%,${color}`;return d.animate([{transform:'none',opacity:1},{transform:`translate(${(tx-x)*.5}px,${(ty-y)*.5-84}px) perspective(600px) rotateY(180deg) rotate(-6deg) scale(.82)`,opacity:1,offset:.55},{transform:`translate(${tx-x}px,${ty-y}px) perspective(600px) rotateY(360deg) rotate(6deg) scale(.34)`,opacity:.92}],{duration:580,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'}).finished.then(()=>d.remove())}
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
$('set').onclick=openSettings;
$('set-close').onclick=()=>$('settings').style.display='none';
$('set-sfx').onclick=()=>{sfxOn=!sfxOn;applyAudioSettings();refreshSettings();sfx('pick')};
$('set-music').onclick=()=>{musicOn=!musicOn;startAudio();applyAudioSettings();refreshSettings()};
$('set-vib').onclick=()=>{vibOn=!vibOn;saveSettings();refreshSettings();if(vibOn&&navigator.vibrate)navigator.vibrate(30)};
$('set-quality').onclick=()=>{quality=quality==1?1.5:quality==1.5?2:1;saveSettings();if(S)S.res(Math.min(quality,devicePixelRatio||1));refreshSettings()};
$('set-full').onclick=fullToggle;
// 反应图鉴
const tokenKey=t=>t[0]=='*'||t[0]=='^'?t.slice(1):t;
const ATLAS=[...new Map(RX.map(r=>[r.eq+r.c,r])).values()].map(r=>({need:r.n.map(tokenKey),c:r.c,eq:r.eq,e:r.e,see:r.see,cat:r.c=='EL'?'电解':r.c?'需条件':undefined,ppt:r.g.find(t=>t[0]=='*')?.slice(1)||'',x:r.x}));
const atlasCat=x=>x.cat||(x.ppt?'沉淀':x.eq.includes('↑')?'气体':(x.e.h||x.e.s||x.e.r)?'治疗护盾':'伤害');
let atlasTab='全部';
const chip=k=>`<span class="chip" style="--h:${C[k]?C[k][2]:40}">${C[k]?C[k][0]:SPEC[k]||k}</span>`;
function renderAtlas(){const qv=$('atlas-q').value.trim().toLowerCase();
const list=ATLAS.filter(x=>(atlasTab=='全部'||atlasCat(x)==atlasTab)&&(!qv||(x.eq+x.see+x.need.map(k=>C[k]?C[k][1]+k:k).join()).toLowerCase().includes(qv)));
$('atlas-grid').innerHTML=list.map(x=>`<article class="atlas-card">
<div class="atlas-chips">${[...new Set(x.need)].map(chip).join('<span class="plus">+</span>')}${x.c?'<span class="plus">·</span>'+chip(x.c=='HI'?'HI':x.c):''}</div>
<div class="atlas-eq">${x.eq}</div>
<div class="atlas-eff">${x.see}${x.x===1?'（需过量）':x.x===0?'（适量）':''}<br>${text(fixed(x))}</div>
<span class="atlas-cat">${atlasCat(x)}</span></article>`).join('')||'<p class="sub">没有找到这个反应，换个离子试试</p>'}
$('atlas-tabs').innerHTML=['全部','沉淀','气体','需条件','电解','治疗护盾','伤害'].map(c=>
`<button class="tab${c==atlasTab?' on':''}" data-c="${c}">${c}</button>`).join('');
$('atlas-tabs').onclick=e=>{const b=e.target.closest('.tab');if(!b)return;atlasTab=b.dataset.c;
document.querySelectorAll('#atlas-tabs .tab').forEach(x=>x.classList.toggle('on',x==b));renderAtlas()};
$('atlas-q').oninput=renderAtlas;
$('atlas-close').onclick=()=>$('atlas').style.display='none';
if(S)S.res(Math.min(quality,devicePixelRatio||1));
