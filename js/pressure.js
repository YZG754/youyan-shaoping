// 温度与压强
Object.assign(C,{RT:['25℃','室温',120,'条件'],PU:['P↑','加压',5,'条件'],PD:['P↓','减压',195,'条件']});
CONDS.push('RT','PU','PD');
const PNAME={'-1':'减压',0:'常压',1:'加压',2:'高压'};
(()=>{const A=(n,c,g,eq,see,e,fx='gas',minT)=>{R(n,c,g,eq,e,fx,see);const r=RX.at(-1);r.heat=0;r.minT=minT};
A('^N₂ ^H₂','PU','^NH₃ ^NH₃','N₂+3H₂ ⇌ 2NH₃','高温、高压、催化剂：合成氨',{d:14},'boom',1);
A('^SO₂ ^O₂','PU','^SO₃ ^SO₃','2SO₂+O₂ ⇌ 2SO₃','加热加压，平衡右移',{d:11},'fire',1);
C.H2CO3=['H₂CO₃','碳酸',175,'产物'];
A('^CO₂','PU','H2CO3','CO₂+H₂O ⇌ H₂CO₃','加压让二氧化碳溶进水里：汽水',{h:7},'bubble');
A('^NH₃','PU','NH3w','NH₃+H₂O ⇌ NH₃·H₂O','加压，氨气溶回水中',{s:7},'water');
A('NH3w','PD','^NH₃','NH₃·H₂O ⇌ NH₃+H₂O','减压，氨气跑出来',{p:4});
A('H2CO3','PD','^CO₂','H₂CO₃ ⇌ CO₂+H₂O','开盖的汽水：气泡涌出',{d:8},'bubble');
A('^SO₃','PD','^SO₂ ^O₂','2SO₃ ⇌ 2SO₂+O₂','减压，平衡向气体变多的方向移动',{d:8})})();
function pressCard(k,f,excess,steps){
if(k=='RT'){if(f.t){const cold=f.t<0;f.t=0;steps.push({eq:'T → 25℃',e:{s:6},fx:cold?'water':'ice',see:cold?'回温到室温':'冷却到室温'})}react(f,'',excess,steps);return}
const up=k=='PU',was=f.p||0;f.p=Math.max(-1,Math.min(2,was+(up?1:-1)));
const from=up?'NO₂':'N₂O₄',to=up?'N₂O₄':'NO₂';
if(f.p!=was&&f.gas.includes(from)){f.gas=f.gas.map(x=>x==from?to:x);steps.push(up?{eq:'2NO₂ ⇌ N₂O₄',e:{s:8},fx:'gas',see:'加压向气体变少的方向移动，颜色先深后浅'}:{eq:'N₂O₄ ⇌ 2NO₂',e:{d:7},fx:'gas',see:'减压向气体变多的方向移动'})}
react(f,k,excess,steps)}
POOL.push('PU','PD','RT');
