// 游戏流程/UI/粒子（玩法与原版一致）
let me,foe,sel,acts,busy,uid=0,flask,log=[];
const card=k=>({k,id:++uid,fresh:1});
let dropping=false,excess=false,round=1,endCD=0;
const value=(st)=>st.reduce((v,x)=>{const e=fixed(x);return v+(e.d||0)+(e.s||0)*.6+(e.h&&foe.hp<cfg.hp-12?e.h:0)+(e.r||0)*4+((e.b||0)+(e.p||0))*3+(e.q||0)*3},0);
const booms=(c,ex)=>{const o=resolve(c.k,flask,ex);return riskAfter(o,o.steps)>=100};
const score=c=>value(resolve(c.k,flask).steps)-(cfg.level&&booms(c)?1000:0)+(RADIO.includes(c.k)?7:0)+Math.random()*[30,6,2][cfg.level];
const best=list=>list.map(c=>[score(c),c]).sort((a,b)=>b[0]-a[0])[0][1];
const plan=()=>{foe.intent=C[best(foe.hand).k][3]};
const KIND={阳:'阳离子',阴:'阴离子'};
const isIon=k=>C[k][3]=='阳'||C[k][3]=='阴';
const draw=(w,n)=>{while(n-->0&&w.hand.length<7)w.hand.push(card(cfg.pool[Math.random()*cfg.pool.length|0]))};
const fill=w=>draw(w,7-w.hand.length);
// 换牌与保底
let marks=null;
const useful=(w,c)=>resolve(c.k,flask).steps.length||w.hand.some(d=>d!==c&&resolve(d.k,resolve(c.k,flask)).steps.length);
function mercy(w){if(!w.hand.length||w.hand.some(c=>useful(w,c)))return;const i=Math.random()*w.hand.length|0;
for(let n=0;n<80;n++){w.hand[i]=card(cfg.pool[Math.random()*cfg.pool.length|0]);if(useful(w,w.hand[i]))return}}
function swapClick(){if(busy||!me.swap)return;sfx('pick');
if(!marks){marks=[];sel=[];excess=false;$('msg').textContent='点选要丢掉的牌，再点一次确认'}
else if(marks.length){const n=marks.length;me.hand=me.hand.filter(c=>!marks.includes(c));draw(me,n);mercy(me);me.swap=0;marks=null;record('你','换牌 '+n+' 张',[],'');$('msg').textContent='换了 '+n+' 张牌'}
else{marks=null;$('msg').textContent='取消换牌'}
render()}
const COL={MnO4:'#7a1090',CoSCN4:'#2860e0',NiNH3:'#5858e0',CoNH3:'#b07820',AuCl4:'#e8c020',CoCl4:'#2450d8',Co:'#e8608a',Ni:'#38c070',UO2:'#c8e818',UO2c:'#d0e840',Ce:'#e8a818',CuCl4:'#4fbf5a',FeSCN:'#b00818',I2:'#8a4408',Cu:'#2f9cff',Fe:'#d8962a',Fe2:'#8fcf86',Br2:'#d86a18',CuNH3:'#1830c0',CrO4:'#f4d018',Cr2O7:'#f07010'};
const GASC={'SO₃':'#e8e8f0','Cl₂':'#b8e040','NO₂':'#b04810','SO₂':'#c8c8a0','O₂':'#9fd8ff','H₂':'#e8f4ff','CO₂':'#a8b0b8','NH₃':'#b8a8ff','H₂S':'#d8d060','N₂':'#8898c8','NO':'#c8d8d8','CO':'#909098','N₂O₄':'#d8d0c0'};
// 气体保留两回合后逸出；旁观离子折叠；倒瓶每局一次
let gasMark=[],showAll=false;const SPECT=['Na','K','NO3'];
function vent(){if(ruleIs('密闭'))return;const out=[];for(const x of gear.open?[...flask.gas]:gasMark){const i=flask.gas.indexOf(x);if(i>=0){flask.gas.splice(i,1);out.push(x)}}gasMark=[...flask.gas];if(out.length){record('瓶子',out.join('、')+' 逸出瓶口',[],'气体保留两回合后逸出');$('msg').textContent=out.join('、')+' 逸出瓶口';showFlask()}}
function dump(){if(busy||!me.dump||!(flask.ions.length+flask.ppt.length+flask.gas.length))return;me.dump=0;const dumped=bottleText(flask);flask=empty();holdHeat();risk=0;fogK=null;gasMark=[];sel=[];dropping=false;sfx('water');record('你','倒空烧瓶',[],'倒掉：'+dumped);showFlask();render();$('msg').textContent='烧瓶已倒空（本局不能再倒）'}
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
[...$('flask').querySelectorAll('.ion')].forEach((el,i)=>el.onclick=()=>{if(!dropping||busy)return;flask.ions.splice(flask.ions.indexOf(keys[i]),1);dropping=false;me.drop=0;sfx('water');record('你','用滴管吸走 '+(SPEC[keys[i]]||C[keys[i]][0]),[],'');showFlask();render()});
if(S){S.solids(flask.ppt,flask.t||0);const k=Object.keys(COL).find(k=>flask.ions.includes(k));S.liquid(k?COL[k]:flask.ions.includes('OH')?'#ff4fa8':'#9fd8e8',flask.ppt.map(p=>(IR.find(r=>r[4]==p)||[])[5]||RAREPPT[p]||({'*Cu':1,Cu:'#c8602a',Fe:'#55504c',Al:'#c8ccd4',C:'#181818',S:'#f2dc5a',CuO:'#181818','Fe₂O₃':'#8a2c1c',Ag:'#dfe7f0',Mg:'#c0c8c0',Zn:'#8898a8'}[p])||'#eee'));S.gas(flask.gas.map(x=>GASC[x]||'#ccc'));S.temp(flask.t)}}
function record(who,act,steps,note){log.push({turn:round,who,act,steps,note,hp:[Math.max(0,me.hp),Math.max(0,foe.hp)],bottle:bottleText(flask)})}
function start(){[me,foe]=[cfg.myhp||60,cfg.hp].map(h=>({hp:h,max:h,s:0,b:0,p:0,r:0,rx:0,dmg:0,heal:0,shield:0,syn:0,plays:0,hit:0,maxChain:0,bestDmg:0,bestEq:'',hand:[]}));fill(me);fill(foe);arenaStart();gearStart();quest=null;newQuest();flask=empty();holdHeat();gasMark=[];me.dump=1;sel=[];marks=null;me.swap=1;mercy(me);log=[];round=1;endCD=0;acts=2;busy=false;dropping=false;excess=false;me.chain=foe.chain=0;me.drop=1;plan();if(S){S.enemy(cfg.type),S.deity(!!cfg.nm);S.lay([],true)}showFlask();$('ov').style.display='none';$('msg').textContent=(cfg.mode=='story'?CHAPTERS[cfg.i].tip+' ':'')+'场地·'+RULES[rule].n+'：'+RULES[rule].d+' 本局仪器·'+gear.n+'：'+gear.t;record('场地',RULES[rule].n,[],RULES[rule].d);render();banner(cfg.name,(cfg.mode=='story'?CHAPTERS[cfg.i].t:'自由对战')+'<br>场地·'+RULES[rule].n,'#ff8a6a',2200);arenaRound()}
// 化学式不换行，放不下就按比例缩小
function fitCards(){const all=[...$('hand').children],cw=all[0]?.offsetWidth,gap=all[1]?Math.min(cw,parseFloat(all[1].dataset.gap)):cw;
all.forEach((b,i)=>{const t=b.querySelector('b');t.style.fontSize='';const open=i==all.length-1||b.classList.contains('sel'),max=(open?cw-12:gap-7),w=t.scrollWidth;
if(w>max)t.style.fontSize=Math.max(10,parseFloat(getComputedStyle(t).fontSize)*max/w)+'px'})}
function panel(el,w,name,sub){const st=[sub,w.s?'护盾 '+w.s:'',w.b?'灼烧 '+w.b:'',w.p?'中毒 '+w.p:'',w.r?'回复 '+w.r:''].filter(Boolean).map(x=>`<span>${x}</span>`).join('');
$(el).innerHTML=`<div class="row"><b>${name}</b><span class="hp">${Math.max(0,w.hp)} / ${w.max}</span></div><div class="bar"><i></i></div><div class="st">${st}</div>`;const i=$(el).querySelector('i'),from=(w.last??w.hp)*100/w.max,to=Math.max(0,w.hp)*100/w.max;i.style.width=to+'%';if(from!==to)i.animate([{width:from+'%'},{width:to+'%'}],{duration:600,easing:'cubic-bezier(.2,.8,.2,1)'});w.last=Math.max(0,w.hp)}
function render(){draw0();maskCards()}
function draw0(){panel('foe',foe,cfg.name,`${foe.hand.length}张${busy||cfg.nm?'':' · '+(KIND[foe.intent]||foe.intent)}`);panel('me',me,'你',`行动 ${acts}`);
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
function hurt(w,el,n){const block=Math.min(w.s,n);
if(w==me&&n>block){$('blood').animate([{opacity:0},{opacity:1,offset:.12},{opacity:0}],{duration:900});$('app').animate([{transform:'translate(-9px,4px)'},{transform:'translate(8px,-3px)'},{transform:'translate(-5px,2px)'},{transform:'none'}],{duration:380})}sfx(block==n?'shield':'hurt');w.s-=block;w.hp-=n-block;float(el,block==n?'格挡':'−'+(n-block),'#ff8a7a')}
function fly(from,color){sfx('throw');const[x,y]=from,[tx,ty]=pot3(),d=document.createElement('div');d.style.cssText=`position:fixed;z-index:6;left:${x-22}px;top:${y-30}px;width:44px;height:60px;border-radius:9px;background:${color};box-shadow:0 0 20px ${color}`;document.body.append(d);const trail=setInterval(()=>{const q=d.getBoundingClientRect();burst('fire',q.x+q.width/2,q.y+q.height/2,.06)},30);setTimeout(()=>clearInterval(trail),430);d.style.background=`var(--skin) 0 0/100% 100%,${color}`;return d.animate([{transform:'none',opacity:1},{transform:`translate(${(tx-x)*.5}px,${(ty-y)*.5-84}px) perspective(600px) rotateY(180deg) rotate(-6deg) scale(.82)`,opacity:1,offset:.55},{transform:`translate(${tx-x}px,${ty-y}px) perspective(600px) rotateY(360deg) rotate(6deg) scale(.34)`,opacity:.92}],{duration:580,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'}).finished.then(()=>d.remove())}
async function play(w,cards,over_){const mine=w==me,o=mine?foe:me,me_=mine?'me':'foe',o_=mine?'foe':'me',who=mine?'你':cfg.name,ex=mine?excess:!!over_;
const froms=cards.map(c=>!mine&&S?S.at(0,.1,-3.1):mid(document.querySelector(`[data-id="${c.id}"]`)||$(me_)));
const ghosts=mine&&cards.some(c=>c.mys)?await revealMys(cards,froms):[];
const names=cards.map(c=>C[c.k][0]).join(' + ');const syn=cards.length>1?synthOf(cards.map(c=>c.k)):null;
w.hand=w.hand.filter(x=>!cards.includes(x));calm=cards.reduce((t,c)=>t+({ICE:25,FL:15}[c.k]||0),0);if(mine){sel=[];excess=false;acts-=cards.length>1||ex?2:1}render();
if(!mine&&S)S.attack();
await Promise.all(cards.map((c,i)=>wait(i*130).then(()=>ghosts[i]?throwGhost(ghosts[i]):fly(froms[i],`hsl(${C[c.k][2]} 65% 50%)`))));
if(syn){w.syn++;w.plays++;w.hand.push(card(syn));float('pot','合成 '+C[syn][0],'#ffd36a');banner(names+' → '+C[syn][0],'合成牌回到手牌',mine?'#f4ead6':'#ff9a8a');record(who,'合成 '+names+' → '+C[syn][0],[],'合成牌回到手牌');sfx('crystal');burst('crystal',...pot3());render();await wait(700);await addRisk(w,me_,[1]);return}
let out;
if(cards.length>1){let f=empty(),steps=[];
for(const c of cards){f=resolve(c.k,f);steps.push(...f.steps)}
float('pot','预反应！','#ffd36a');
let cur=clone(flask);cur.ppt.push(...f.ppt);cur.gas.push(...f.gas);
for(const ion of f.ions){cur=resolve(ion,cur);steps.push(...cur.steps)}
out={...cur,steps}}
else out=resolve(cards[0].k,flask,ex);
if(ph(flask)[2]!=7&&Math.abs(ph(out)[2]-7)<.1&&out.steps.some(s=>s.eq.startsWith('H⁺+OH⁻')))out.steps.push({eq:'pH = 7',e:{d:6},fx:'flash',see:'指示剂恰好变色'});
const[x,y]=pot3(),before=flask;
if(S){S.react(cards.map(c=>c.k),[],`hsl(${C[cards[0].k][2]},70%,55%)`);S.lay(cards.map(c=>c.k),mine)}
const act=(ex?'过量投入 ':'投入 ')+names,done=[];w.plays++;if(out.steps.length)w.hit++;
const solids=before.ppt.length;flask=clone(out);holdHeat();
if(radiation(flask)>radiation(before)){$('msg').textContent='放射性离子进瓶：每回合开始扣血，沉淀下来才能封住';banner('☢ 放射性','留在溶液里会持续伤人，沉淀可封住','#b8ff30',1500);await wait(900)}
if(ruleIs('凝固')&&flask.ppt.length>solids){w.s+=4;w.shield+=4;float(me_,'凝固护盾 +4','#b9d8ff')}
if(!out.steps.length){showFlask();const cond=cards[0]&&C[cards[0].k][3]=='条件';$('msg').textContent=(mine?'':cfg.name+'：')+names+(cond?' 没有能引发的反应':' 留在瓶中');await wait(600)}
let n=0;for(const st of out.steps){const up=Math.min(99-risk,Math.round(5*gear.k*.75));if(up>0){risk+=up;calm+=up;showFlask();float('pot','不稳定 +'+up,'#ffb060')}w.rx++;w.maxChain=Math.max(w.maxChain,w.chain+1);const m=[1,1.5,2][Math.min(w.chain,2)],rate=flask.t>=2?1.25:1,e=fixed(st),type=st.fx;w.chain++;if(e.d&&!st.filter)e.d=Math.round(e.d*m*rate);if(e.d&&ruleIs('熔炉')&&(type=='gas'||st.eq.includes('↑')))e.d+=3;if(e.d&&gear.d)e.d+=gear.d(flask,st);
if(n++||m>1){float('pot',m>1?'连锁 ×'+m:'连锁反应！','#ffd36a');await wait(500)}
$('msg').textContent=st.see||st.eq;burst(type,x,y);sfx(SND[type]||type);flash(type);if(S)S.fx(type,st.col);if(st.evap&&S){S.fx('steam');S.evap()}
banner(st.eq,(st.see?st.see+'<br>':'')+(mine?'':cfg.name+' · ')+text(e)+(e.how?'<br><small>'+e.how+'</small>':''),mine?'#f4ead6':'#ff9a8a',6000);navigator.vibrate&&vibOn&&navigator.vibrate(type=='boom'||type=='thermite'?[60,40,90]:30);
if(e.d){document.body.classList.remove('shake');document.body.offsetWidth;document.body.classList.add('shake')}
await wait(450);
if(e.d){w.dmg+=e.d;if(e.d>w.bestDmg){w.bestDmg=e.d;w.bestEq=st.eq}hurt(o,o_,e.d);if(mine&&S)S.hit()}
if(e.s){sfx('shield');w.s+=e.s;w.shield+=e.s;float(me_,'护盾 +'+e.s,'#b9d8ff')}
if(e.h){sfx('heal');const got=Math.min(w.max-w.hp,e.h),overH=e.h-got;w.hp+=got;w.heal+=got;
if(got)float(me_,'+'+got,'#8ff5a8');
if(overH>=2){w.s+=Math.floor(overH/2);await wait(250);float(me_,'溢出转护盾 +'+Math.floor(overH/2),'#b9d8ff')}}
if(e.r){w.r=Math.min(3,(w.r||0)+e.r);float(me_,'持续回复','#8ff5a8')}
if(e.b)o.b+=e.b;if(e.p)o.p+=e.p;
if(e.q&&o.hand.length){o.hand.splice(Math.random()*o.hand.length|0,1);float(o_,'手牌 −1','#dff')}
done.push({eq:st.eq,see:st.see,eff:text(e)});
render();if(me.hp<=0||foe.hp<=0)break;await wait(3600)}
showFlask();record(who,act,done,done.length?'':(C[cards[0].k][3]=='条件'?'瓶中没有满足该条件的反应物':'瓶中暂时没有能和它反应的物质'));render();
questCheck(w,out.steps);if(me.hp>0&&foe.hp>0)await addRisk(w,me_,out.steps);await wait(300)}
function over(){if(me.hp>0&&foe.hp>0)return false;busy=true;const win=foe.hp<=0;sfx(win?'win':'lose');
if(win){if(S)S.die();burst('flash',W/2,H/3);burst('crystal',W/2,H/2,2)}
setTimeout(()=>showEnd(win),win?3200:900);return true}
function status(w,el){const who=w==me?'你':cfg.name,ev=[];
if(w.r&&w.hp>0){const got=Math.min(w.max-w.hp,4);w.hp+=got;w.heal+=got;w.r--;if(got){float(el,'回复 +'+got,'#8ff5a8');burst('water',...mid($(el)),.3);ev.push('持续回复 +'+got)}}
if(w.b){w.hp-=w.b;float(el,'灼烧 −'+w.b,'#ffb347');burst('fire',...mid($(el)),.3);ev.push('灼烧 −'+w.b);w.b--}
const rad=radiation(flask);if(rad){w.hp-=rad;float(el,'辐射 −'+rad,'#b8ff30');burst('gas',...mid($(el)),.3);ev.push('辐射 −'+rad)}
if(w.p){w.hp-=w.p;float(el,'中毒 −'+w.p,'#b7e34b');burst('gas',...mid($(el)),.3);ev.push('中毒 −'+w.p);w.p--}
if(ev.length)record(who,'回合结算',[],ev.join('，'));render()}
async function foeTurn(){busy=true;fume(me);if(over())return;banner(cfg.name+' 的回合','','#ff6a5a',900);render();foe.s=0;mercy(foe);status(foe,'foe');await wait(900);if(over())return;
foe.chain=0;if(cfg.nm)await nmTurn();else{const pool=foe.hand.filter(c=>C[c.k][3]==foe.intent);
let pick=[best(pool.length?pool:foe.hand)],ex=false;
if(cfg.level==2){const top=best(foe.hand);pick=[top];const base=value(resolve(top.k,flask).steps);
for(const c of foe.hand){if(['条件','操作'].includes(C[c.k][3]))continue;if(value(resolve(c.k,flask,true).steps)>base+8){pick=[c];ex=true;break}}}
if(cfg.level&&booms(pick[0],ex)){pick=[best(foe.hand)];ex=false}
await play(foe,pick,ex);}if(over())return;
fill(foe);me.s=0;status(me,'me');if(over())return;fill(me);mercy(me);me.swap=1;acts=2;me.chain=0;me.drop=1;round++;if(endCD>0)endCD--;fume(foe);if(over())return;if(toxics().length&&Math.random()<.5){flask.gas=flask.gas.filter(x=>!TOXIC.test(x));record(cfg.name,'尾气吸收',[],'')}vent();mystery();
if(flask.p){flask.p-=Math.sign(flask.p);showFlask()}
if(flask.t){const steps=[];flask.t-=Math.sign(flask.t);shift(flask,steps);if(steps.length){record('瓶子','温度回落',steps.map(s=>({eq:s.eq,see:s.see,eff:''})),'');banner(steps[0].eq,steps[0].see)}showFlask()}
holdHeat();arenaRound();plan();busy=false;render();banner('你的回合','行动 2 次','#f1c76b',900);gearRound();render()}
$('ex').onclick=()=>{if(busy)return;excess=!excess;sfx('pick');render()};
$('msg').onclick=()=>{if(!busy)showLog()};
$('drop').onclick=()=>{if(busy)return;dropping=!dropping;sfx('pick');render()};
$('go').onclick=async()=>{if(marks||busy||!acts||!sel.length)return;busy=true;await play(me,[...sel]);if(over())return;busy=false;render();if(!acts)foeTurn()};
$('swap').onclick=swapClick;
$('dump').onclick=dump;$('drop').addEventListener('click',()=>showFlask());
$('end').onclick=()=>{if(busy)return;if(endCD>0){$('msg').textContent='结束回合冷却中，还要 '+endCD+' 回合——快炸了也得自己想办法';sfx('pick');return}endCD=3;marks=null;sel=[];dropping=false;record('你','提前结束回合',[],'结束回合进入 3 回合冷却');foeTurn()};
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
$('set-home').onclick=()=>{
  if(cfg&&cfg.nm&&me.hp>0&&foe.hp>0){$('settings').style.display='none';banner('出不去的','降临者锁死了这间实验室','#7dffc8',2200);$('msg').textContent='噩梦模式不能返回首页。打完这一局，才能离开。';return}
  if($('home').style.display=='none'&&me.hp>0&&foe.hp>0){
    $('settings').style.display='none';
    const o=panelOv('<h2>这一局还没打完</h2><p class="sub">继续打，还是重新开始？</p><div class="end-btns"><button class="btn go big" id="ask-continue">继续对局</button><button class="btn big" id="ask-restart">重新开始</button><button class="btn big" id="ask-home">回首页</button></div>');
    $('menu').onclick=null;$('ask-continue').onclick=()=>closeMenu();
    $('ask-restart').onclick=()=>{closeMenu();begin(cfg)};
    $('ask-home').onclick=()=>{closeMenu();busy=true;$('home').style.display='flex';render()};
    return}
  $('settings').style.display='none';busy=true;$('home').style.display='flex';render()};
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
$('home-atlas').onclick=()=>{renderAtlas();$('atlas').style.display='flex';sfx('pick')};
$('atlas-close').onclick=()=>$('atlas').style.display='none';
$('home-story').onclick=()=>{startAudio();storyMenu()};$('home-free').onclick=()=>{startAudio();freeMenu()};
if(S)S.res(Math.min(quality,devicePixelRatio||1));
start();busy=true;$('banner').getAnimations().forEach(a=>a.cancel());$('home').style.display='flex';render();
