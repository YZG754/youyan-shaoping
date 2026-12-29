// 场地规则 + 炸瓶
const RULES=[
{n:'酸雾',d:'每回合开始，瓶里滴入一个 H⁺'},
{n:'凝固',d:'沉淀不会消失：酸溶、过滤都无效。生成沉淀的一方获得 4 护盾'},
{n:'密闭',d:'气体不会逸出，瓶子更容易炸'},
{n:'碱雾',d:'每回合开始，瓶里滴入一个 OH⁻'},
{n:'熔炉',d:'瓶子始终温热以上，气体反应伤害 +3'},
{n:'迷雾',d:'每 3 回合，瓶里一种离子变成未知物，看现象猜'}];
const BOOM=12;
let rule=0,risk=0,fogK=null,LOCK=false;
const ruleIs=n=>RULES[rule].n==n;
const isPpt=p=>!/^(Au|Cs|Hg|Co|Ni|Na|Mg|Al|Fe|Cu|Zn|Ag|Pb|C|Si|S|钝化.*|[A-Z][a-z]?[₂₃]?O[₂₃₄]?)$/.test(p);
const riskGain=(f,steps)=>Math.round((8*f.gas.length+(gear.cool?0:10*Math.max(0,f.t-(ruleIs('熔炉')?1:0)))+10*Math.max(0,f.p||0)+5*steps.length)*gear.k*.75)||-8;
const riskAfter=(f,steps)=>Math.max(0,Math.min(100,risk+riskGain(f,steps)));
const holdHeat=()=>{if(ruleIs('熔炉')&&flask.t<1)flask.t=1};
function arenaStart(){rule=cfg.mode=='story'?cfg.i:Math.random()*RULES.length|0;risk=0;fogK=null;LOCK=ruleIs('凝固')}
// 每回合开始时生效
function arenaRound(){
if(ruleIs('酸雾')||ruleIs('碱雾')){const k=ruleIs('酸雾')?'H':'OH';
if(flask.ions.filter(x=>x==k).length<3){const o=resolve(k,flask);flask=clone(o);holdHeat();
record('场地',RULES[rule].n+'：滴入 '+C[k][0],o.steps.map(s=>({eq:s.eq,see:s.see,eff:''})),'');$('msg').textContent=RULES[rule].n+'：滴入 '+C[k][0]}}
if(ruleIs('迷雾')&&round%3==1){const hide=['H','OH','Cl','SO4','CO3','Ba','Ag','Cu','Ca','NH4','I','SCN'];
let c=hide.filter(k=>flask.ions.includes(k));
if(!c.length){c=hide.filter(k=>!resolve(k,flask).steps.length);if(c.length){const k=c[Math.random()*c.length|0];flask.ions.push(k);c=[k]}}
fogK=c[Math.random()*c.length|0]||null;if(fogK)$('msg').textContent='迷雾：瓶里有一种东西看不清了'}
showFlask()}
// 炸瓶：谁让它满，谁挨炸
let calm=0;
async function addRisk(w,el,steps){risk=Math.max(0,riskAfter(flask,steps)-calm);calm=0;showFlask();if(risk<100)return;
const who=w==me?'你':cfg.name;await wait(500);if(S)S.shatter();sfx('boom');
risk=0;fogK=null;flask=empty();holdHeat();gasMark=[];
banner('炸瓶！',who+' 受到 '+BOOM+' 点伤害，瓶子清空','#ff7a40',2000);sfx('boom');burst('boom',...pot3(),1.6);flash('boom');if(S)S.fx('boom');
document.body.classList.remove('shake');document.body.offsetWidth;document.body.classList.add('shake');
hurt(w,el,BOOM);record(who,'炸瓶',[],'不稳定度满了，受到 '+BOOM+' 点伤害');showFlask();render();await wait(1500);const rest=GEARS.filter(g=>g!==gear);setGear(rest[Math.random()*rest.length|0]);showFlask();await wait(800)}
