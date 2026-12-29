// 实验仪器：开局随机，中途偶尔被“神秘力量”调包，也能手动换
// p 玻璃轮廓[半径,高度]  k 不稳定倍率  d 伤害加成
const GEARS=[
{n:'锥形瓶',t:'标准仪器，没有任何加成或惩罚',k:1,p:[[0,-1.62],[1.48,-1.62],[1.62,-1.42],[.48,.65],[.48,1.45],[.64,1.56]]},
{n:'烧杯',t:'敞口：不稳定度涨得慢三成；每回合结束时气体全部跑掉（“密闭”场地除外）',k:.7,open:1,p:[[0,-1.62],[1.3,-1.62],[1.38,-1.5],[1.38,.95],[1.52,1.08]]},
{n:'试管',t:'细长：每个伤害反应 +3；不稳定度涨得快四成，更容易炸',k:1.4,d:()=>3,p:[[0,-1.62],[.38,-1.55],[.62,-1.34],[.68,-1.05],[.68,1.45],[.8,1.56]]},
{n:'圆底烧瓶',t:'瓶温高于室温时，每个伤害反应 +4',k:1,d:f=>f.t>0?4:0,p:[[0,-1.62],[.6,-1.55],[1.1,-1.3],[1.38,-.75],[1.3,-.2],[.9,.25],[.4,.55],[.4,1.45],[.56,1.56]]},
{n:'坩埚',t:'耐高温：瓶温再高也不会增加不稳定度',k:1,cool:1,clay:1,p:[[0,-1.62],[.82,-1.62],[.96,-1.46],[1.5,-.05],[1.66,.06]]},
{n:'电解槽',t:'石墨电极接电源：可以主动“通电”电解瓶内溶液（每回合一次，耗 1 行动）',k:1,rig:'el',act:['EL','⚡ 通电'],p:[[0,-1.62],[1.2,-1.62],[1.28,-1.5],[1.28,.45],[1.36,.55]]},
{n:'盐桥原电池',t:'两个半电池用盐桥连通：有金属参与的反应伤害 +5，不稳定度涨得慢两成',k:.8,rig:'salt',d:(f,st)=>/(^|\+)\d*(Zn|Fe|Cu|Al|Mg)(\+|→)/.test(st.eq)?5:0,p:[[0,-1.62],[.95,-1.62],[1.02,-1.52],[1.02,.3],[1.1,.4]]},
{n:'蒸馏装置',t:'带冷凝管和接收瓶：可以主动“蒸馏”，蒸出溶剂、析出晶体（每回合一次，耗 1 行动）',k:1,rig:'still',act:['EV','♨ 蒸馏'],p:[[0,-1.62],[.6,-1.55],[1.1,-1.3],[1.38,-.75],[1.3,-.2],[.9,.25],[.4,.55],[.4,1.45],[.56,1.56]]}];
async function gearAct(){if(busy||marks||!acts||!me.act||!gear.act)return;busy=true;me.act=0;excess=false;sel=[];
await play(me,[card(gear.act[0])]);if(over())return;busy=false;showFlask();render();if(!acts)foeTurn()}
const WHY=['桌子底下伸出一只手，把仪器调了包','烛火晃了一下，仪器就不是原来那个了','兜帽人打了个响指','墙上的眼睛眨了一下','标本罐里传来咕噜一声，你的仪器变了样','你发誓刚才没碰过它','一只不存在的猫把它推下了桌，又赔了一个','实验记录上的字迹自己改了'];
let gear=GEARS[0],gearMoved=false;
function setGear(g){gear=g;if(S)S.gear(g)}
function gearStart(){gearMoved=false;me.gear=me.act=1;setGear(GEARS[cfg.mode=='story'?[0,1,4,3,6,5,7,2][cfg.i%8]:Math.random()*GEARS.length|0])}
// 第 4 回合起小概率调包，整局最多一次，也可能一次都没有
function gearRound(){me.gear=me.act=1;if(cfg.mode=='story'||gearMoved||round<4||Math.random()>.1)return;gearMoved=true;
const rest=GEARS.filter(g=>g!==gear);setGear(rest[Math.random()*rest.length|0]);
const why=WHY[Math.random()*WHY.length|0];sfx('flash');flash('flash');
banner('换成了'+gear.n,why+'<br>'+gear.t,'#c9a0ff',2800);$('msg').textContent=why+'：'+gear.n;record('神秘事件','仪器换成'+gear.n,[],why);showFlask()}
function gearMenu(){if(busy)return;if(cfg.mode=='story'){$('msg').textContent='本章固定使用'+gear.n+'：'+gear.t;return}sfx('pick');
const o=document.createElement('div');o.className='ov home';o.style.cssText='display:flex;z-index:30';
o.innerHTML=`<div class="home-box" style="max-height:92vh;overflow:auto"><h1 class="small">换仪器</h1><p class="sub">瓶里的东西和不稳定度会一起搬过去 · 每回合一次</p>${GEARS.map((g,i)=>`<button class="btn big" data-i="${i}" ${g===gear||!me.gear?'disabled':''}>${g.n}${g===gear?'（使用中）':''}<small style="display:block;font-size:12px;opacity:.75;white-space:normal">${g.t}</small></button>`).join('')}<button class="btn go big" data-i="x">返回</button></div>`;
o.onclick=e=>{const b=e.target.closest('button');if(!b)return;o.remove();if(b.dataset.i=='x')return;
me.gear=0;setGear(GEARS[+b.dataset.i]);sfx('water');record('你','换用'+gear.n,[],gear.t);showFlask();render();$('msg').textContent='换成了'+gear.n+'：'+gear.t};
document.body.append(o)}
