const FIX={F:-1,Li:1,Na:1,K:1,Rb:1,Cs:1,Mg:2,Ca:2,Ba:2,Sr:2,Zn:2,Al:3,Ag:1,H:1,O:-2};
function oxParse(s){const st=[{}],re=/([A-Z][a-z]?)(\d*)|([(\[])|([)\]])(\d*)/g;let x;while(x=re.exec(s)){const t=st[st.length-1];if(x[1])t[x[1]]=(t[x[1]]||0)+(+x[2]||1);else if(x[3])st.push({});else if(st.length>1){const g=st.pop(),u=st[st.length-1];for(const k in g)u[k]=(u[k]||0)+g[k]*(+x[5]||1)}}return st[0]}
function states(side){const out={},put=(k,o,n)=>{for(let i=0;i<Math.round(n);i++)(out[k]=out[k]||[]).push(o)};
for(let p of side.split(/(?<![⁺⁻])\+|(?<=[⁺⁻])\+/)){p=p.trim().replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).replace(/\((浓|稀|c|aq|s)\)|[↑↓]/g,'');
let n=+(p.match(/^\d+/)||[1])[0];p=p.replace(/^\d+/,'');let q=0;const ch=p.match(/([²³⁴]?)([⁺⁻])$/);if(ch){q=({'²':2,'³':3,'⁴':4}[ch[1]]||1)*(ch[2]=='⁺'?1:-1);p=p.slice(0,-ch[0].length)}
const m={};for(const part of p.split('·')){const k=+(part.match(/^\d+/)||[1])[0],a=oxParse(part.replace(/^\d+/,''));for(const e in a)m[e]=(m[e]||0)+a[e]*k}
const els=Object.keys(m);if(!els.length)continue;if(els.length==1){put(els[0],q/m[els[0]],m[els[0]]*n);continue}
const ox={};for(const e of els)if(e in FIX)ox[e]=FIX[e];
if(/^(H2O2|Na2O2|BaO2)$/.test(p))ox.O=-1;
if(m.O){if(/SO4/.test(p))ox.S=6;else if(/SO3/.test(p))ox.S=4;if(/NO3/.test(p))ox.N=5;if(/CO3/.test(p))ox.C=4;if(/PO4/.test(p))ox.P=5}
else for(const e of['Cl','Br','I','S'])if(m[e])ox[e]=e=='S'?-2:-1;
if(/NH4/.test(p))ox.N=-3;
const rest=els.filter(e=>!(e in ox));if(rest.length==1)ox[rest[0]]=(q-els.reduce((t,e)=>t+(e in ox?ox[e]*m[e]:0),0))/m[rest[0]];
for(const e of els)if(e in ox)put(e,ox[e],m[e]*n)}return out}
function electrons(eq){const[l,r]=(eq||'').split('—')[0].split(/→|⇌/);if(!r)return 0;const a=states(l),b=states(r);let t=0;
for(const k in a){if(!b[k])continue;const x=[...a[k]],y=[];for(const v of b[k]){const i=x.indexOf(v);if(i<0)y.push(v);else x.splice(i,1)}
x.sort((i,j)=>i-j);y.sort((i,j)=>i-j);x.forEach((v,i)=>{if(y[i]>v)t+=y[i]-v})}return Math.round(t)}
// 数值 = 类型分 × 现象倍率 × 元素倍率
function fixed(st){const e={...st.e},eq=(st.eq||'').split('—')[0],z=electrons(st.eq),out=eq.split(/→|⇌/)[1]||'';
const[bn,b]=st.fx=='boom'||st.fx=='thermite'?['爆炸',8]:st.fx=='fire'?['燃烧',8]:z?['氧化还原(电子'+z+')',4+Math.min(6,z)]:['非氧化还原',4];
const[pn,p]=out.includes('↑')?['气体',1.3]:out.includes('↓')?['沉淀',1.2]:/△|Δ|蒸/.test(st.eq+(st.see||''))?['蒸发受热',1.1]:['无',1];
const[yn,y]=/(Li|Na|K(?!r)|Rb|Cs)(?![a-z])/.test(eq)?['碱金属',1.15]:/(Ra|Th|Po|U)(?![a-z])/.test(eq)?['放射性',1.5]:/(Pb|Hg|Ag|Ba|Cu)/.test(eq)?['重金属',1.2]:['普通',1];
const v=Math.min(14,Math.round(b*p*y));for(const k of['d','s','h'])if(e[k])e[k]=v;
Object.defineProperty(e,'how',{value:e.d||e.s||e.h?`${bn}${b} × ${pn}${p} × ${yn}${y} = ${v}`:''});return e}
