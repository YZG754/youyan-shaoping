// 实验任务 · 未知试剂 · 尾气处理
const QUESTS=[
['制出红褐色沉淀',s=>s.eq.includes('Fe(OH)₃')],['制出蓝色沉淀',s=>s.eq.includes('Cu(OH)₂↓')],['制出一种白色沉淀',s=>/(BaSO₄|CaCO₃|AgCl|BaCO₃|Mg\(OH\)₂|Al\(OH\)₃)↓/.test(s.eq)],
['制出黄色沉淀',s=>/(AgI|AgBr|PbI₂|Ag₃PO₄)↓/.test(s.eq)],['放出一种气体',s=>s.eq.includes('↑')],['完成一次氧化还原',s=>electrons(s.eq)>0],['转移 4 个以上电子',s=>electrons(s.eq)>=4]];
const QBONUS=12,TOXIC=/Cl₂|SO₂|NO₂|H₂S|NH₃|CO(?!₂)/;
const CLUE={Cu:'蓝色溶液',Fe:'棕黄色溶液',Fe2:'浅绿色溶液',K:'隔蓝色钴玻璃看，焰色呈紫色',Ba:'焰色黄绿色',Ca:'焰色砖红色',Li:'焰色紫红色',Sr:'焰色洋红色',MnO4:'紫红色溶液',Cr2O7:'橙色溶液',CrO4:'黄色溶液',Br2:'深红棕色液体，易挥发',Cl2g:'黄绿色气体，刺激性气味',NH3g:'使湿润的红色石蕊试纸变蓝',NO2g:'红棕色气体',SO2g:'能使品红溶液褪色的气体',Cum:'紫红色固体',CuO:'黑色固体',Fe2O3:'红棕色固体',Na2O2:'淡黄色固体，遇水冒气泡',Ag:'遇盐酸生成不溶于硝酸的白色沉淀',CO3:'加酸放出使石灰水变浑浊的气体',I:'滴加氯水后能使淀粉变蓝',Cl:'加硝酸银得白色沉淀，不溶于稀硝酸',SO4:'加盐酸无现象，再加氯化钡有白色沉淀'};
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

function revealMys(cards){return new Promise(res=>{
 const ov=document.createElement('div');ov.className='reveal-ov';
 ov.innerHTML=cards.map(c=>`<div class="reveal-card" style="--h:${C[c.k][2]}">
   <div class="rc-face"><b>${C[c.k][0]}</b><span class="art"><span class="mol">${atoms(c.k).map(a=>`<i style="--a:${AC[a]}"></i>`).join('')||`<em>${C[c.k][0]}</em>`}</span></span><small>${C[c.k][1]}</small><span class="rc-kind">${C[c.k][3]}</span></div>
   <div class="reveal-cover"><span class="rc-q">?</span><small>${CLUE[c.k]||''}</small><span class="rc-edge"></span></div>
   <div class="rc-sweep"></div></div>`).join('');
 document.body.appendChild(ov);sfx('crystal');
 requestAnimationFrame(()=>requestAnimationFrame(()=>{ov.classList.add('go');
   setTimeout(()=>{sfx('bubble');ov.querySelectorAll('.reveal-card').forEach(el=>{const r=el.getBoundingClientRect();burst('crystal',r.x+r.width/2,r.y+r.height*.4,.5)})},620)}));
 setTimeout(()=>{ov.classList.add('out');setTimeout(()=>{ov.remove();res()},300)},2300)})}
