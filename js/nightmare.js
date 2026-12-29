// 噩梦模式：降临者 —— 内置化学 AI 小模型（推演引擎）
// 它的目标：把你的生命打到 0（你 60 血带护盾，它 90 血），每回合 2 次行动。
// 它怎么赢：用全部化学反应表（沉淀/气体/氧化还原/络合/电解/平衡/条件反应）
//   对手牌所有打法做完整推演——单张、过量、2-3 张预反应、合成——
//   按真实游戏数值评分：伤害、治疗、护盾、灼烧中毒、任务奖励、斩杀线、
//   炸瓶风险（不稳定度满 100 炸瓶，双方受伤），并推演你下一回合最狠的回应，
//   宁可不出手也不把自己炸了，也不给你留一瓶能反杀的料。
function startNightmare(){begin({mode:'free',pool:POOL,hp:90,level:2,type:0,nm:true,name:'降临者'})}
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
// 你下一回合在瓶子 f、不稳定度 r 下最狠的一手（含预反应）
function threat(f,r){let best_=0;
  for(const m of moves(me.hand,2).filter(m=>m.cards.length<3)){const o=sim(m.cards,m.ex,f);
    const n=Math.max(0,r+riskGain(o,o.steps)-m.cards.reduce((t,c)=>t+relief(c.k),0));
    if(n>=100)continue;
    best_=Math.max(best_,value(o.steps)+(o.steps.some(quest[1])?QBONUS:0))}
  return best_}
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
  let left=2;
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
  if(!over()&&toxics().length){flask.gas=flask.gas.filter(x=>!TOXIC.test(x));record(cfg.name,'尾气吸收',[],'');showFlask()}}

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
  quest=QUESTS[s.quest]||quest;log=s.log||[];busy=false;sel=[];marks=null;
  if(S)S.deity(true);showFlask();render();
  const lines=[
    ['Ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn','在拉莱耶的宅邸中，沉睡的克苏鲁候汝入梦'],
    ['Cthulhu fhtagn','克苏鲁在沉睡——而你醒着，这才是惩罚'],
    ['Ia! Ia! Cthulhu fhtagn!','万岁！万岁！克苏鲁在沉睡！'],
    ['Yog-Sothoth knows the gate. Yog-Sothoth is the gate.','犹格·索托斯知晓门，犹格·索托斯即是门'],
    ['That is not dead which can eternal lie','永恒长眠者，并非死者']];
  const L=lines[Math.random()*lines.length|0];
  banner(L[0],L[1],'#7dffc8',4200);
  $('msg').textContent=L[0]+'——'+L[1]+'。打完这一局，才能离开。'});
// 结局：克苏鲁特效与台词（showEnd 后叠加）
const _showEnd=showEnd;
showEnd=function(win){_showEnd(win);try{localStorage.removeItem(NM_KEY)}catch(e){}
  if(!cfg.nm)return;
  const d=document.createElement('div');d.className='cthulhu';
  d.innerHTML=win
    ?'<div class="ct-eye">◉</div><div class="ct-line">When the stars are right, they can plunge from world to world through the sky</div><div class="ct-line2">群星归位之时，祂们将自天穹降临，穿行于世界之间。你只是把那一天，又推迟了一点。</div>'
    :'<div class="ct-eye">◉</div><div class="ct-line">Ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn</div><div class="ct-line2">在拉莱耶的宅邸中，沉睡的克苏鲁候汝入梦。你的意识，沉入了瓶底。</div>';
  document.body.append(d);setTimeout(()=>d.classList.add('show'),50);
  d.onclick=()=>d.remove();setTimeout(()=>{if(d.parentNode)d.remove()},9000)};
