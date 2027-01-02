// 实验任务 · 未知试剂 · 尾气处理
const QUESTS=[
['制出红褐色沉淀',s=>s.eq.includes('Fe(OH)₃')],['制出蓝色沉淀',s=>s.eq.includes('Cu(OH)₂↓')],['制出一种白色沉淀',s=>/(BaSO₄|CaCO₃|AgCl|BaCO₃|Mg\(OH\)₂|Al\(OH\)₃)↓/.test(s.eq)],
['制出黄色沉淀',s=>/(AgI|AgBr|PbI₂|Ag₃PO₄)↓/.test(s.eq)],['放出一种气体',s=>s.eq.includes('↑')],['完成一次氧化还原',s=>electrons(s.eq)>0],['转移 4 个以上电子',s=>electrons(s.eq)>=4]];
const QBONUS=12,TOXIC=/Cl₂|SO₂|NO₂|H₂S|NH₃|CO(?!₂)/;
const CLUE={Cu:'蓝色溶液',Fe:'棕黄色溶液',Fe2:'浅绿色溶液',K:'隔蓝色钴玻璃看，焰色呈紫色',Ba:'焰色黄绿色',Ca:'焰色砖红色',Li:'焰色紫红色',Sr:'焰色洋红色',MnO4:'紫红色溶液',Cr2O7:'橙色溶液',CrO4:'黄色溶液',Br2:'深红棕色液体，易挥发',Cl2g:'黄绿色气体，刺激性气味',NH3g:'使湿润的红色石蕊试纸变蓝',NO2g:'红棕色气体',SO2g:'能使品红溶液褪色的气体',Cum:'紫红色固体',CuO:'黑色固体',Fe2O3:'红棕色固体',Na2O2:'淡黄色固体，遇水冒气泡',Ag:'遇盐酸生白沉，不溶于硝酸',CO3:'加酸放出使石灰水变浑浊的气体',I:'滴加氯水后能使淀粉变蓝',Cl:'遇银盐生白沉，不溶于硝酸',SO4:'先加盐酸无现象，再加钡盐变白'};
let quest=null;
const newQuest=()=>{const r=QUESTS.filter(q=>q!==quest);quest=r[Math.random()*r.length|0]};
function questCheck(w,steps){if(!steps.some(quest[1]))return;const o=w==me?foe:me,done=quest[0];newQuest();
hurt(o,w==me?'foe':'me',QBONUS);record(w==me?'你':cfg.name,'完成实验任务',[],done+'，额外伤害 '+QBONUS);
setTimeout(()=>banner('任务完成！',done+'<br>额外伤害 '+QBONUS,'#8ff5a0',1800),900)}
// 每回合小概率把一张手牌变成没贴标签的试剂
function mystery(){if(me.hand.some(c=>c.mys)||Math.random()>.35)return;const list=me.hand.filter(c=>CLUE[c.k]);if(list.length)list[Math.random()*list.length|0].mys=1}
function maskCards(){for(const c of me.hand){const el=document.querySelector(`[data-id="${c.id}"]`);if(!el)continue;let m=el.querySelector('.mask');
if(!c.mys){if(m)m.remove();continue}if(!m){m=document.createElement('span');m.className='mask';m.innerHTML=`<b>？</b><small>${CLUE[c.k]}</small>`;el.append(m)}}
if(sel.some(c=>c.mys)){$('pot').textContent='未知试剂';$('msg').textContent='未知试剂：'+sel.filter(c=>c.mys).map(c=>CLUE[c.k]).join('；')}}
// 尾气：有毒气体还在仪器里，回合结束的一方受伤
const toxics=()=>flask.gas.filter(g=>TOXIC.test(g));
function fume(w){const t=toxics();if(!t.length)return;hurt(w,w==me?'me':'foe',3*t.length);record(w==me?'你':cfg.name,'吸入尾气',[],t.join('、')+'，受到 '+3*t.length+' 点伤害')}
function absorb(){if(busy||!acts||!toxics().length)return;acts--;const t=toxics();flask.gas=flask.gas.filter(g=>!TOXIC.test(g));gasMark=gasMark.filter(g=>!TOXIC.test(g));
sfx('water');record('你','尾气吸收',[],'吸收了 '+t.join('、'));showFlask();render();$('msg').textContent='尾气已吸收';if(!acts)foeTurn()}

// 未知试剂：在手牌原位抬起、翻面亮出真容，然后照常打出（不弹全屏遮罩）
async function revealMys(cards,froms){
const ghosts=await Promise.all(cards.map(async(c,i)=>{if(!c.mys)return null;
 const el=document.querySelector(`#hand [data-id="${c.id}"]`);if(!el)return null;
 const r=el.getBoundingClientRect(),cx=r.x+r.width/2,cy=r.y+r.height/2,w0=el.offsetWidth,big=Math.min(1.6*w0,130),
 tx=Math.max(big/2+8,Math.min(innerWidth-big/2-8,cx)),ty=cy-big*.95;
 const g=document.createElement('div');g.className='reveal-card flipcard';g.style.setProperty('--h',C[c.k][2]);
 g.innerHTML=`<div class="rc-face"><b>${C[c.k][0]}</b><span class="art"><span class="mol">${atoms(c.k).map(a=>`<i style="--a:${AC[a]}"></i>`).join('')||`<em>${C[c.k][0]}</em>`}</span></span><small>${C[c.k][1]}</small><span class="rc-kind">${C[c.k][3]}</span></div>
 <div class="reveal-cover"><span class="rc-q">?</span><small>${CLUE[c.k]||''}</small></div>`;
 document.body.append(g);el.style.visibility='hidden';
 const at=(x,y,w,ry=0)=>`translate(${x-69}px,${y-98}px) perspective(700px) scale(${w/138}) rotateY(${ry}deg)`;
 const go=(a,b,ms,ease='ease-out')=>g.animate([{transform:a},{transform:b}],{duration:ms,easing:ease,fill:'forwards'}).finished;
 await go(at(cx,cy,w0),at(tx,ty,big),240);
 await go(at(tx,ty,big),at(tx,ty,big,90),170,'ease-in');
 g.querySelector('.reveal-cover').remove();sfx('crystal');
 await go(at(tx,ty,big,-90),at(tx,ty,big),220);
 burst('crystal',tx,ty,.4);await wait(650);
 froms[i]=[tx,ty];return g}));
return ghosts}
// 翻开的牌自己飞进瓶子：从原位置蓄力、抛物线旋转、缩小入瓶
function throwGhost(g){sfx('throw');const from=getComputedStyle(g).transform,m=new DOMMatrix(from),r=g.getBoundingClientRect(),[px,py]=pot3(),
dx=px-(r.x+r.width/2),dy=py-(r.y+r.height/2),k=[],N=24,s0=r.width/138;
for(let i=0;i<=N;i++){const t=i/N,e=t*t*(3-2*t),lift=-Math.sin(Math.PI*t)*90,s=s0*(1-.82*e);
k.push({transform:`translate(${m.e+dx*e}px,${m.f+dy*e+lift}px) scale(${s}) rotate(${e*300}deg)`,opacity:t>.86?(1-t)/.14:1,offset:t})}
return g.animate(k,{duration:620,fill:'forwards'}).finished.then(()=>{burst('crystal',px,py,.5);g.remove()})}
// 未知牌：现象全文写在牌面露出来的那一截里，字号缩到放得下为止
function fitMasks(){const cards=[...document.querySelectorAll('#hand .card')];cards.forEach((el,i)=>{const m=el.querySelector('.mask');if(!m)return;
const hid=i<cards.length-1?Math.max(0,el.offsetWidth-(+el.dataset.gap||el.offsetWidth)):0;m.style.setProperty('--hid',hid+'px');
const c=me.hand.find(c=>c.id==el.dataset.id),s=m.querySelector('small'),e=m.querySelector('em');if(e)e.style.display='none';if(!c||!s)return;s.textContent=CLUE[c.k];
let f=Math.min(11,el.offsetWidth*.15);do{s.style.setProperty('font-size',f+'px','important');f-=.25}while(f>=6&&(m.scrollHeight>m.clientHeight+1||s.scrollWidth>s.clientWidth+1))})}
{const mc=maskCards;maskCards=function(){mc();fitMasks()}}
if(typeof addEventListener=='function')addEventListener('resize',()=>setTimeout(fitMasks,200));
