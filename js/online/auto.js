// 「自动」优待（仅主人 UID）：崩铁式自动打牌，噩梦小模型同款推演
// 枚举单张/过量/2-3 张预反应，用 resolve/fixed 真模拟打分：
// 伤害/治疗/护盾/任务/斩杀/炸瓶风险/对手反杀/自己续招，含换牌/跳过/倒瓶/滴管/仪器/尾气
let autoOn=false,autoGearTurn='';
const autoBtn=()=>$('auto');
function autoSync(){const b=autoBtn();if(!b)return;
  b.textContent=autoOn?'⏸ 自动中':'▶ 自动';b.classList.toggle('on',autoOn);
  b.style.background=autoOn?'linear-gradient(180deg,#7dffc8,#2ea87a)':'';
  b.style.color=autoOn?'#06281a':'';b.style.fontWeight=autoOn?'700':'';
  b.style.display=user&&String(user.uid)=='1'?'':'none'}
addEventListener('load',()=>{const b=autoBtn();if(b)b.onclick=()=>{autoOn=!autoOn;sfx('pick');autoSync();
  toast(autoOn?'自动打牌开启，降临者替你出手':'自动打牌关闭');if(autoOn)autoStep()}});
const aRelief=k=>({ICE:25,FL:15}[k]||0);
function aValue(steps){let v=0;const m=[1,1.5,2][Math.min(me.chain||0,2)];
  for(const st of steps){const e=fixed(st);
    v+=(e.d||0)*m+(e.s||0)*.6+(e.h&&me.hp<me.max-12?e.h:0)+(e.r||0)*4+((e.b||0)+(e.p||0))*3+(e.q||0)*3;
    if(e.d&&gear.d)v+=gear.d(flask,st)}
  return v}
const aMoveValue=o=>{const v=aValue(o.steps);
  return v+(o.steps.some(quest[1])?QBONUS:0)+(v>=foe.hp+foe.s?1000:0)};
function aSim(cards,ex,f0){
  if(cards.length>1){let f=empty(),steps=[];
    for(const c of cards){f=resolve(c.k,f);steps.push(...f.steps)}
    let cur=clone(f0);cur.ppt.push(...f.ppt);cur.gas.push(...f.gas);
    for(const ion of f.ions){cur=resolve(ion,cur);steps.push(...cur.steps)}
    return{...cur,steps}}
  return resolve(cards[0].k,f0,ex)}
function aMoves(hand,left){
  const out=[],ion=c=>['阳','阴'].includes(C[c.k][3]); // 多张预反应服务端只收阳/阴离子，化合物/单质/气体混入会被拒
  for(const c of hand){out.push({cards:[c],ex:false,cost:1});
    if(left>=2&&ion(c))out.push({cards:[c],ex:true,cost:2})}
  if(left>=2){const ions=hand.filter(ion);
    for(let i=0;i<ions.length;i++)for(let j=i+1;j<ions.length;j++){
      out.push({cards:[ions[i],ions[j]],ex:false,cost:2});
      for(let k=j+1;k<ions.length;k++)out.push({cards:[ions[i],ions[j],ions[k]],ex:false,cost:2})}}
  return out}
let aSample=[];
function aThreat(f,r){const vals=[];let boom=0;
  for(const k of aSample){const o=resolve(k,f),n=r+riskGain(o,o.steps)-aRelief(k);
    if(n>=100){boom++;continue}vals.push(aValue(o.steps)+(o.steps.some(quest[1])?QBONUS:0))}
  vals.sort((a,b)=>a-b);return(vals[vals.length*.85|0]||0)-12*boom/(aSample.length||1)}
let aLast='';
function aAct(a){const k=JSON.stringify(a)+'|'+round+'/'+acts+'/'+me.hand.map(c=>c.id).join(',');
  if(k===aLast){ // 同一动作被服务端拒过：改打第一张单牌，别原地重试闪按钮
    if(a.a=='play'&&me.hand.length&&!(a.ids.length==1&&a.ids[0]==me.hand[0].id))return aAct({a:'play',ids:[me.hand[0].id],ex:false});return}
  aLast=k;return act(a)}
function autoStep(){
  if(!autoOn||!user||String(user.uid)!='1'||!canAct()||!me||!flask)return;
  const loaded=flask.ions.length+flask.ppt.length+flask.gas.length;
  if(risk>=75&&loaded&&me.dump)return aAct({a:'dump'});
  if(risk>=85&&loaded&&!endCD)return aAct({a:'end'});
  if(me.drop&&flask.ions.length&&(toxics().length||risk>=60)){
    const bad=['H','OH','MnO4','Cr2O7','ClO'].find(k=>flask.ions.includes(k))||flask.ions[0];
    return aAct({a:'drop',key:bad})}
  // 每回合一次：仪器换到最有利的（快炸换稳的，否则换伤害高的）
  const turnKey=round+'/'+acts+'/'+me.hand.length;
  if(me.gear&&autoGearTurn!==turnKey){autoGearTurn=turnKey;
    const now=gear;let best=now,top=-1e9;
    for(const g of GEARS){gear=g;let v=0;
      for(const c of me.hand){const o=resolve(c.k,flask),n=risk+riskGain(o,o.steps);
        if(n<100)v=Math.max(v,aValue(o.steps)-Math.max(0,n-60)*.4)}
      if(g===now)v+=1;if(v>top){top=v;best=g}}
    gear=now;
    if(best!==now)return aAct({a:'gear',i:GEARS.indexOf(best)})}
  if(toxics().length&&acts>=2)return aAct({a:'absorb'});
  const keys=POOL.filter(k=>C[k]);
  aSample=[...Array(36)].map(()=>keys[Math.random()*keys.length|0]);
  const solo=c=>aValue(resolve(c.k,flask).steps);
  if(me.swap&&me.hand.length&&Math.max(...me.hand.map(solo))<6){
    const worst=[...me.hand].sort((a,b)=>solo(a)-solo(b)).slice(0,3);
    return aAct({a:'swap',ids:worst.map(c=>c.id)})}
  const cand=[];
  for(const m of aMoves(me.hand,acts)){
    if(m.cards.length>1&&synthOf(m.cards.map(c=>c.k)))continue;
    const o=aSim(m.cards,m.ex,flask);
    const n=Math.max(0,risk+riskGain(o,o.steps)-m.cards.reduce((t,c)=>t+aRelief(c.k),0));
    if(n>=100)continue;
    cand.push({m,o,n,rough:aMoveValue(o)-Math.max(0,n-55)*.35})}
  cand.sort((a,b)=>b.rough-a.rough);
  let pick=null,top=-.8*aThreat(flask,risk);
  for(const{m,o,n,rough}of cand.slice(0,6)){
    let s=rough-.8*aThreat(o,n);
    if(acts-m.cost>=1){
      const rest=me.hand.filter(c=>!m.cards.includes(c));let follow=0;
      for(const m2 of aMoves(rest,acts-m.cost).filter(x=>x.cards.length<3)){
        const o2=aSim(m2.cards,m2.ex,o);
        const n2=Math.max(0,n+riskGain(o2,o2.steps)-m2.cards.reduce((t,c)=>t+aRelief(c.k),0));
        if(n2<100)follow=Math.max(follow,aMoveValue(o2)-Math.max(0,n2-55)*.35)}
      s+=.85*follow}
    if(s>top){top=s;pick=m}}
  if(gear.act&&me.act&&acts>=1){
    const o=resolve(gear.act[0],flask),n=risk+riskGain(o,o.steps);
    const sc=aValue(o.steps)-.8*aThreat(o,n);
    if(n<100&&o.steps.length&&sc>top)return aAct({a:'gearAct'})}
  if(pick)return aAct({a:'play',ids:pick.cards.map(c=>c.id),ex:pick.ex});
  if(!endCD)return aAct({a:'end'});
  const safe=me.hand.map(c=>{const o=resolve(c.k,flask);
      return{c,n:risk+riskGain(o,o.steps)-aRelief(c.k)}})
    .filter(x=>x.n<100).sort((a,b)=>a.n-b.n)[0];
  if(safe)return aAct({a:'play',ids:[safe.c.id],ex:false});
  if(me.dump&&loaded)return aAct({a:'dump'});
}
setInterval(()=>{try{autoStep()}catch(e){if(autoOn&&canAct()&&me&&me.hand.length)act({a:'play',ids:[me.hand[0].id],ex:false})}},900);
setInterval(()=>{const b=autoBtn();if(b){const d=user&&String(user.uid)=='1'?'':'none';if(b.style.display!==d)b.style.display=d}},1000);
