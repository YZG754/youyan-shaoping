// 噩梦模式：降临者。两次行动，会推演你的回应，宁可不出手也不炸自己
function startNightmare(){begin({mode:'free',pool:POOL,hp:90,level:2,type:0,nm:true,name:'降临者'})}
const relief=k=>({ICE:25,FL:15}[k]||0);
// 在某个瓶子状态下，你手里最狠的一手值多少
function threat(f,r){let best_=0;for(const c of me.hand){const o=resolve(c.k,f);if(r+riskGain(o,o.steps)-relief(c.k)>=100)continue;
best_=Math.max(best_,value(o.steps)+(o.steps.some(quest[1])?QBONUS:0))}return best_}
async function nmTurn(){let left=2;while(left>0&&!over()){let pick=null,top=-.7*threat(flask,risk);
for(const c of foe.hand)for(const ex of[false,true]){if(ex&&(left<2||['条件','操作'].includes(C[c.k][3])))continue;
const o=resolve(c.k,flask,ex),n=Math.max(0,risk+riskGain(o,o.steps)-relief(c.k));if(n>=100)continue;
const kill=value(o.steps)>=me.hp+me.s?1000:0,s=kill+value(o.steps)*(ex?.95:1)+(o.steps.some(quest[1])?QBONUS:0)-.7*threat(o,n)+(o.steps.length?0:(n-risk)*.1);
if(s>top){top=s;pick={c,ex}}}
if(!pick){record(cfg.name,'按兵不动',[],'');$('msg').textContent='降临者看着瓶子，没有出手';break}
left-=pick.ex?2:1;await play(foe,[pick.c],pick.ex);if(left>0)await wait(700)}
if(!over()&&toxics().length){flask.gas=flask.gas.filter(x=>!TOXIC.test(x));record(cfg.name,'尾气吸收',[],'');showFlask()}}
