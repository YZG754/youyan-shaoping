// 化学平衡：按勒夏特列原理示意平衡位置（不是按平衡常数计算）
// has 瓶里有任一物种就显示；dh +1 正向吸热 -1 放热；dn 正向气体分子数变化；L/R 能推动平衡的离子
const EQS=[
{eq:'BaSO₄(s) ⇌ Ba²⁺+SO₄²⁻',has:['BaSO₄'],dh:1,R:['Ba','SO4']},
{eq:'AgCl(s) ⇌ Ag⁺+Cl⁻',has:['AgCl'],dh:1,R:['Ag','Cl']},
{eq:'CaCO₃(s) ⇌ Ca²⁺+CO₃²⁻',has:['CaCO₃'],dh:-1,L:['H'],R:['Ca','CO3']},
{eq:'Mg(OH)₂(s) ⇌ Mg²⁺+2OH⁻',has:['Mg(OH)₂'],dh:1,L:['H','NH4'],R:['Mg','OH']},
{eq:'N₂O₄ ⇌ 2NO₂',has:['N₂O₄','NO₂'],dh:1,dn:1},
{eq:'N₂+3H₂ ⇌ 2NH₃',has:['NH₃'],dh:-1,dn:-2},
{eq:'2SO₂+O₂ ⇌ 2SO₃',has:['SO₃'],dh:-1,dn:-1},
{eq:'Fe³⁺+3SCN⁻ ⇌ Fe(SCN)₃',has:['FeSCN'],dh:-1,L:['Fe','SCN']},
{eq:'Cu²⁺+4Cl⁻ ⇌ [CuCl₄]²⁻',has:['CuCl4'],dh:1,L:['Cl','Cu']},
{eq:'Co²⁺+4Cl⁻ ⇌ [CoCl₄]²⁻',has:['CoCl4'],dh:1,L:['Cl','Co']},
{eq:'Cr₂O₇²⁻+H₂O ⇌ 2CrO₄²⁻+2H⁺',has:['Cr2O7','CrO4'],dh:1,L:['OH'],R:['H']},
{eq:'CO₂+H₂O ⇌ H₂CO₃',has:['H2CO3'],dh:-1,dn:-1},
{eq:'NH₃+H₂O ⇌ NH₃·H₂O',has:['NH3w'],dh:-1,dn:-1}];
const inBottle=k=>flask.ions.includes(k)||flask.gas.includes(k)||flask.ppt.includes(k);
const eqNow=()=>EQS.filter(e=>e.has.some(inBottle));
// L 里的离子：OH 消耗右边的 H⁺（右移），反应物增多也右移
function eqPos(e){let p=50;const why=[];const push=(d,w)=>{if(d){p+=d;why.push(w+(d>0?'，右移':'，左移'))}};
push(e.dh*15*flask.t,flask.t>0?'升温':'降温');push(-(e.dn||0)*10*Math.sign(flask.p||0),flask.p>0?'加压':'减压');
for(const k of e.L||[])if(inBottle(k))push(15,(SPEC[k]||(C[k]||[k])[0])+(k=='OH'&&(e.R||[]).includes('H')?' 消耗 H⁺':k=='H'||k=='NH4'?' 消耗生成物':' 增多'));
for(const k of e.R||[])if(inBottle(k))push(-15,(SPEC[k]||(C[k]||[k])[0])+' 增多');
return[Math.max(5,Math.min(95,p)),why]}
function openEq(){const o=document.createElement('div');o.className='help sheet';
o.innerHTML=`<div class="help-in"><h1 class="small">化学平衡</h1><p>可逆反应不会进行到底，正反应和逆反应同时进行。温度、压强、浓度改变时，平衡向削弱这个改变的方向移动。</p>${eqNow().map(e=>{const[p,why]=eqPos(e);return`<div class="hs" style="padding:10px 14px"><p class="formula">${e.eq}</p><div class="eqbar"><u style="width:${p}%"></u></div><p>偏向生成物约 ${p}%（示意）<br>${why.join('；')||'当前条件下保持平衡'}</p><p>正向${e.dh>0?'吸热':'放热'}${e.dn?'，气体分子数'+(e.dn>0?'增加':'减少'):''}</p></div>`}).join('')}<button class="btn go big">关闭</button></div>`;
o.querySelector('button').onclick=()=>o.remove();document.body.append(o)}
