// 化学引擎：瓶内 = 溶液(ions) + 固体(ppt) + 气体(gas) + 温度(t)
// 记号：离子直接写键名；*固体；^气体
Object.assign(C,{
Br:['Br⁻','溴离子',15,'阴'],Cr2O7:['Cr₂O₇²⁻','重铬酸根',25,'阴'],CrO4:['CrO₄²⁻','铬酸根',52,'阴'],SiO3:['SiO₃²⁻','硅酸根',195,'阴'],
Fem:['Fe','铁',18,'单质'],Cum:['Cu','铜',22,'单质'],Alm:['Al','铝',200,'单质'],Mgm:['Mg','镁',150,'单质'],Cm:['C','碳',0,'单质'],Sm:['S','硫',55,'单质'],
H2g:['H₂','氢气',200,'气体'],O2g:['O₂','氧气',190,'气体'],Cl2g:['Cl₂','氯气',80,'气体'],SO2g:['SO₂','二氧化硫',60,'气体'],NH3g:['NH₃','氨气',230,'气体'],N2g:['N₂','氮气',215,'气体'],NO2g:['NO₂','二氧化氮',20,'气体'],
CuO:['CuO','氧化铜',210,'化合物'],Fe2O3:['Fe₂O₃','氧化铁',8,'化合物'],Al2O3:['Al₂O₃','氧化铝',220,'化合物'],SiO2:['SiO₂','二氧化硅',180,'化合物'],Na2O2:['Na₂O₂','过氧化钠',50,'化合物'],CaCO3s:['CaCO₃','石灰石',35,'化合物'],H2O2:['H₂O₂','双氧水',325,'化合物'],
NH3w:['NH₃·H₂O','氨水',240,'化合物'],Na2SiO3:['Na₂SiO₃','硅酸钠',195,'化合物'],dHNO3:['稀HNO₃','稀硝酸',45,'化合物'],cHNO3:['浓HNO₃','浓硝酸',30,'化合物'],cH2SO4:['浓H₂SO₄','浓硫酸',40,'化合物'],
HT:['Δ','加热',20,'条件'],IG:['燃','点燃',10,'条件'],HI:['⇈','高温',0,'条件'],CAT:['cat','催化剂',280,'条件'],LT:['hν','光照',55,'条件'],EL:['⚡','通电',215,'条件'],ICE:['❄','冰浴',195,'条件']});
C.EV=['♨','蒸发',15,'操作'];RARE.push('HI','EL','cHNO3','cH2SO4','Na2O2');
// 单张牌投入瓶中的东西
const CARD={Fem:'*Fe',Cum:'*Cu',Alm:'*Al',Mgm:'*Mg',Cm:'*C',Sm:'*S',Na:'*Na',Zn:'*Zn',
H2g:'^H₂',O2g:'^O₂',Cl2g:'^Cl₂',CO2:'^CO₂',SO2g:'^SO₂',NH3g:'^NH₃',N2g:'^N₂',NO2g:'^NO₂',
CuO:'*CuO',Fe2O3:'*Fe₂O₃',Al2O3:'*Al₂O₃',SiO2:'*SiO₂',Na2O2:'*Na₂O₂',CaCO3s:'*CaCO₃',H2O2:'H2O2',
NH3w:'NH3w',Na2SiO3:'Na Na SiO3',dHNO3:'H NO3',cHNO3:'cHNO3',cH2SO4:'cH2SO4'};
Object.entries(COMP).forEach(([k,v])=>CARD[k]=v.join(' '));
const CONDS=['HT','IG','HI','CAT','LT','EL','ICE'];
// 规则：[反应物, 条件, 生成物, 方程式, 效果, 特效, 现象, 用量(1仅过量 0仅适量)]
const RX=[];
const R=(n,c,g,eq,e,fx,see,x)=>RX.push({n:n.split(' ').filter(Boolean),c,g:g.split(' ').filter(Boolean),eq,e,fx,see,x});
// —— 钠 ——
R('*Na','','Na OH ^H₂','2Na+2H₂O → 2Na⁺+2OH⁻+H₂↑',{d:6},'boom','钠浮在水面熔成小球，嘶嘶游动');
R('*Na₂O₂ ^CO₂','','Na CO3 ^O₂','2Na₂O₂+2CO₂ → 4Na⁺+2CO₃²⁻+O₂',{d:6,h:6},'flash','淡黄色固体变白，放出氧气');
R('*Na₂O₂','','Na OH ^O₂','2Na₂O₂+2H₂O → 4Na⁺+4OH⁻+O₂↑',{d:5,h:5},'bubble','剧烈放热，气泡涌出');
// —— 氯与卤素 ——
R('^Cl₂ OH','','Cl ClO','Cl₂+2OH⁻ → Cl⁻+ClO⁻+H₂O',{s:7},'water','黄绿色褪去');
R('^Cl₂ I','','Cl I2','Cl₂+2I⁻ → 2Cl⁻+I₂',{d:8,p:2},'fire','溶液变棕黄');
R('^Cl₂ Fe2','','Cl Fe','2Fe²⁺+Cl₂ → 2Fe³⁺+2Cl⁻',{d:8},'flash','浅绿变棕黄');
R('^Cl₂ Br','','Cl Br2','Cl₂+2Br⁻ → 2Cl⁻+Br₂',{d:7,b:1},'fire','溶液变橙色');
R('^Cl₂ *Fe','HT','Fe Cl','2Fe+3Cl₂ —Δ→ 2Fe³⁺+6Cl⁻',{d:13},'fire','棕褐色浓烟');
R('^Cl₂ *Cu','IG','Cu Cl','Cu+Cl₂ —Δ→ Cu²⁺+2Cl⁻',{d:11},'fire','棕黄色的烟');
R('^H₂ ^Cl₂','IG','H Cl','H₂+Cl₂ —Δ→ 2H⁺+2Cl⁻',{d:10},'boom','苍白色火焰');
R('^H₂ ^Cl₂','LT','H Cl','H₂+Cl₂ —hν→ 2H⁺+2Cl⁻',{d:14},'boom','强光照射，猛烈爆炸');
R('^Cl₂','LT','H Cl ^O₂','2Cl₂+2H₂O —hν→ 4H⁺+4Cl⁻+O₂↑',{d:5},'flash','氯水见光放出氧气');
R('*AgCl','LT','*Ag ^Cl₂','2AgCl —hν→ 2Ag+Cl₂↑',{d:6},'flash','白色沉淀见光变灰黑');
// —— 铁与铜 ——
R('*Fe Fe','','Fe2 Fe2 Fe2','Fe+2Fe³⁺ → 3Fe²⁺',{s:8},'water','棕黄色变浅绿');
R('*Cu Fe Fe','','Cu Fe2 Fe2','Cu+2Fe³⁺ → Cu²⁺+2Fe²⁺',{d:7},'water','铜溶解，溶液变蓝绿');
R('*Fe Cu','','Fe2 *Cu','Fe+Cu²⁺ → Fe²⁺+Cu',{d:6,s:5},'flash','铁表面析出红色的铜');
R('*Fe H H','','Fe2 ^H₂','Fe+2H⁺ → Fe²⁺+H₂↑',{d:7},'bubble','铁屑冒泡，溶液浅绿');
R('*Cu Ag Ag','','Cu *Ag *Ag','Cu+2Ag⁺ → Cu²⁺+2Ag',{d:11},'crystal','银白色晶体长成“银树”');
R('*Fe ^O₂','IG','*Fe₃O₄','3Fe+2O₂ —Δ→ Fe₃O₄',{d:11},'fire','火星四射');
R('*Cu ^O₂','HT','*CuO','2Cu+O₂ —Δ→ 2CuO',{s:6},'fire','红色变黑色');
R('*CuO ^H₂','HT','*Cu','CuO+H₂ —Δ→ Cu+H₂O',{d:7,s:4},'fire','黑色变红色');
R('*CuO H H','','Cu','CuO+2H⁺ → Cu²⁺+H₂O',{h:6},'water','黑色固体溶解，溶液变蓝');
R('*Fe₂O₃ H H H H H H','','Fe Fe','Fe₂O₃+6H⁺ → 2Fe³⁺+3H₂O',{d:8},'water','红棕色固体溶解');
// —— 硫 ——
R('^SO₂ OH OH','','SO3','SO₂+2OH⁻ → SO₃²⁻+H₂O',{s:10},'water','气体被完全吸收',0);
R('^SO₂ OH','','HSO3','SO₂+OH⁻ → HSO₃⁻',{s:6,h:4},'water','SO₂ 过量，生成酸式盐');
R('*S ^O₂','IG','^SO₂','S+O₂ —Δ→ SO₂',{d:6,p:2},'fire','蓝紫色火焰');
R('^SO₂ ^O₂','CAT','H H SO4','2SO₂+O₂+2H₂O —cat→ 4H⁺+2SO₄²⁻',{d:10},'gas','接触法制硫酸');
R('^SO₂ ^H₂S','','*S','SO₂+2H₂S → 3S↓+2H₂O',{d:9},'crystal','瓶壁出现淡黄色固体');
R('^SO₂ ^Cl₂','','H H H H SO4 Cl Cl','SO₂+Cl₂+2H₂O → 4H⁺+SO₄²⁻+2Cl⁻',{h:6,s:4},'water','漂白性一起消失了');
R('*Cu cH2SO4','HT','Cu SO4 ^SO₂','Cu+2H₂SO₄ —Δ→ Cu²⁺+SO₄²⁻+SO₂↑+2H₂O',{d:12,p:2},'gas','刺激性气体冒出');
R('*C cH2SO4','HT','^CO₂ ^SO₂','C+2H₂SO₄ —Δ→ CO₂↑+2SO₂↑+2H₂O',{d:12,p:2},'gas','黑色固体消失，两种气体');
R('*Fe cH2SO4','HT','Fe SO4 ^SO₂','2Fe+6H₂SO₄ —Δ→ 2Fe³⁺+3SO₄²⁻+3SO₂↑+6H₂O',{d:12,p:2},'gas','加热后钝化膜被破坏');
R('*Fe cH2SO4','','*钝化Fe cH2SO4','',{s:12},'crystal','冷的浓硫酸使铁钝化，表面生成致密氧化膜');
R('*Al cH2SO4','','*钝化Al cH2SO4','',{s:12},'crystal','冷的浓硫酸使铝钝化');
// —— 氮 ——
R('*Cu cHNO3','','Cu NO3 NO3 ^NO₂ ^NO₂','Cu+4HNO₃ → Cu²⁺+2NO₃⁻+2NO₂↑+2H₂O',{d:12},'gas','红棕色气体冲出');
R('*Cu H H NO3','','Cu ^NO','3Cu+8H⁺+2NO₃⁻ → 3Cu²⁺+2NO↑+4H₂O',{d:9},'bubble','无色气泡，遇空气变红棕');
R('*Fe H H NO3','','Fe ^NO','Fe+4H⁺+NO₃⁻ → Fe³⁺+NO↑+2H₂O',{d:9},'bubble','稀硝酸足量，铁变成 +3 价',0);
R('*Fe H H NO3','','Fe2 ^NO','3Fe+8H⁺+2NO₃⁻ → 3Fe²⁺+2NO↑+4H₂O',{d:8,s:4},'bubble','铁过量，只能到 +2 价',1);
R('*Fe cHNO3','HT','Fe NO3 NO3 NO3 ^NO₂ ^NO₂ ^NO₂','Fe+6HNO₃ —Δ→ Fe³⁺+3NO₃⁻+3NO₂↑+3H₂O',{d:13},'gas','加热后钝化膜被破坏');
R('*Fe cHNO3','','*钝化Fe cHNO3','',{s:12},'crystal','冷的浓硝酸使铁钝化');
R('*Al cHNO3','','*钝化Al cHNO3','',{s:12},'crystal','冷的浓硝酸使铝钝化');
R('*C cHNO3','HT','^CO₂ ^NO₂','C+4HNO₃ —Δ→ CO₂↑+4NO₂↑+2H₂O',{d:12,p:2},'gas','红棕色气体');
R('^N₂ ^H₂','CAT','^NH₃','N₂+3H₂ ⇌ 2NH₃',{s:8,d:4},'gas','高温高压催化，可逆反应只有部分转化');
R('^NH₃ ^O₂','CAT','^NO','4NH₃+5O₂ —cat→ 4NO+6H₂O',{d:8},'fire','铂丝保持红热');
R('^NO ^O₂','','^NO₂','2NO+O₂ → 2NO₂',{d:5,p:1},'gas','无色气体立刻变红棕');
R('^NO₂ OH OH','','NO3 NO2i','2NO₂+2OH⁻ → NO₃⁻+NO₂⁻+H₂O',{s:8},'water','红棕色被吸收');
R('^NH₃ H','','NH4','NH₃+H⁺ → NH₄⁺',{s:5},'water','气体被酸吸收');
R('^NH₃ ^HCl','','NH4 Cl','NH₃+HCl → NH₄⁺+Cl⁻',{d:6},'gas','白烟');
R('NH4 OH','HT','^NH₃','NH₄⁺+OH⁻ —Δ→ NH₃↑+H₂O',{d:6,p:2},'gas','刺激性气味，湿红石蕊试纸变蓝');
// —— 铝 ——
R('*Al H H H','','Al ^H₂','2Al+6H⁺ → 2Al³⁺+3H₂↑',{d:8},'bubble','铝片快速冒泡');
R('*Al OH','','AlO2 ^H₂','2Al+2OH⁻+2H₂O → 2AlO₂⁻+3H₂↑',{d:9},'bubble','铝也能溶于强碱');
R('*Al *Fe₂O₃','HI','*Al₂O₃ *Fe','2Al+Fe₂O₃ —Δ→ Al₂O₃+2Fe',{d:20,b:2},'thermite','铝热反应！白炽的铁水流下');
R('*Al *CuO','HI','*Al₂O₃ *Cu','2Al+3CuO —Δ→ Al₂O₃+3Cu',{d:18,b:2},'thermite','铝热反应');
R('*Al₂O₃ OH OH','','AlO2 AlO2','Al₂O₃+2OH⁻ → 2AlO₂⁻+H₂O',{h:6},'water','两性氧化物溶于碱');
R('*Al₂O₃ H H H H H H','','Al Al','Al₂O₃+6H⁺ → 2Al³⁺+3H₂O',{h:6},'water','两性氧化物溶于酸');
R('*Mg H H','','Mg ^H₂','Mg+2H⁺ → Mg²⁺+H₂↑',{d:9},'bubble','镁条剧烈冒泡');
R('*Mg ^O₂','IG','*MgO','2Mg+O₂ —Δ→ 2MgO',{d:12,b:1},'flash','耀眼白光');
R('*Mg ^CO₂','IG','*MgO *C','2Mg+CO₂ —Δ→ 2MgO+C',{d:13},'thermite','镁在二氧化碳里继续燃烧！');
R('*Mg *SiO₂','HI','*MgO *Si','2Mg+SiO₂ —Δ→ 2MgO+Si',{d:10,s:6},'thermite','置换出灰黑色的硅');
// —— 碳与硅 ——
R('*C ^O₂','IG','^CO₂','C+O₂ —Δ→ CO₂',{d:7,b:2},'fire','木炭发红光');
R('*C ^CO₂','HI','^CO ^CO','C+CO₂ —Δ→ 2CO',{d:6,p:2},'fire','吸热反应');
R('*CuO *C','HI','*Cu ^CO₂','2CuO+C —Δ→ 2Cu+CO₂↑',{d:9},'fire','黑色粉末里闪出红铜');
R('*Fe₂O₃ ^CO','HI','*Fe ^CO₂','Fe₂O₃+3CO —Δ→ 2Fe+3CO₂',{d:11},'fire','高炉炼铁');
R('*SiO₂ OH OH','','SiO3','SiO₂+2OH⁻ → SiO₃²⁻+H₂O',{s:8},'water','玻璃被强碱腐蚀');
R('*SiO₂ *C','HI','*Si ^CO','SiO₂+2C —Δ→ Si+2CO↑',{d:10},'thermite','制得粗硅');
R('SiO3 ^CO₂','','*H₂SiO₃ CO3','SiO₃²⁻+CO₂+H₂O → H₂SiO₃↓+CO₃²⁻',{s:9},'crystal','白色胶状沉淀：碳酸酸性强于硅酸');
R('SiO3 H H','','*H₂SiO₃','SiO₃²⁻+2H⁺ → H₂SiO₃↓',{s:9},'crystal','白色胶状沉淀');
// —— 气体燃烧与催化 ——
R('^H₂ ^O₂','IG','','2H₂+O₂ —Δ→ 2H₂O',{d:12},'boom','爆鸣！');
R('^CO ^O₂','IG','^CO₂','2CO+O₂ —Δ→ 2CO₂',{d:10},'fire','蓝色火焰');
R('H2O2','CAT','^O₂','2H₂O₂ —cat→ 2H₂O+O₂↑',{h:6},'bubble','泡沫喷涌');
R('H2O2 Fe2 H H','','Fe','2Fe²⁺+H₂O₂+2H⁺ → 2Fe³⁺+2H₂O',{d:9},'flash','浅绿变棕黄');
R('*CaCO₃','HI','*CaO ^CO₂','CaCO₃ —Δ→ CaO+CO₂↑',{s:8},'fire','煅烧石灰石');
R('*CaO','','Ca OH OH','CaO+H₂O → Ca²⁺+2OH⁻',{d:6,h:3},'boom','生石灰遇水放出大量热');
R('*CaCO₃ H H','','Ca ^CO₂','CaCO₃+2H⁺ → Ca²⁺+H₂O+CO₂↑',{d:6},'bubble','沉淀溶解冒泡');
R('*Zn Cu','','Zn *Cu','Zn+Cu²⁺ → Zn²⁺+Cu',{d:7,s:6},'flash','锌表面析出铜');
R('*Zn *Cu H H','','Zn *Cu ^H₂','Zn+2H⁺ → Zn²⁺+H₂↑',{d:12},'elec','构成原电池：铜极冒泡，反应明显加快');
R('*Zn H H','','Zn ^H₂','Zn+2H⁺ → Zn²⁺+H₂↑',{d:8},'bubble','锌粒冒泡');
R('*Zn Ag Ag','','Zn *Ag *Ag','Zn+2Ag⁺ → Zn²⁺+2Ag',{d:10},'crystal','析出银');
// —— 电解 ——
R('Cu Cl Cl','EL','*Cu ^Cl₂','Cu²⁺+2Cl⁻ —Δ→ Cu+Cl₂↑',{d:11},'elec','阴极析铜，阳极放氯气');
R('Na Cl Cl','EL','Na OH OH ^H₂ ^Cl₂','2Cl⁻+2H₂O —Δ→ 2OH⁻+H₂↑+Cl₂↑',{d:10,s:4},'elec','两极都冒泡；没有隔膜时 Cl₂ 会被 NaOH 吸收');
R('Cu Cu SO4','EL','*Cu *Cu ^O₂ H H H H SO4','2Cu²⁺+2H₂O —Δ→ 2Cu+O₂↑+4H⁺',{d:9},'elec','阴极析铜，阳极放氧');
R('Ag Ag Ag Ag','EL','*Ag *Ag *Ag *Ag ^O₂ H H H H','4Ag⁺+2H₂O —Δ→ 4Ag+O₂↑+4H⁺',{d:14},'elec','电解析银');
R('*Al₂O₃','EL','*Al *Al ^O₂','2Al₂O₃ —Δ→ 4Al+3O₂↑',{d:8,s:8},'elec','熔融电解冶炼铝');
// —— 用量决定产物 ——
R('^CO₂ *Ca(OH)₂','','Ca HCO3 HCO3','Ca(OH)₂+2CO₂ → Ca²⁺+2HCO₃⁻',{h:8},'bubble','CO₂ 过量，石灰水不浑浊',1);
R('^CO₂ *Ca(OH)₂','','*CaCO₃','Ca(OH)₂+CO₂ → CaCO₃↓+H₂O',{s:10},'crystal','石灰水变浑浊',0);
R('^CO₂ OH','','HCO3','CO₂+OH⁻ → HCO₃⁻',{h:5,s:3},'bubble','CO₂ 过量，生成碳酸氢盐',1);
R('^CO₂ OH OH','','CO3','CO₂+2OH⁻ → CO₃²⁻+H₂O',{s:7,r:1},'bubble','碱过量，生成碳酸盐');
R('^CO₂ OH','','HCO3','CO₂+OH⁻ → HCO₃⁻',{s:5},'bubble','碱不足，只能生成碳酸氢盐');
R('^CO₂ AlO2','','*Al(OH)₃ HCO3','AlO₂⁻+CO₂+2H₂O → Al(OH)₃↓+HCO₃⁻',{s:8},'crystal','白色沉淀，通过量 CO₂ 也不溶解');
R('^CO₂ *CaCO₃','','Ca HCO3 HCO3','CaCO₃+CO₂+H₂O → Ca²⁺+2HCO₃⁻',{h:8},'bubble','浑浊变澄清');
R('^CO₂ CO3','','HCO3 HCO3','CO₃²⁻+CO₂+H₂O → 2HCO₃⁻',{h:5},'bubble','碳酸盐转为碳酸氢盐');
R('NH3w Al','','*Al(OH)₃ NH4 NH4 NH4','Al³⁺+3NH₃·H₂O → Al(OH)₃↓+3NH₄⁺',{s:9},'crystal','氨水再多，Al(OH)₃ 也不溶解');
R('NH3w Cu','','CuNH3 NH4','Cu²⁺+4NH₃·H₂O → [Cu(NH₃)₄]²⁺+4H₂O',{d:10},'water','过量氨水：沉淀溶解成深蓝色',1);
R('NH3w Cu','','*Cu(OH)₂ NH4 NH4','Cu²⁺+2NH₃·H₂O → Cu(OH)₂↓+2NH₄⁺',{s:6,d:3},'crystal','蓝色沉淀',0);
R('NH3w Ag','','AgNH3','Ag⁺+2NH₃·H₂O → [Ag(NH₃)₂]⁺+2H₂O',{d:7,s:5},'water','银氨溶液',1);
R('NH3w H','','NH4','NH₃·H₂O+H⁺ → NH₄⁺+H₂O',{h:6},'water','弱碱中和强酸',0);
R('Al OH OH OH OH','','AlO2','Al³⁺+4OH⁻ → AlO₂⁻+2H₂O',{d:10},'water','碱过量：沉淀生成后又溶解');
R('AlO2 H H H H','','Al','AlO₂⁻+4H⁺ → Al³⁺+2H₂O',{d:9},'water','酸过量：沉淀生成后又溶解');
R('AlO2 H','','*Al(OH)₃','AlO₂⁻+H⁺+H₂O → Al(OH)₃↓',{s:8},'crystal','白色胶状沉淀',0);
R('Al OH','','AlO2','Al³⁺+4OH⁻ → AlO₂⁻+2H₂O',{d:10},'water','碱过量：沉淀生成后又溶解',1);
R('AlO2 H','','Al','AlO₂⁻+4H⁺ → Al³⁺+2H₂O',{d:9},'water','酸过量：沉淀生成后又溶解',1);
// —— 钝化膜受热破坏 ——
R('*钝化Fe cHNO3','HT','Fe NO3 NO3 NO3 ^NO₂ ^NO₂ ^NO₂','Fe+6HNO₃ —Δ→ Fe³⁺+3NO₃⁻+3NO₂↑+3H₂O',{d:13},'gas','加热后钝化膜被破坏');
R('*钝化Fe cH2SO4','HT','Fe SO4 ^SO₂','2Fe+6H₂SO₄ —Δ→ 2Fe³⁺+3SO₄²⁻+3SO₂↑+6H₂O',{d:12,p:2},'gas','加热后钝化膜被破坏');
// —— 铬酸平衡 ——
R('Cr2O7 OH OH','','CrO4 CrO4','Cr₂O₇²⁻+2OH⁻ ⇌ 2CrO₄²⁻+H₂O',{s:8},'water','平衡右移：橙色变黄色');
R('CrO4 CrO4 H H','','Cr2O7','2CrO₄²⁻+2H⁺ ⇌ Cr₂O₇²⁻+H₂O',{d:8},'fire','平衡左移：黄色变橙色');
R('Ba CrO4','','*BaCrO₄','Ba²⁺+CrO₄²⁻ → BaCrO₄↓',{d:9},'crystal','黄色沉淀');
// —— 沉淀转化（溶度积） ——
[['AgCl','I','AgI','Cl','AgCl+I⁻ → AgI+Cl⁻','白色沉淀变黄色'],['AgI Ag','S',null,null],['ZnS','Cu','CuS','Zn','ZnS+Cu²⁺ → CuS+Zn²⁺','白色沉淀变黑色'],['FeS','Cu','CuS','Fe2','FeS+Cu²⁺ → CuS+Fe²⁺','沉淀颜色加深']].forEach(([a,x,b,y,eq,see])=>b&&R('*'+a+' '+x,'','*'+b+' '+y,eq,{d:7},'crystal','沉淀转化：'+see));
R('*AgCl S','','*Ag₂S Cl Cl','2AgCl+S²⁻ → Ag₂S+2Cl⁻',{d:8},'crystal','沉淀转化为更难溶的 Ag₂S');
R('*Mg(OH)₂ Fe Fe','','*Fe(OH)₃ *Fe(OH)₃ Mg Mg Mg','3Mg(OH)₂+2Fe³⁺ → 2Fe(OH)₃+3Mg²⁺',{d:8},'crystal','沉淀转化：白色变红褐色');
R('*CaSO₄ CO3','','*CaCO₃ SO4','CaSO₄+CO₃²⁻ → CaCO₃+SO₄²⁻',{s:8},'crystal','锅垢处理的原理');
Object.assign(C,{ClO:['ClO⁻','次氯酸根',95,'阴'],HSO3:['HSO₃⁻','亚硫酸氢根',65,'阴'],Br2:['Br₂','溴',15,'产物'],NO2i:['NO₂⁻','亚硝酸根',35,'阴'],CuNH3:['[Cu(NH₃)₄]²⁺','铜氨离子',235,'阳'],AgNH3:['[Ag(NH₃)₂]⁺','银氨离子',215,'阳'],NH3w:C.NH3w,H2O2:C.H2O2,cHNO3:C.cHNO3,cH2SO4:C.cH2SO4});
RX.forEach(r=>{if(!r.eq)r.eq=(r.n[0].includes('Fe')?'Fe':'Al')+'+'+(r.n[1]=='cHNO3'?'HNO₃(c)':'H₂SO₄(c)')+' → ✕'});
RX.filter(r=>r.c=='EL').forEach(r=>r.eq=r.eq.replace('—Δ→','—⚡→'));
// 原有离子反应接入同一引擎
const SEE={crystal:'生成沉淀',bubble:'产生气泡',water:'溶液发生变化',gas:'放出气体',fire:'颜色骤变',boom:'剧烈反应',flash:'闪光'};
IR.forEach(([a,b,eq,e,ppt,col,fx,extra])=>{const g=[].concat(extra||[]);if(ppt)g.push('*'+ppt);
const m=eq.match(/(CO₂|SO₂|H₂S|NH₃)↑/);if(m)g.push('^'+m[1]);
if(a=='H'&&b=='OH')return R('H OH','','',eq,e,fx,'酸碱中和，放热');
if(a=='NH4'&&b=='OH')return R('NH4 OH','','NH3w','NH₄⁺+OH⁻ → NH₃·H₂O',{p:2},'gas','生成弱碱一水合氨，不加热几乎不放气');
R(a+' '+b,'',g.join(' '),eq,e,fx,ppt?'生成'+ppt+'沉淀':SEE[fx]||'')});
Object.entries(DIS).forEach(([p,[back,eq]])=>R('*'+p+' H H','',back+(eq.includes('CO₂')?' ^CO₂':eq.includes('SO₂')?' ^SO₂':eq.includes('H₂S')?' ^H₂S':''),eq,{d:6},'bubble','酸溶解沉淀'));
// —— 补充：双水解、置换、氧化还原、受热分解 ——
const n0=RX.length,w='#eef2f0',T=(n,g,eq,see,fx='crystal',c='',d=8)=>R(n,c,g,eq,{d},fx,see);
C.HClO=['HClO','次氯酸',100,'产物'];
T('Ag Br','*AgBr','Ag⁺+Br⁻ → AgBr↓','淡黄色沉淀');
T('Al AlO2 AlO2 AlO2','*Al(OH)₃ *Al(OH)₃','Al³⁺+3AlO₂⁻+6H₂O → 4Al(OH)₃↓','双水解，大量白色絮状物');
T('Al SiO3','*Al(OH)₃ *H₂SiO₃','2Al³⁺+3SiO₃²⁻+6H₂O → 2Al(OH)₃↓+3H₂SiO₃↓','双水解');
T('Fe AlO2','*Fe(OH)₃ *Al(OH)₃','Fe³⁺+3AlO₂⁻+6H₂O → Fe(OH)₃↓+3Al(OH)₃↓','双水解');
T('Fe SiO3','*Fe(OH)₃ *H₂SiO₃','2Fe³⁺+3SiO₃²⁻+6H₂O → 2Fe(OH)₃↓+3H₂SiO₃↓','双水解');
T('NH4 AlO2','*Al(OH)₃ ^NH₃','NH₄⁺+AlO₂⁻+H₂O → Al(OH)₃↓+NH₃↑','双水解','gas');
T('NH4 SiO3','*H₂SiO₃ ^NH₃ NH3w','2NH₄⁺+SiO₃²⁻ → H₂SiO₃↓+2NH₃↑','双水解','gas');
T('Ca SiO3','*CaSiO₃','Ca²⁺+SiO₃²⁻ → CaSiO₃↓','白色沉淀');
T('Al ClO','*Al(OH)₃ HClO HClO HClO','Al³⁺+3ClO⁻+3H₂O → Al(OH)₃↓+3HClO','双水解');
T('Fe ClO','*Fe(OH)₃ HClO HClO HClO','Fe³⁺+3ClO⁻+3H₂O → Fe(OH)₃↓+3HClO','双水解');
T('H ClO','HClO','H⁺+ClO⁻ → HClO','生成弱酸，漂白性增强','water');
T('HClO','H Cl ^O₂','2HClO —hν→ 2H⁺+2Cl⁻+O₂↑','次氯酸见光分解','flash','LT');
T('*Al Cu','Al *Cu','2Al+3Cu²⁺ → 2Al³⁺+3Cu','铝表面析出红色铜','flash');
T('*Mg Cu','Mg *Cu','Mg+Cu²⁺ → Mg²⁺+Cu','镁表面析出铜','flash');
T('*Zn Fe2','Zn *Fe','Zn+Fe²⁺ → Zn²⁺+Fe','置换出铁','flash');
T('*Mg Fe2','Mg *Fe','Mg+Fe²⁺ → Mg²⁺+Fe','置换出铁','flash');
T('*Fe Ag Ag','Fe2 *Ag *Ag','Fe+2Ag⁺ → Fe²⁺+2Ag','析出银');
T('Br2 I I','Br Br I2','Br₂+2I⁻ → 2Br⁻+I₂','橙色变棕黄','water');
T('H2O2 I I H H','I2','H₂O₂+2I⁻+2H⁺ → I₂+2H₂O','溶液变棕黄','water');
T('H2O2 I I','I2 OH OH','H₂O₂+2I⁻ → I₂+2OH⁻','溶液变棕黄','water');
T('^SO₂ Fe Fe','Fe2 Fe2 SO4 H H H H','2Fe³⁺+SO₂+2H₂O → 2Fe²⁺+SO₄²⁻+4H⁺','棕黄变浅绿','water');
T('^Cl₂ S','*S Cl Cl','Cl₂+S²⁻ → S↓+2Cl⁻','淡黄色浑浊');
T('^Cl₂ SO3','Cl Cl SO4 H H','Cl₂+SO₃²⁻+H₂O → 2Cl⁻+SO₄²⁻+2H⁺','黄绿色褪去','water');
T('Br2 ^SO₂','H H H H SO4 Br Br','Br₂+SO₂+2H₂O → 4H⁺+SO₄²⁻+2Br⁻','溴水褪色','water');
T('I2 ^SO₂','H H H H SO4 I I','I₂+SO₂+2H₂O → 4H⁺+SO₄²⁻+2I⁻','碘水褪色','water');
T('*Cu(OH)₂','*CuO','Cu(OH)₂ —Δ→ CuO+H₂O','蓝色固体变黑','fire','HT');
T('*Fe(OH)₃','*Fe₂O₃','2Fe(OH)₃ —Δ→ Fe₂O₃+3H₂O','红褐变红棕','fire','HT');
T('*Al(OH)₃','*Al₂O₃','2Al(OH)₃ —Δ→ Al₂O₃+3H₂O','白色固体脱水','fire','HT');
T('*Mg(OH)₂','*MgO','Mg(OH)₂ —Δ→ MgO+H₂O','脱水','fire','HT');
T('*H₂SiO₃','*SiO₂','H₂SiO₃ —Δ→ SiO₂+H₂O','胶状物变干','fire','HT');
T('Ca HCO3 HCO3','*CaCO₃','Ca(HCO₃)₂ —Δ→ CaCO₃↓+CO₂↑+H₂O','水垢析出','gas','HT');
T('*Fe *S','*FeS','Fe+S —Δ→ FeS','红热持续，生成黑色固体','fire','HT');
T('*Cu *S','*Cu₂S','2Cu+S —Δ→ Cu₂S','生成黑色固体','fire','HT');
T('*CaSiO₃ H H','Ca *H₂SiO₃','CaSiO₃+2H⁺ → Ca²⁺+H₂SiO₃↓','强酸制弱酸','water');
T('*FeS H H','Fe2 ^H₂S','FeS+2H⁺ → Fe²⁺+H₂S↑','臭鸡蛋气味','bubble');
RX.unshift(...RX.splice(n0));
for(const k of['Br','ClO','AlO2','SiO3'])if(!POOL.includes(k))POOL.push(k,k);
// —— 原电池与化学平衡 ——
const n1=RX.length,E=(n,g,eq,see,e={d:11},fx='elec',c='')=>R(n,c,g,eq,e,fx,see);
C.CuCl4=['[CuCl₄]²⁻','四氯合铜',130,'产物'];
E('*Zn *Fe H H','Zn *Fe ^H₂','Zn+2H⁺ → Zn²⁺+H₂↑','原电池：锌作负极溶解，铁被保护');
E('*Fe *Cu H H','Fe2 *Cu ^H₂','Fe+2H⁺ → Fe²⁺+H₂↑','原电池：铁作负极，铜极冒气泡');
E('*Fe *C H H','Fe2 *C ^H₂','Fe+2H⁺ → Fe²⁺+H₂↑','析氢腐蚀：碳极冒气泡');
E('*Mg *Al H H','Mg *Al ^H₂','Mg+2H⁺ → Mg²⁺+H₂↑','酸性中：镁作负极');
E('*Mg *Al OH OH','AlO2 AlO2 *Mg ^H₂','2Al+2OH⁻+2H₂O → 2AlO₂⁻+3H₂↑','碱性中反过来：铝作负极，镁作正极',{d:13});
E('*Al *Cu cHNO3','*钝化Al Cu NO3 NO3 ^NO₂ ^NO₂','Cu+4HNO₃ → Cu²⁺+2NO₃⁻+2NO₂↑+2H₂O','浓硝酸中铝钝化，铜反而作负极',{d:14});
E('*Fe *C ^O₂','*C *Fe(OH)₃','4Fe+3O₂+6H₂O → 4Fe(OH)₃','吸氧腐蚀：生成铁锈',{d:8,p:2});
E('*Zn *Fe ^O₂','*Fe *Zn(OH)₂','2Zn+O₂+2H₂O → 2Zn(OH)₂','牺牲阳极：锌被腐蚀，铁完好',{s:14});
E('*C *C ^H₂ ^O₂','*C *C','2H₂+O₂ → 2H₂O','氢氧燃料电池：化学能直接变电能',{h:12,s:6});
E('Cu Cl Cl Cl Cl','CuCl4','Cu²⁺+4Cl⁻ ⇌ [CuCl₄]²⁻','Cl⁻ 浓度大，平衡右移，蓝色变绿',{s:8},'water');
E('Cu Cl','CuCl4','Cu²⁺+4Cl⁻ ⇌ [CuCl₄]²⁻','升温向吸热方向移动，溶液变绿',{s:6},'water','HT');
E('CuCl4','Cu Cl','[CuCl₄]²⁻ ⇌ Cu²⁺+4Cl⁻','降温平衡左移，绿色变回蓝色',{d:7},'water','ICE');
E('FeSCN OH OH OH','*Fe(OH)₃ SCN SCN SCN','Fe(SCN)₃+3OH⁻ → Fe(OH)₃↓+3SCN⁻','Fe³⁺ 浓度下降，平衡左移，血红色褪去',{d:9},'crystal');
E('FeSCN *Fe','Fe2 Fe2 Fe2 SCN SCN SCN','2Fe(SCN)₃+Fe → 3Fe²⁺+6SCN⁻','铁粉消耗 Fe³⁺，血红色褪去',{s:9},'water');
RX.unshift(...RX.splice(n1));
// —— 用量与浓稀 ——
const n2=RX.length,Q=(n,g,eq,see,x,c='',fx='water',e={d:9})=>R(n,c,g,eq,e,fx,see,x);
Object.assign(C,{cHCl:['浓HCl','浓盐酸',95,'化合物'],MnO2:['MnO₂','二氧化锰',285,'化合物'],Mn2:['Mn²⁺','锰离子',330,'阳']});
Object.assign(CARD,{cHCl:'cHCl',MnO2:'*MnO₂'});
Q('NH4 HCO3 OH','NH4 CO3','HCO₃⁻+OH⁻ → CO₃²⁻+H₂O','少量碱先和 HCO₃⁻ 反应',0);
Q('^SO₂ *Ca(OH)₂','*CaSO₃','Ca(OH)₂+SO₂ → CaSO₃↓+H₂O','白色浑浊',0,'','crystal');
Q('^SO₂ *Ca(OH)₂','Ca HSO3 HSO3','Ca(OH)₂+2SO₂ → Ca²⁺+2HSO₃⁻','SO₂ 过量，不浑浊',1);
Q('SiO3 ^CO₂','*H₂SiO₃ HCO3 HCO3','SiO₃²⁻+2CO₂+2H₂O → H₂SiO₃↓+2HCO₃⁻','CO₂ 过量，生成碳酸氢盐',1,'','crystal');
Q('ClO ^CO₂','HClO HCO3','ClO⁻+CO₂+H₂O → HClO+HCO₃⁻','无论用量都只生成 HCO₃⁻');
Q('*C ^O₂','^CO','2C+O₂ —Δ→ 2CO','碳过量，不完全燃烧',1,'IG','fire');
Q('Fe2 Ag','Fe *Ag','Fe²⁺+Ag⁺ → Fe³⁺+Ag','Ag⁺ 过量时继续氧化 Fe²⁺',1,'','crystal');
Q('*MnO₂ cHCl','Mn2 Cl Cl ^Cl₂','MnO₂+4HCl —Δ→ Mn²⁺+2Cl⁻+Cl₂↑+2H₂O','黄绿色气体；稀盐酸不反应',undefined,'HT','gas');
Q('*CaCO₃ cHCl','Ca Cl Cl ^CO₂','CaCO₃+2HCl → Ca²⁺+2Cl⁻+CO₂↑+H₂O','剧烈冒泡',undefined,'','bubble');
Q('^NH₃ cHCl','NH4 Cl','NH₃+HCl → NH₄⁺+Cl⁻','大量白烟',undefined,'','gas');
Q('^H₂S cH2SO4','*S ^SO₂','H₂S+H₂SO₄ → S↓+SO₂↑+2H₂O','浓硫酸不能干燥 H₂S',undefined,'','gas');
Q('*S cH2SO4','^SO₂ ^SO₂ ^SO₂','S+2H₂SO₄ —Δ→ 3SO₂↑+2H₂O','硫溶解，放出气体',undefined,'HT','gas');
Q('NaCl cH2SO4','Na SO4 ^HCl','NaCl+H₂SO₄ —Δ→ NaHSO₄+HCl↑','高沸点酸制挥发性酸',undefined,'HT','gas');
Q('*Ag cHNO3','Ag NO3 ^NO₂','Ag+2HNO₃ → Ag⁺+NO₃⁻+NO₂↑+H₂O','红棕色气体',undefined,'','gas');
Q('*Ag H H NO3','Ag ^NO','3Ag+4H⁺+NO₃⁻ → 3Ag⁺+NO↑+2H₂O','稀硝酸放出无色气体',undefined,'','bubble');
RX.unshift(...RX.splice(n2));
for(const k of['cHCl','MnO2'])POOL.push(k);
// 方程式里不带中文
RX.forEach(r=>r.eq=r.eq.replace(/（.*?）/g,'').replace(/，遇O₂变红褐Fe\(OH\)₃/,'').replace(/(→)Fe/,' $1 Fe'));
RX.forEach(r=>r.heat=r.c=='ICE'?0:['boom','thermite','fire'].includes(r.fx)?1:/吸热/.test(r.see)?-1:0);

const where=(f,t)=>t[0]=='*'?[f.ppt,t.slice(1)]:t[0]=='^'?[f.gas,t.slice(1)]:[f.ions,t];
const has=(f,need)=>{const used=new Map;return need.every(t=>{const[a,k]=where(f,t),n=(used.get(t)||0)+1;used.set(t,n);return a.filter(x=>x==k).length>=n})};
const empty=()=>({ions:[],ppt:[],gas:[],t:0,p:0});
const clone=f=>({ions:[...f.ions],ppt:[...f.ppt],gas:[...(f.gas||[])],t:f.t||0,p:f.p||0});
// 溶液中不足量时按“一张牌=适量”处理：同种离子需求数大于 1 时，有一份即可凑成（游戏简化），用量规则除外
const STRICT=r=>r.x!==undefined||/CuCl₄|\*C \*C/.test(r.eq+r.n.join(' '))||/AlO₂⁻\+4H|4OH⁻ → AlO|CO₃²⁻\+H₂O$|SO₃²⁻\+H₂O$/.test(r.eq);
const loose=r=>STRICT(r)?r.n:[...new Set(r.n)];
function react(f,cond,excess,steps){
for(let i=0;i<8;i++){
const r=RX.find(r=>!(r.rv&&steps.some(s=>s.rv==r.rv))&&(!r.c||r.c==cond)&&(r.minT===undefined||f.t>=r.minT)&&(r.x===undefined||r.x==(excess?1:0))&&!(LOCK&&r.n.some(t=>t[0]=='*'&&isPpt(t.slice(1))))&&has(f,loose(r)));if(!r)break;
for(const t of r.n){const[a,k]=where(f,t),j=a.indexOf(k);if(j>=0)a.splice(j,1)}
for(const t of r.g){const[a,k]=where(f,t);a.push(k)}
f.t=Math.max(-2,Math.min(3,f.t+r.heat));
steps.push({rv:r.rv,eq:r.eq,e:{...r.e},fx:r.fx,see:r.see,col:(IR.find(x=>r.g.includes('*'+x[4]))||[])[5]});
if(cond&&r.c==cond&&cond!='HT')cond=''}
return steps}
// 温度改变后的平衡移动
function shift(f,steps){const a=f.gas,swap=(x,y)=>{let i;while((i=a.indexOf(x))>=0)a[i]=y};
if(f.t>=1&&a.includes('N₂O₄')){swap('N₂O₄','NO₂');steps.push({eq:'N₂O₄ ⇌ 2NO₂',e:{d:5},fx:'gas',see:'升温向吸热方向移动，红棕色加深',col:'#a04018'})}
else if(f.t<=-1&&a.includes('NO₂')){swap('NO₂','N₂O₄');steps.push({eq:'2NO₂ ⇌ N₂O₄',e:{s:8},fx:'ice',see:'降温向放热方向移动，颜色变浅'})}}
function resolve(k,f0,excess){const f=clone(f0),steps=[],kind=C[k][3];
if(k=='RT'||k=='PU'||k=='PD')pressCard(k,f,excess,steps);
else if(CONDS.includes(k)){const before=f.t;if(k=='HT'||k=='HI'||k=='IG')f.t=Math.min(3,f.t+(k=='HI'?2:1));if(k=='ICE')f.t=Math.max(-2,f.t-2);
const cond=k=='HI'?'HI':k;react(f,cond,excess,steps);
if(k=='HI'&&!steps.length)react(f,'HT',excess,steps);
if(f.t!=before)shift(f,steps);
if(k=='EL'&&!steps.length)steps.push({eq:'2H₂O —⚡→ 2H₂↑+O₂↑',e:{s:4},fx:'elec',see:'电解水，两极冒泡'}),f.gas.push('H₂','O₂')}
else if(k=='EV')evaporate(f,steps);
else if(k=='FL'){if(f.ppt.length&&!LOCK){steps.push({eq:'▽ '+f.ppt.join(' '),e:{d:Math.min(15,f.ppt.length<=3?4*f.ppt.length:9+f.ppt.length)},fx:'water',see:'固体留在滤纸上',filter:1});f.ppt=[]}}
else{const items=(CARD[k]||k).split(' ');
if(k=='NaCl')steps.push({eq:'NaCl → Na⁺+Cl⁻',e:{h:8},fx:'water',see:'生理盐水补充体液'});
for(let n=0;n<(excess?2:1);n++)for(const t of items){const[a,x]=where(f,t);
if(t=='OH'&&!LOCK&&!excess&&!has(f,['Al'])&&!has(f,['H'])){const p=['Al(OH)₃','Zn(OH)₂'].find(p=>f.ppt.includes(p));
if(p){f.ppt.splice(f.ppt.indexOf(p),1);const al=p[0]=='A';f.ions.push(al?'AlO2':'ZnO2');steps.push({eq:al?'Al(OH)₃+OH⁻ → AlO₂⁻+2H₂O':'Zn(OH)₂+2OH⁻ → ZnO₂²⁻+2H₂O',e:{d:6},fx:'water',see:'两性氢氧化物溶于强碱'});continue}}
a.push(x);react(f,'',excess,steps)}}
while(f.ions.length>12){const i=f.ions.findIndex(x=>x=='Na'||x=='K'||x=='NO3');f.ions.splice(Math.max(0,i),1)}
while(f.ppt.length>6)f.ppt.shift();while(f.gas.length>5)f.gas.shift();
return{...f,steps}}
function evaporate(f,steps){const out=[],take=x=>f.ions.splice(f.ions.indexOf(x),1),hot=(eq,see)=>steps.push({eq,e:{s:4},fx:'gas',see});
while(f.ions.includes('H')&&f.ions.includes('Cl')){take('H');take('Cl');hot('H⁺+Cl⁻ → HCl↑','挥发性酸随水汽逸出')}
while(f.ions.filter(x=>x=='HCO3').length>1){take('HCO3');take('HCO3');f.ions.push('CO3');hot('2HCO₃⁻ → CO₃²⁻+CO₂↑+H₂O','碳酸氢盐受热分解')}
for(;;){let p;for(const an of f.ions.filter(isAnion)){const c=f.ions.find(x=>SALT[x+' '+an]);if(c){p=[c,an];break}}if(!p)break;out.push(SALT[p.join(' ')]);p.forEach(take)}
if(out.length)steps.push({eq:'♨ → '+out.join(' '),e:{s:6*out.length,d:2*out.length,h:out.includes('NaCl')?5:0},fx:'crystal',see:'析出晶体',col:'#cfe8ff',evap:1})}
// pH：每份强酸/强碱按 0.1 mol/L 计
function ph(f){const n=k=>f.ions.filter(x=>x==k).length,h=n('H')+2*n('cH2SO4')+n('cHNO3')+n('cHCl'),o=n('OH');const any=a=>a.some(k=>f.ions.includes(k));
let v=7;if(h>o)v=-Math.log10(Math.min(1,.1*(h-o)));else if(o>h)v=14+Math.log10(Math.min(1,.1*(o-h)));
else if(any(['AlO2','SiO3','CO3','S','PO4','SO3','HCO3','NH3w','ClO']))v=any(['AlO2','SiO3','CO3','S','PO4'])?11:8.5;else if(any(['Fe','Al','NH4','Cu','Zn','HSO3','Fe2']))v=4.5;
return[`pH ${v.toFixed(1)}`,v<6.5?0:v>7.5?290:120,v]}
