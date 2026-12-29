// 剧情模式 / 自由对战 / 对局总结
const SP=s=>s.split(' ');
const BASE='H H H OH OH OH Cl Cl NaOH HCl';
const CHAPTERS=[
{t:'第一章 · 盐与火',foe:'守盐人',type:0,hp:45,level:0,
 pool:SP(BASE+' Na Na Na2O2 CO2 CO2 Cl2g Cl2g H2g H2g IG IG LT AgNO3 Ag KI I Br NaCl EV'),
 intro:['地窖的门在身后合上。烛火里坐着一个戴鸟嘴面具的人。','“想出去？先学会钠和氯的脾气。”','他胸口缝着一枚三角烛眼——「无面结社」的记号。'],
 outro:'鸟嘴面具裂开一道缝。守盐人递给你一把生锈的钥匙。',
 tip:'气体会留在瓶里。先放 H₂ 和 Cl₂，再用“点燃”或“光照”。',
 quiz:['向石灰水中持续通入过量 CO₂，现象是？',['先浑浊后澄清','一直浑浊','无现象'],0,'过量 CO₂ 使 CaCO₃ 变成可溶的 Ca(HCO₃)₂。']},
{t:'第二章 · 铁与铜',foe:'锈甲卫士',type:1,hp:55,level:1,
 pool:SP(BASE+' Fem Fem Fem Cum Cum FeCl3 FeCl3 CuSO4 CuSO4 Ag AgNO3 H H SCN SCN Cl2g H2O2 CuO H2g HT CAT'),
 intro:['走廊尽头立着一副空盔甲，关节里渗出铁锈。','盔甲开口了：“铁有两副面孔。你分得清吗？”','又是那枚三角烛眼。无面结社的下一位成员。'],
 outro:'盔甲散落一地，锈水汇成一条通向下层的路。',
 tip:'Fe³⁺ 遇到铁或铜会变成 Fe²⁺；Cl₂ 能把它变回去。',
 quiz:['除去 FeCl₂ 溶液中的 FeCl₃，应加入？',['足量铁粉','通入氯气','加铜粉'],0,'Fe+2Fe³⁺ → 3Fe²⁺，不引入新杂质。铜粉会引入 Cu²⁺。']},
{t:'第三章 · 硫烟与红气',foe:'瘟疫炼金师',type:2,hp:60,level:1,
 pool:SP(BASE+' Sm Sm O2g O2g SO2g SO2g IG IG CAT CAT HT HT cH2SO4 cHNO3 dHNO3 Cum Cum Fem Cm N2g H2g H2g NH3g NH3w ICE BaCl2 BaCl2 H H OH OH NaOH NaOH Cu Cu Ag Ag SO3 SO3 S Ba H2SO4 H2SO4'),
 intro:['空气里有臭鸡蛋味。一盏绿灯照着成排的曲颈瓶。','“浓的和稀的，可不是一回事。”炼金师笑了。','又是那枚三角烛眼。无面结社的下一位成员。'],
 outro:'绿灯熄灭。你在他的手记里看到一行字：“冷的浓酸，封得住铁。”',
 tip:'冷的浓硝酸、浓硫酸会让铁和铝钝化；加热后才继续反应。',
 quiz:['常温下用铁罐运输浓硫酸，原因是？',['铁发生钝化','铁不活泼','浓硫酸没有氧化性'],0,'表面生成致密氧化膜，阻止进一步反应。']},
{t:'第四章 · 两性之门',foe:'铝面祭司',type:3,hp:70,level:1,
 pool:SP(BASE+' NaOH OH Al AlCl3x Alm Alm Al2O3 Fe2O3 Fe2O3 CuO HI HI SiO2 Na2SiO3 CO2 CO2 Mgm Cm NH3w H2SO4 IG').filter(k=>k!='AlCl3x'),
 intro:['祭坛上跪着一个铝铸面具的祭司，身后是两扇门：酸与碱。','“我两扇门都走得通。你呢？”','又是那枚三角烛眼。无面结社的下一位成员。'],
 outro:'面具落地，发出清脆的响声。两扇门同时打开了。',
 tip:'打开“过量”试试：少量与过量的碱会得到不同产物。',
 quiz:['向 AlCl₃ 溶液中加入过量氨水，得到？',['Al(OH)₃ 沉淀','AlO₂⁻ 溶液','无现象'],0,'氨水是弱碱，不能溶解 Al(OH)₃。']},
{t:'第五章 · 冷与热',foe:'双面沙漏',type:4,hp:75,level:2,
 pool:SP(BASE+' HT HT ICE ICE HI CAT N2g H2g H2g NO2g NO2g O2g NH3g K2 Cr Cr SO2g H2O2 CaCO3s CaO2 Mgm CO2 Ca Ca CO3 CO3 Ag Ag Cu SO4 Ba FeCl3 SCN HCO3 H H OH NaOH').filter(k=>k!='K2'&&k!='CaO2').map(k=>k=='Cr'?'Cr2O7':k),
 intro:['一只巨大的沙漏倒转着，里面的气体时红时淡。','“反应有来有回。温度替谁说话？”','又是那枚三角烛眼。无面结社的下一位成员。'],
 outro:'沙漏停在正中间。“这就是平衡。”它说完就碎了。',
 tip:'NO₂ 在瓶里时，加热颜色变深，冰浴变浅。瓶温达到 2 级，伤害 ×1.25。',
 quiz:['2NO₂ ⇌ N₂O₄（放热）。降温后气体颜色？',['变浅','变深','不变'],0,'降温使平衡向放热方向移动，NO₂ 减少。']},
{t:'终章 · 幽焰之主',foe:'幽焰之主',type:5,hp:90,level:2,
 pool:null,
 intro:['最深处的房间没有蜡烛，火是从他的王冠里烧出来的。','“通电、转化、滴定……把你学的全拿出来。”','又是那枚三角烛眼。无面结社的下一位成员。'],
 outro:'幽焰熄灭了。地窖的尽头，是清晨的光。',
 tip:'“通电”能电解瓶中离子；沉淀还能转化成更难溶的沉淀。',
 quiz:['电解饱和食盐水，阴极产物是？',['H₂ 和 NaOH','Cl₂','Na'],0,'阴极 H⁺ 放电生成 H₂，附近生成 NaOH。']}];
const FREE_POOL=[...POOL,...POOL,...SP('Fem Cum Alm Mgm Cm Sm H2g O2g Cl2g SO2g NH3g N2g CuO Fe2O3 Al2O3 SiO2 Na2O2 H2O2 NH3w dHNO3 cHNO3 cH2SO4 Cr2O7 Br HT HT IG IG HI CAT LT EL EL ICE')];
CHAPTERS[5].pool=FREE_POOL;
CHAPTERS[4].pool.push('PU','PU','PU','PD','PD','RT');
const LEVELS=['简单','普通','困难'];
FREE_POOL.push('cHCl','cHCl','MnO2','MnO2','cHNO3','dHNO3','cH2SO4','Na','Fem','Fem','Cm','Cm','Alm','Mgm','Zn','O2g','H2g','HT','ICE');
let cfg={mode:'free',pool:FREE_POOL,hp:60,level:1,type:0,name:'对手'};
let unlocked=1;try{unlocked=+localStorage.getItem('hx-story')||1}catch(e){}
function panelOv(html){const o=$('menu');o.innerHTML=`<div class="home-box menu-box">${html}</div>`;o.style.display='flex';o.scrollTop=0;return o}
const closeMenu=()=>$('menu').style.display='none';
function storyMenu(){panelOv(`<h1 class="small">剧情模式</h1>${CHAPTERS.map((c,i)=>`<button class="btn big chap" data-c="${i}" ${i<unlocked?'':'disabled'}>${i<unlocked?c.t:'??? · 未解锁'}<small>${i<unlocked?c.foe+' · 生命 '+c.hp:'击败上一章对手'}</small></button>`).join('')}<button class="btn" data-x>返回</button>`);
$('menu').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.c)intro(+b.dataset.c);else if('x'in b.dataset)closeMenu()}}
function intro(i){const c=CHAPTERS[i];let n=0;const draw=()=>{panelOv(`<h1 class="small">${c.t}</h1>${c.intro.slice(0,n+1).map(t=>`<p class="story">${t}</p>`).join('')}${n==c.intro.length-1?`<p class="hintline">✦ ${c.tip}</p>`:''}<button class="btn go big">${n<c.intro.length-1?'继续':'入座开局'}</button>`)};draw();
$('menu').onclick=e=>{if(!e.target.closest('button'))return;if(n<c.intro.length-1){n++;draw();return}closeMenu();begin({mode:'story',i,pool:c.pool,hp:c.hp,level:c.level,type:c.type,name:c.foe})}}
function freeMenu(){let lv=1,set=-1;const draw=()=>panelOv(`<h1 class="small">自由对战</h1><p class="sub">对手强度</p><div class="seg">${LEVELS.map((l,i)=>`<button class="tab${i==lv?' on':''}" data-l="${i}">${l}</button>`).join('')}</div><p class="sub">牌组</p><div class="seg"><button class="tab${set<0?' on':''}" data-s="-1">全部</button>${CHAPTERS.slice(0,5).map((c,i)=>`<button class="tab${set==i?' on':''}" data-s="${i}">${c.t.split('· ')[1]}</button>`).join('')}</div><button class="btn go big" data-go>开始对局</button><button class="btn" data-x>返回</button>`);draw();
$('menu').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.l){lv=+d.l;draw()}else if(d.s){set=+d.s;draw()}else if('x'in d)closeMenu();else if('go'in d){closeMenu();const t=Math.random()*6|0;begin({mode:'free',pool:set<0?FREE_POOL:CHAPTERS[set].pool,hp:[45,60,75][lv],level:lv,type:t,name:(CHAPTERS.find(c=>c.type==t)||{}).foe||'幽焰之主'})}}}
function begin(c){cfg=c;$('home').style.display='none';$('ov').style.display='none';startAudio();setBossMusic(!!c.nm);start()}
// —— 对局总结 ——
const bottleText=f=>[f.ions.length&&'溶液 '+f.ions.map(k=>k==fogK?'？？':SPEC[k]||C[k][0]).join(' '),f.ppt.length&&'固体 '+f.ppt.join(' '),f.gas.length&&'气体 '+f.gas.join(' ')].filter(Boolean).join('；')||'清水';
function turnsHTML(){const t={};log.forEach(x=>(t[x.turn]=t[x.turn]||[]).push(x));
return Object.entries(t).map(([n,list])=>`<div class="turn"><h4>第 ${n} 回合</h4>${list.map(x=>`<div class="act ${x.who=='你'?'mine':'foe'}"><p><b>${x.who}</b> ${x.act}</p>${x.steps.map(s=>`<div class="step"><span class="eq">${s.eq}</span>${s.see?`<span class="see">现象：${s.see}</span>`:''}<span class="eff">${s.eff}</span></div>`).join('')}${x.note?`<span class="see">${x.note}</span>`:''}<span class="after">结束时：你 ${x.hp[0]} ／ 对手 ${x.hp[1]} ｜ 瓶内：${x.bottle}</span></div>`).join('')}</div>`).join('')||'<p class="sub">还没有任何操作</p>'}
function reportText(title){return[title,`回合 ${round}｜你 生命 ${Math.max(0,me.hp)} 伤害 ${me.dmg} 反应 ${me.rx} 治疗 ${me.heal} 护盾 ${me.shield} 合成 ${me.syn} 最高连锁 ${me.maxChain} 反应率 ${me.plays?Math.round(me.hit/me.plays*100):0}%`,`${cfg.name} 生命 ${Math.max(0,foe.hp)} 伤害 ${foe.dmg} 反应 ${foe.rx}`,me.bestEq?'关键一击：'+me.bestEq+'（伤害 '+me.bestDmg+'）':'',...log.map(x=>`第${x.turn}回合 ${x.who} ${x.act}\n${x.steps.map(s=>`  ${s.eq}  ${s.see?'｜'+s.see:''}  ${s.eff}`).join('\n')}${x.note?'\n  '+x.note:''}\n  → 你 ${x.hp[0]} / 对手 ${x.hp[1]}｜${x.bottle}`)].join('\n')}
function showLog(){panelOv(`<h1 class="small">战报</h1><div class="turns">${turnsHTML()}</div><button class="btn go big">回到对局</button>`);$('menu').onclick=e=>{if(e.target.closest('button'))closeMenu()}}
function showEnd(win){const story=cfg.mode=='story',c=story&&CHAPTERS[cfg.i];
if(story&&win&&cfg.i+2>unlocked){unlocked=Math.min(CHAPTERS.length,cfg.i+2);try{localStorage.setItem('hx-story',unlocked)}catch(e){}}
const mine=log.filter(x=>x.who=='你'),eqs=[...new Map(log.flatMap(x=>x.steps).map(s=>[s.eq,s])).values()],
fails=mine.filter(x=>!x.steps.length&&x.act.startsWith('投入')||mine.includes(x)&&!x.steps.length&&x.act.startsWith('过量')),
rate=me.plays?Math.round(me.hit/me.plays*100):0,
grade=!win?'—':me.hp>=40&&rate>=70?'S':me.hp>=25?'A':me.hp>=12?'B':'C',
kind=s=>{const e=s.eq,t=e+s.see;
if(/⚡|电解/.test(t))return'电解';
if(/H⁺\+OH⁻|中和|pH = 7/.test(t))return'中和';
if(/双水解/.test(t))return'双水解';
if(/\[Cu\(NH₃\)|\[Ag\(NH₃\)|络合|配合/.test(t))return'络合';
if(/钝化/.test(t))return'钝化';
if(/⇌|平衡/.test(t))return'化学平衡';
if(/SCN|显色|血红/.test(t))return'显色';
if(/^(Zn|Fe|Mg|Cu|Al|Na|C)\+|\+Cu²⁺|\+Ag⁺|置换/.test(e))return'置换';
if(/燃烧|点燃|—燃→/.test(t))return'燃烧';
if(/分解|—Δ→.*↑|—cat→/.test(t)&&e.includes('↑'))return'分解';
if(e.includes('↓'))return'沉淀（复分解）';
if(e.includes('↑'))return'产气';
if(/Δ|加热|高温|光照|催化|冰浴/.test(t))return'需条件';
return'其他'},
kinds={};eqs.forEach(s=>kinds[kind(s)]=(kinds[kind(s)]||0)+1),
cmp=(l,a,b)=>`<div class="cmp"><span>${l}</span><b>${a}</b><i>:</i><b>${b}</b></div>`;
const stat=(v,l)=>`<div class="end-stat"><b>${v}</b><span>${l}</span></div>`;
const title=win?(story?c.foe+' 倒下了':'反应完全，你赢了'):'实验失败，对手获胜';
$('ov').innerHTML=`<div class="end-box ${win?'win':'lose'}"><div class="end-flask">${win?'⚗':'☠'}</div><h1 class="small">${title}</h1>
${story&&win?`<p class="story">${c.outro}</p>`:''}
<div class="end-grade">${grade}<small>${win?'本局评级':'惜败'}</small></div>
<div class="end-stats">${stat(round,'回合数')}${stat(me.rx,'你引发的反应')}${stat(me.dmg,'你造成的伤害')}${stat(Math.max(0,me.hp),'剩余生命')}</div>
<div class="end-review"><div class="end-review-head">战局总览 · 你 : ${cfg.name}</div>
${cmp('造成伤害',me.dmg,foe.dmg)}${cmp('引发反应',me.rx,foe.rx)}${cmp('治疗总量',me.heal,foe.heal)}${cmp('护盾总量',me.shield,foe.shield)}
${cmp('合成次数',me.syn,foe.syn)}${cmp('最高连锁',me.maxChain,foe.maxChain)}
<div class="cmp"><span>你的出牌反应率</span><b>${rate}%</b><i>·</i><b>${me.hit}/${me.plays}</b></div>
${me.bestEq?`<p class="see">关键一击：${me.bestEq}（伤害 ${me.bestDmg}）</p>`:''}
${foe.bestEq?`<p class="see">${cfg.name} 最重一击：${foe.bestEq}（伤害 ${foe.bestDmg}）</p>`:''}
<p class="see">终局瓶内：${bottleText(flask)}｜pH ${ph(flask)[2].toFixed(1)}｜瓶温 ${flask.t>0?'加热 +'+flask.t:flask.t<0?'冰浴 '+flask.t:'常温'}</p></div>
${story&&win?`<div class="quiz"><p><b>战后一问</b>　${c.quiz[0]}</p><div class="seg" id="quiz"></div><p class="see" id="why"></p></div>`:''}
<div class="end-review"><div class="end-review-head">对局过程</div>${turnsHTML()}</div>
<div class="end-review"><div class="end-review-head">本局反应顺序 · 共 ${log.flatMap(x=>x.steps).length} 次（${eqs.length} 种）${Object.keys(kinds).length?'（'+Object.entries(kinds).map(([k,v])=>k+' '+v).join(' · ')+'）':''}</div>${log.flatMap(x=>x.steps.map(st=>({...st,who:x.who,turn:x.turn}))).map((s,i)=>`<div class="step"><span class="eq"><b class="ord">${i+1}</b> <span class="rkind">${kind(s)}</span> ${s.eq}</span><span class="see">第 ${s.turn} 回合 · ${s.who} ${s.see?' · '+s.see:''}</span></div>`).join('')||'<p class="sub">无</p>'}</div>
${fails.length?`<div class="end-review"><div class="end-review-head">没反应的出牌（下次想一想）</div>${fails.map(x=>`<div class="step"><span class="eq">第 ${x.turn} 回合：${x.act}</span><span class="see">${x.note}</span></div>`).join('')}</div>`:''}
<div class="end-btns">${story&&win&&cfg.i+1<CHAPTERS.length?'<button class="btn go big" id="end-next">下一章</button>':''}<button class="btn big" id="end-again">再来一局</button><button class="btn big" id="end-copy">复制战报</button><button class="btn big" id="end-atlas">✦ 反应图鉴</button><button class="btn big" id="end-home">⌂ 回首页</button></div></div>`;
$('ov').style.display='flex';$('ov').scrollTop=0;
if($('quiz')){const[,opts,a,why]=c.quiz;opts.map((o,i)=>[Math.random(),o,i]).sort((x,y)=>x[0]-y[0]).forEach(([,o,i])=>{const b=document.createElement('button');b.className='tab';b.textContent=o;b.onclick=()=>{$('why').textContent=(i==a?'✔ 答对了。':'✘ 再想想。')+why;[...$('quiz').children].forEach(x=>x.disabled=true);b.classList.add('on')};$('quiz').append(b)})}
if($('end-next'))$('end-next').onclick=()=>{$('ov').style.display='none';intro(cfg.i+1)};
$('end-again').onclick=()=>begin(cfg);
$('end-copy').onclick=()=>{const t=reportText(title),ok=()=>$('end-copy').textContent='已复制';const fb=()=>{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove();ok()};navigator.clipboard?navigator.clipboard.writeText(t).then(ok,fb):fb()};
$('end-atlas').onclick=()=>{renderAtlas();$('atlas').style.display='flex'};
$('end-home').onclick=()=>{$('ov').style.display='none';$('home').style.display='flex';busy=true}}
