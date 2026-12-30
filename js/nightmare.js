// 噩梦模式：降临者 —— 内置化学 AI 小模型（推演引擎）
// 它的目标：把你的生命打到 0（你 60 血带护盾，它 90 血，看不到你的手牌），每回合 2 次行动。
// 它怎么赢：用全部化学反应表（沉淀/气体/氧化还原/络合/电解/平衡/条件反应）
//   对手牌所有打法做完整推演——单张、过量、2-3 张预反应、合成——
//   按真实游戏数值评分：伤害、治疗、护盾、灼烧中毒、任务奖励、斩杀线、
//   炸瓶风险（不稳定度满 100 炸瓶，双方受伤），并推演你下一回合最狠的回应，
//   宁可不出手也不把自己炸了，也不给你留一瓶能反杀的料。
function startNightmare(){begin({mode:'free',pool:POOL,hp:90,myhp:300,level:2,type:0,nm:true,name:'降临者'})}
const relief=k=>({ICE:25,FL:15}[k]||0);
// 模拟一手牌打进瓶子 f 的完整结果（与 play() 同规则：预反应先互相反应再投入）
function sim(cards,ex,f0){
  if(cards.length>1){let f=empty(),steps=[];
    for(const c of cards){f=resolve(c.k,f);steps.push(...f.steps)}
    let cur=clone(f0);cur.ppt.push(...f.ppt);cur.gas.push(...f.gas);
    for(const ion of f.ions){cur=resolve(ion,cur);steps.push(...cur.steps)}
    return{...cur,steps}}
  return resolve(cards[0].k,f0,ex)}
// 枚举一手牌所有合法打法
function moves(hand,left){
  const out=[],ion=c=>!['条件','操作'].includes(C[c.k][3]);
  for(const c of hand){out.push({cards:[c],ex:false,cost:1});
    if(left>=2&&ion(c))out.push({cards:[c],ex:true,cost:2})}
  if(left>=2){const ions=hand.filter(ion);
    for(let i=0;i<ions.length;i++)for(let j=i+1;j<ions.length;j++){
      out.push({cards:[ions[i],ions[j]],ex:false,cost:2});
      for(let k=j+1;k<ions.length;k++)out.push({cards:[ions[i],ions[j],ions[k]],ex:false,cost:2})}}
  return out}
// 一手牌的价值：真实数值 + 任务 + 斩杀
function moveValue(o){const v=value(o.steps);
  return v+(o.steps.some(quest[1])?QBONUS:0)+(v>=me.hp+me.s?1000:0)}
// 不偷看你的手牌：从牌库抽样，估计你拿着 7 张牌时大概能打出什么
let sample=[];
function threat(f,r){const vals=[];let boom=0;for(const k of sample){const o=resolve(k,f),n=r+riskGain(o,o.steps)-relief(k);
 if(n>=100){boom++;continue}vals.push(value(o.steps)+(o.steps.some(quest[1])?QBONUS:0))}
 vals.sort((a,b)=>a-b);return(vals[vals.length*.85|0]||0)-12*boom/(sample.length||1)}
// 和你一样，每回合能手动换一次仪器：快炸时换稳的，否则换伤害高的
function nmGear(){const now=gear;let best_=now,top=-1e9;for(const g of GEARS){gear=g;let v=0;
 for(const c of foe.hand){const o=resolve(c.k,flask),n=risk+riskGain(o,o.steps);
 let d=value(o.steps);if(g.d)for(const st of o.steps)if(st.e&&st.e.d)d+=g.d(flask,st);if(n<100)v=Math.max(v,d-Math.max(0,n-60)*.4)}
 if(g===now)v+=1;if(v>top){top=v;best_=g}}gear=now;
 if(best_!==now){setGear(best_);record(cfg.name,'换用'+best_.n,[],best_.t);showFlask()}}
async function nmTurn(){
  // 与玩家完全同权同限：倒瓶每局一次、换牌/滴管每回合一次、跳过回合 3 回合冷却
  if(foe.dump==null){foe.dump=1;foe.endCD=0}
  foe.swap=1;foe.drop=1;if(foe.endCD>0)foe.endCD--;
  const loaded=flask.ions.length+flask.ppt.length+flask.gas.length;
  if(risk>=75&&loaded&&foe.dump){foe.dump=0;const dumped=bottleText(flask);flask=empty();holdHeat();risk=0;fogK=null;gasMark=[];
    record(cfg.name,'倒空烧瓶',[],'倒掉：'+dumped);$('msg').textContent='降临者倒空了烧瓶';sfx('water');showFlask();render();await wait(800)}
  else if(risk>=85&&loaded&&!foe.endCD){foe.endCD=3;record(cfg.name,'跳过回合',[],'跳过进入 3 回合冷却');
    $('msg').textContent='降临者看着快炸的瓶子，跳过了回合';render();await wait(800);return}
  if(foe.drop&&flask.ions.length&&(toxics().length||risk>=60)){
    const bad=['H','OH','MnO4','Cr2O7','ClO'].find(k=>flask.ions.includes(k))||flask.ions[0];
    flask.ions.splice(flask.ions.indexOf(bad),1);foe.drop=0;
    record(cfg.name,'用滴管吸走 '+(SPEC[bad]||C[bad][0]),[],'');sfx('water');showFlask();render();await wait(500)}
  const keys=(cfg.pool||POOL).filter(k=>C[k]);sample=[...Array(36)].map(()=>keys[Math.random()*keys.length|0]);
  nmGear();let left=2,acted=false;
  if(toxics().length){flask.gas=flask.gas.filter(x=>!TOXIC.test(x));left--;record(cfg.name,'尾气吸收',[],'耗 1 行动');showFlask();await wait(500)}
  const solo=c=>value(resolve(c.k,flask).steps);
  if(foe.swap&&Math.max(...foe.hand.map(solo))<6){
    const worst=[...foe.hand].sort((a,b)=>solo(a)-solo(b)).slice(0,3);
    foe.hand=foe.hand.filter(c=>!worst.includes(c));draw(foe,worst.length);foe.swap=0;
    record(cfg.name,'换牌 '+worst.length+' 张',[],'');$('msg').textContent='降临者换了 '+worst.length+' 张牌';render();await wait(600)}
  while(left>0&&!over()){
    // 第一轮粗筛：只算即时收益与炸瓶风险，留前 8 名
    const cand=[];
    for(const m of moves(foe.hand,left)){
      if(m.cards.length>1&&synthOf(m.cards.map(c=>c.k)))continue;
      const o=sim(m.cards,m.ex,flask);
      const n=Math.max(0,risk+riskGain(o,o.steps)-m.cards.reduce((t,c)=>t+relief(c.k),0));
      if(n>=100)continue;
      cand.push({m,o,n,rough:moveValue(o)-Math.max(0,n-55)*.35})}
    cand.sort((a,b)=>b.rough-a.rough);
    // 第二轮精算：前 8 名逐个推演你的反杀与它自己的续招
    let pick=null,top=-.8*threat(flask,risk);
    for(const{m,o,n,rough}of cand.slice(0,6)){
      let s=rough-.8*threat(o,n);
      if(left-m.cost>=1){
        const rest=foe.hand.filter(c=>!m.cards.includes(c));let follow=0;
        for(const m2 of moves(rest,left-m.cost).filter(x=>x.cards.length<3)){
          const o2=sim(m2.cards,m2.ex,o);
          const n2=Math.max(0,n+riskGain(o2,o2.steps)-m2.cards.reduce((t,c)=>t+relief(c.k),0));
          if(n2<100)follow=Math.max(follow,moveValue(o2)-Math.max(0,n2-55)*.35)}
        s+=.85*follow}
      if(s>top){top=s;pick=m}}
    if(gear.act&&!acted){const o=resolve(gear.act[0],flask),n=risk+riskGain(o,o.steps),sc=value(o.steps)-.8*threat(o,n);
      if(n<100&&o.steps.length&&sc>top){acted=true;left--;await play(foe,[card(gear.act[0])],false);continue}}
    if(!pick){
      if(!foe.endCD){foe.endCD=3;record(cfg.name,'跳过回合',[],'跳过进入 3 回合冷却');
        $('msg').textContent='降临者推演了所有打法，跳过了回合';break}
      // 跳过在冷却：和玩家一样必须硬着头皮打，挑最不炸的一张
      const safe=foe.hand.map(c=>{const o=resolve(c.k,flask);return{c,n:risk+riskGain(o,o.steps)-relief(c.k)}})
        .filter(x=>x.n<100).sort((a,b)=>a.n-b.n)[0];
      if(!safe)break;
      $('msg').textContent='降临者跳过冷却中，只能硬打';
      left-=1;await play(foe,[safe.c],false);continue}
    left-=pick.cost;await play(foe,pick.cards,pick.ex);if(left>0)await wait(700)}
}

// —— 噩梦锁定：进来了就出不去 ——
const NM_KEY='hx-nightmare-save';
function saveNm(){try{if(cfg&&cfg.nm&&me.hp>0&&foe.hp>0)
  localStorage.setItem(NM_KEY,JSON.stringify({me,foe,flask,risk,round,endCD,acts,rule,gear:GEARS.indexOf(gear),quest:QUESTS.indexOf(quest),log}));
  else if(cfg&&cfg.nm)localStorage.removeItem(NM_KEY)}catch(e){}}
setInterval(saveNm,1000);addEventListener('beforeunload',saveNm);
addEventListener('load',()=>{let s=null;try{s=JSON.parse(localStorage.getItem(NM_KEY))}catch(e){}
  if(!s||s.me.hp<=0||s.foe.hp<=0)return;
  startNightmare();
  Object.assign(me,s.me);Object.assign(foe,s.foe);flask=s.flask;risk=s.risk;round=s.round;
  endCD=s.endCD;acts=s.acts;rule=s.rule;LOCK=ruleIs('凝固');gear=GEARS[s.gear]||gear;
  quest=QUESTS[s.quest]||quest;log=s.log||[];busy=false;sel=[];marks=null;if(acts<=0){acts=2;me.swap=1;me.drop=1;fill(me)}
  if(S)S.deity(true);showFlask();render();
  const lines=[
    ['Ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn','在拉莱耶的宅邸中，沉睡的克苏鲁候汝入梦'],
    ['Cthulhu fhtagn','克苏鲁在沉睡——而你醒着，这才是惩罚'],
    ['Ia! Ia! Cthulhu fhtagn!','万岁！万岁！克苏鲁在沉睡！'],
    ['Yog-Sothoth knows the gate. Yog-Sothoth is the gate.','犹格·索托斯知晓门，犹格·索托斯即是门'],
    ['That is not dead which can eternal lie','永恒长眠者，并非死者']];
  const L=lines[Math.random()*lines.length|0];
  apo('back',[L[0],L[1]+'。你又回来了。'],3800);
  $('msg').textContent=L[0]+'——'+L[1]+'。打完这一局，才能离开。'});
// 结局：克苏鲁特效与台词（showEnd 后叠加）
const _showEnd=showEnd;
showEnd=function(win){_showEnd(win);try{localStorage.removeItem(NM_KEY)}catch(e){}
  if(!cfg.nm)return;
  if(S)S.depart(win);
  if(win){sfx('flash');apo('win',['群星偏离了轨道','祂合上了眼。门，为你打开了。'],4800)}
  else{sfx('boom');apo('lose',['Cthulhu fhtagn','你的意识沉入瓶底，祂收下了它。'],5200)}};

// 全屏演出：只看不挡，点击可以穿透过去
function apo(kind,lines,ms){document.querySelectorAll('.apo').forEach(e=>e.remove());
const d=document.createElement('div');d.className='apo '+kind;d.style.setProperty('--ms',ms+'ms');
// 版画风仪式：符文法阵、蜡烛、触手、群眼、余烬
const R=Math.random,P=(r,a)=>(50+Math.cos(a)*r).toFixed(2)+' '+(50+Math.sin(a)*r).toFixed(2),
line=(p,t,c='')=>`<path class="d ${c}" pathLength="1" style="animation-delay:${t}s" d="${p}"/>`,ring=(r,t,c)=>line(`M50 ${50-r}a${r} ${r} 0 1 1 -.01 0`,t,c),
poly=(n,step,r)=>[...Array(n+1)].map((_,i)=>(i?'L':'M')+P(r,i*step*6.2832/n-1.5708)).join(''),
eye=(x,y,w,t,c='')=>`<g transform="translate(${x} ${y}) scale(${w/44})"><g class="lid ${c}" style="animation-delay:${t}s"><path class="ball" d="M-22 0Q0 -19 22 0Q0 19 -22 0Z"/><circle r="9.5"/>${[...Array(16)].map((_,i)=>`<path class="fine" d="M${Math.cos(i*.393)*4} ${Math.sin(i*.393)*4}L${Math.cos(i*.393)*9} ${Math.sin(i*.393)*9}"/>`).join('')}<path class="slit" d="M0 -8Q3.6 0 0 8Q-3.6 0 0 -8Z"/><circle class="glint" cx="3" cy="-3" r="1.3"/>${[-2,-1,0,1,2].map(i=>`<path class="fine" d="M${i*8} ${-9.5+i*i*1.3}l${i*1.6} -5"/>`).join('')}</g></g>`;
let ticks='';for(let i=0;i<72;i++)ticks+=`M${P(44.5,i*.0873)}L${P(i%6?45.8:47.5,i*.0873)}`;
const moons=[...Array(6)].map((_,i)=>{const[x,y]=P(38,i*1.0472-1.5708).split(' ');return`<circle class="seal" cx="${x}" cy="${y}" r="3.2"/><circle cx="${+x+(i-2.5)*.6}" cy="${y}" r="2" fill="var(--ink)"/>`}).join('');
const runes='ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';
// 从两侧和下方爬进来的触手，带一排吸盘
// 由粗到细的脊线：沿途转向越来越快，尖端自然卷起来
const H=100*innerHeight/innerWidth,tent=(x,y,ang,len,curl,w,t)=>{const L=[],Rr=[],S_=[];let px=x,py=y;
for(let i=0;i<=40;i++){const u=i/40,a=ang+Math.sin(u*5+t*9)*.35+curl*u*u*u*4.2,r=w*Math.pow(1-u,.8)+.15,nx=-Math.sin(a),ny=Math.cos(a);
L.push((px+nx*r).toFixed(1)+' '+(py+ny*r).toFixed(1));Rr.unshift((px-nx*r).toFixed(1)+' '+(py-ny*r).toFixed(1));
if(i%3==1&&i<34)S_.push(`<ellipse class="suck" style="animation-delay:${(t+u).toFixed(2)}s" cx="${px+nx*r*.45*curl}" cy="${py+ny*r*.45*curl}" rx="${r*.34}" ry="${r*.26}" transform="rotate(${a*57.3} ${px+nx*r*.45*curl} ${py+ny*r*.45*curl})"/>`);
px+=Math.cos(a)*len/40;py+=Math.sin(a)*len/40}
return`<g class="arm" style="transform-origin:${x}px ${y}px;animation-delay:${(-t*4).toFixed(2)}s"><g class="grow" style="transform-origin:${x}px ${y}px;animation-delay:${t}s"><path class="flesh" d="M${L.join('L')}L${Rr.join('L')}Z"/>${S_.join('')}</g></g>`};
let arms='';for(const d of[1,-1]){const X=d>0?-4:104,A=v=>d>0?v:3.1416-v;
[[.12,-.1,34,1,3.2],[.4,.25,30,-1,2.6],[.68,-.35,40,1,4.4],[.96,-.75,52,-1,6]].forEach(([fy,an,len,c,w],i)=>arms+=tent(X,H*fy,A(an),len,c*d,w,.12*i+(d<0?.07:0)))}
const candles=[...Array(9)].map((_,i)=>{const a=i*.698-1.5708;return`<span class="candle" style="left:${50+Math.cos(a)*50}%;top:${50+Math.sin(a)*50}%;--t:${.2+i*.13}s"><i></i></span>`}).join('');
const words=t=>[...t].map((c,i)=>`<em style="animation-delay:${(.9+i*Math.min(.05,1.2/t.length)).toFixed(2)}s">${c==' '?'&nbsp;':c}</em>`).join('');
d.innerHTML=`<svg class="arms" viewBox="0 0 100 ${H}">${arms}</svg><canvas></canvas>
<div class="altar"><svg viewBox="0 0 100 100">
<g class="turn">${ring(49,0)}${ring(47.8,.1,'fine')}${line(ticks,.25,'fine')}</g>
<g class="turn back"><defs><path id="rp" d="M50 8.5a41.5 41.5 0 1 1 -.01 0"/></defs><text class="rune"><textPath href="#rp" textLength="258">${[...Array(52)].map(()=>runes[R()*runes.length|0]).join('')}</textPath></text>${ring(44,.3,'fine')}${ring(39.8,.4)}</g>
<g class="turn slow">${line('M'+P(38,-1.5708)+'L'+P(38,.524)+'L'+P(38,2.618)+'Z',.5)}${line('M'+P(38,.524-1.5708)+'L'+P(38,2.618-1.5708)+'L'+P(38,4.712-1.5708)+'Z',.65)}${moons}</g>
<g class="turn back">${line(poly(5,2,25),.8,'fine')}${ring(26.5,.9)}</g>
${eye(50,50,34,.9,'main')}${[0,1,2,3,4].map(i=>{const[x,y]=P(19,i*1.2566+1.5708).split(' ');return eye(+x,+y,7.5,1.5+i*.14)}).join('')}
</svg>${candles}</div>
<div class="words"><b></b><b></b><p>${words(lines[0])}</p><hr><p>${words(lines[1])}</p></div><small class="skip">点两下跳过</small>`;
requestAnimationFrame(()=>{const c=d.querySelector('canvas');if(!c)return;const g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
const col=getComputedStyle(d).getPropertyValue('--ink'),E=[...Array(90)].map(()=>({x:R()*c.width,y:R()*c.height,v:.3+R()*1.3,r:.6+R()*1.8,p:R()*6}));
(function f(t){if(!d.isConnected)return;g.clearRect(0,0,c.width,c.height);g.fillStyle=col;for(const e of E){e.y+=kind=='lose'?e.v:-e.v;if(e.y<0)e.y=c.height;if(e.y>c.height)e.y=0;g.globalAlpha=.25+.55*Math.abs(Math.sin(t/400+e.p));g.beginPath();g.arc(e.x+Math.sin(t/900+e.p)*14,e.y,e.r,0,7);g.fill()}requestAnimationFrame(f)})(0)});
if(S&&kind=='deny')S.loom();
document.body.append(d);let taps=0,last=0;
d.addEventListener('click',e=>{e.stopPropagation();const n=Date.now();taps=n-last<900?taps+1:1;last=n;
if(taps>=2)d.remove();else d.querySelector('.skip').textContent='再点一下跳过'});setTimeout(()=>d.classList.add('gone'),ms-700);setTimeout(()=>d.remove(),ms)}
// 想逃？噩梦里“回首页”不起作用，只有分出生死才能离开
let denied=0;
document.addEventListener('click',e=>{if(!e.target.closest('#set-home')||!cfg||!cfg.nm||me.hp<=0||foe.hp<=0)return;
e.stopImmediatePropagation();e.preventDefault();$('settings').style.display='none';
if(denied>0&&Math.random()<.2){denied=0;try{localStorage.removeItem(NM_KEY)}catch(err){}cfg.nm=false;if(typeof setBossMusic=='function')setBossMusic(false);if(S)S.deity(false);busy=true;$('home').style.display='flex';banner('逃出来了','门开了一条缝','#7dffc8',2200);render();return}
const L=[['你要去哪里？','门不存在。只有胜负能放你走。'],['坐下。','实验还没有结束。'],['祂一直看着你','转过身，也还是这张桌子。']][denied++%3];
sfx('boom');if(navigator.vibrate)navigator.vibrate([60,40,120]);apo('deny',L,3200);
document.body.classList.remove('shake');document.body.offsetWidth;document.body.classList.add('shake')},true);
