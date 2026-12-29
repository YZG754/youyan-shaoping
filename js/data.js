// 卡牌/化学反应数据与纯计算
// 牌：[化学式, 名称, 色相, 类别]
const C={H:['H⁺','氢离子',0,'阳'],Ag:['Ag⁺','银离子',220,'阳'],Ba:['Ba²⁺','钡离子',140,'阳'],Ca:['Ca²⁺','钙离子',65,'阳'],Cu:['Cu²⁺','铜离子',200,'阳'],Fe:['Fe³⁺','铁离子',28,'阳'],NH4:['NH₄⁺','铵根',260,'阳'],
OH:['OH⁻','氢氧根',275,'阴'],Cl:['Cl⁻','氯离子',100,'阴'],SO4:['SO₄²⁻','硫酸根',48,'阴'],CO3:['CO₃²⁻','碳酸根',170,'阴'],I:['I⁻','碘离子',300,'阴'],
NO3:['NO₃⁻','硝酸根',250,'阴'],
K:['K⁺','钾离子',275,'阳'],Mg:['Mg²⁺','镁离子',155,'阳'],Al:['Al³⁺','铝离子',205,'阳'],Pb:['Pb²⁺','铅离子',230,'阳'],
S:['S²⁻','硫离子',55,'阴'],SO3:['SO₃²⁻','亚硫酸根',70,'阴'],HCO3:['HCO₃⁻','碳酸氢根',180,'阴'],SCN:['SCN⁻','硫氰根',350,'阴'],PO4:['PO₄³⁻','磷酸根',30,'阴'],
NaCl:['NaCl','生理盐水',185,'化合物'],NaOH:['NaOH','氢氧化钠',285,'化合物'],HCl:['HCl','盐酸',90,'化合物'],H2SO4:['H₂SO₄','硫酸',35,'化合物'],Na2CO3:['Na₂CO₃','碳酸钠',160,'化合物'],
BaCl2:['BaCl₂','氯化钡',130,'化合物'],AgNO3:['AgNO₃','硝酸银',225,'化合物'],CuSO4:['CuSO₄','硫酸铜',205,'化合物'],CaCl2:['CaCl₂','氯化钙',75,'化合物'],FeCl3:['FeCl₃','氯化铁',20,'化合物'],KI:['KI','碘化钾',310,'化合物'],NH4Cl:['NH₄Cl','氯化铵',255,'化合物'],
CO2:['CO₂','二氧化碳',175,'气体'],
Na:['Na','钠',45,'单质'],Zn:['Zn','锌',210,'单质'],EV:['Δ','蒸发',15,'操作'],FL:['▽','过滤',190,'操作']};
const RARE=['Na','EV','FL','Ag','AgNO3','H2SO4'];
const COMP={NaCl:['Na','Cl'],NaOH:['Na','OH'],HCl:['H','Cl'],H2SO4:['H','SO4'],Na2CO3:['Na','CO3'],BaCl2:['Ba','Cl'],AgNO3:['Ag','NO3'],CuSO4:['Cu','SO4'],CaCl2:['Ca','Cl'],FeCl3:['Fe','Cl'],KI:['K','I'],NH4Cl:['NH4','Cl']};
const SYNTH={H2SO4:['H','H','SO4'],HCl:['H','Cl'],NaOH:['Na','OH'],NaCl:['Na','Cl'],Na2CO3:['Na','Na','CO3'],BaCl2:['Ba','Cl','Cl'],AgNO3:['Ag','NO3'],CuSO4:['Cu','SO4'],CaCl2:['Ca','Cl','Cl'],KI:['K','I'],NH4Cl:['NH4','Cl']};
const synthOf=keys=>Object.keys(SYNTH).find(k=>SYNTH[k].length==keys.length&&[...SYNTH[k]].sort().join()==[...keys].sort().join());
const SPEC={Na:'Na⁺',Zn:'Zn²⁺'};
const POOL='H H H OH OH OH Ag Ag Ba Ba Ca Ca Cu Cu Fe NH4 Cl Cl Cl SO4 SO4 CO3 CO3 CO3 I Na Zn EV EV FL FL NaCl NaCl NaCl NaOH NaOH HCl HCl H2SO4 Na2CO3 Na2CO3 BaCl2 AgNO3 CuSO4 CaCl2 FeCl3 KI NH4Cl CO2 CO2 K NO3 NO3 Mg Mg Al Al Pb Pb S S SO3 SO3 HCO3 HCO3 SCN SCN PO4 PO4'.split(' ');
const atoms=k=>/^(EV|FL|HT|IG|HI|CAT|LT|EL|ICE|RT|PU|PD)$/.test(k)?[]:[...k.matchAll(/([A-Z][a-z]?)(\d?)/g)].flatMap(m=>Array(+m[2]||1).fill(m[1]));
// 离子反应：[离子a, 离子b, 方程式, 效果, 沉淀, 沉淀颜色, 特效]
const IR=[
['H','OH','H⁺+OH⁻ → H₂O',{h:10},'','','water'],
['H','CO3','2H⁺+CO₃²⁻ → H₂O+CO₂↑',{d:9},'','','bubble'],
['NH4','OH','NH₄⁺+OH⁻ —Δ→ NH₃↑+H₂O',{p:4},'','','gas'],
['Ag','Cl','Ag⁺+Cl⁻ → AgCl↓',{d:6,q:1},'AgCl','#ffffff','crystal'],
['Ag','I','Ag⁺+I⁻ → AgI↓',{d:9,q:1},'AgI','#ffe25a','crystal'],
['Ag','CO3','2Ag⁺+CO₃²⁻ → Ag₂CO₃↓',{d:7},'Ag₂CO₃','#f3e7b0','crystal'],
['Ba','SO4','Ba²⁺+SO₄²⁻ → BaSO₄↓',{d:10},'BaSO₄','#f4f8ff','crystal'],
['Ba','CO3','Ba²⁺+CO₃²⁻ → BaCO₃↓',{s:9},'BaCO₃','#dde8ff','crystal'],
['Ca','CO3','Ca²⁺+CO₃²⁻ → CaCO₃↓',{s:11},'CaCO₃','#e8e2d0','crystal'],
['Cu','OH','Cu²⁺+2OH⁻ → Cu(OH)₂↓',{s:6,d:4},'Cu(OH)₂','#3aa8ff','water'],
['Fe','OH','Fe³⁺+3OH⁻ → Fe(OH)₃↓',{d:7,b:2},'Fe(OH)₃','#c8602a','fire']];
IR.push(
['Mg','OH','Mg²⁺+2OH⁻ → Mg(OH)₂↓',{s:8},'Mg(OH)₂','#f0f4ff','crystal'],
['Al','OH','Al³⁺+3OH⁻ → Al(OH)₃↓',{s:7,h:4},'Al(OH)₃','#e6f0ee','water'],
['Al','CO3','2Al³⁺+3CO₃²⁻+3H₂O → 2Al(OH)₃↓+3CO₂↑',{d:11},'Al(OH)₃','#e6f0ee','bubble'],
['Al','HCO3','Al³⁺+3HCO₃⁻ → Al(OH)₃↓+3CO₂↑',{d:10},'Al(OH)₃','#e6f0ee','bubble'],
['Pb','I','Pb²⁺+2I⁻ → PbI₂↓',{d:10},'PbI₂','#ffd21a','crystal'],
['Pb','SO4','Pb²⁺+SO₄²⁻ → PbSO₄↓',{d:8},'PbSO₄','#f2f2f2','crystal'],
['Pb','S','Pb²⁺+S²⁻ → PbS↓',{d:9,p:1},'PbS','#3a3a42','crystal'],
['Cu','S','Cu²⁺+S²⁻ → CuS↓',{d:9},'CuS','#2a2c38','crystal'],
['Ag','S','2Ag⁺+S²⁻ → Ag₂S↓',{d:9,q:1},'Ag₂S','#34302c','crystal'],
['H','S','2H⁺+S²⁻ → H₂S↑',{p:4},'','','gas'],
['H','SO3','2H⁺+SO₃²⁻ → H₂O+SO₂↑',{d:4,p:3},'','','gas'],
['H','HCO3','H⁺+HCO₃⁻ → H₂O+CO₂↑',{d:8},'','','bubble'],
['HCO3','OH','HCO₃⁻+OH⁻ → CO₃²⁻+H₂O',{h:6,r:2},'','','water','CO3'],
['Fe','SCN','Fe³⁺+3SCN⁻ → Fe(SCN)₃',{d:8,b:2},'','','boom'],
['Ag','SCN','Ag⁺+SCN⁻ → AgSCN↓',{d:7},'AgSCN','#ffffff','crystal'],
['Ag','PO4','3Ag⁺+PO₄³⁻ → Ag₃PO₄↓',{d:9},'Ag₃PO₄','#ffe25a','crystal'],
['Ca','PO4','3Ca²⁺+2PO₄³⁻ → Ca₃(PO₄)₂↓',{s:12},'Ca₃(PO₄)₂','#ece6da','crystal'],
['Ba','SO3','Ba²⁺+SO₃²⁻ → BaSO₃↓',{s:9},'BaSO₃','#eef2f8','crystal']);
IR.push(
// 补漏：瓶里能共存却本该反应的组合
['Pb','CO3','Pb²⁺+CO₃²⁻ → PbCO₃↓',{d:8},'PbCO₃','#f0ece2','crystal'],
['Pb','OH','Pb²⁺+2OH⁻ → Pb(OH)₂↓',{s:7,d:3},'Pb(OH)₂','#e8e4da','crystal'],
['Pb','Cl','Pb²⁺+2Cl⁻ → PbCl₂↓',{d:6},'PbCl₂','#f4f4f0','crystal'],
['Pb','PO4','3Pb²⁺+2PO₄³⁻ → Pb₃(PO₄)₂↓',{d:10},'Pb₃(PO₄)₂','#ece8dc','crystal'],
['Cu','CO3','Cu²⁺+CO₃²⁻ → CuCO₃↓',{d:7,s:4},'CuCO₃','#3fae8a','crystal'],
['Cu','PO4','3Cu²⁺+2PO₄³⁻ → Cu₃(PO₄)₂↓',{d:9},'Cu₃(PO₄)₂','#4a9ec8','crystal'],
['Fe','CO3','Fe²⁺+CO₃²⁻ → FeCO₃↓',{d:7,b:1},'FeCO₃','#b8a888','crystal'],
['Fe','PO4','Fe³⁺+PO₄³⁻ → FePO₄↓',{d:8},'FePO₄','#d8c8a0','crystal'],
['Fe','S','2Fe³⁺+3S²⁻ → Fe₂S₃↓',{d:9,p:1},'Fe₂S₃','#3c3830','crystal'],
['Al','PO4','Al³⁺+PO₄³⁻ → AlPO₄↓',{s:9},'AlPO₄','#eef0e8','crystal'],
['Mg','CO3','Mg²⁺+CO₃²⁻ → MgCO₃↓',{s:8},'MgCO₃','#f2f0e8','crystal'],
['Mg','PO4','3Mg²⁺+2PO₄³⁻ → Mg₃(PO₄)₂↓',{s:10},'Mg₃(PO₄)₂','#eef2f4','crystal'],
['Ba','PO4','3Ba²⁺+2PO₄³⁻ → Ba₃(PO₄)₂↓',{d:9},'Ba₃(PO₄)₂','#eef0e6','crystal'],
['Ca','SO4','Ca²⁺+SO₄²⁻ → CaSO₄↓',{s:7},'CaSO₄','#f6f2e8','crystal'],
['Zn','OH','Zn²⁺+2OH⁻ → Zn(OH)₂↓',{s:8},'Zn(OH)₂','#eef2f6','crystal'],
['Zn','S','Zn²⁺+S²⁻ → ZnS↓',{d:8},'ZnS','#f0ead8','crystal'],
['Zn','CO3','Zn²⁺+CO₃²⁻ → ZnCO₃↓',{s:7,d:3},'ZnCO₃','#eef0ea','crystal'],
['Ag','OH','2Ag⁺+2OH⁻ → Ag₂O↓+H₂O',{d:8,q:1},'Ag₂O','#4a3a30','crystal']);
IR.push(
// 溶解性表全覆盖：阳离子×阴离子逐对核对后补齐
['Ag','SO4','2Ag⁺+SO₄²⁻ → Ag₂SO₄↓',{d:7,q:1},'Ag₂SO₄','#f2f0e8','crystal'],
['Fe','CO3','2Fe³⁺+3CO₃²⁻+3H₂O → 2Fe(OH)₃↓+3CO₂↑',{d:11,b:1},'Fe(OH)₃','#c8602a','bubble'],
['Ca','OH','Ca²⁺+2OH⁻ → Ca(OH)₂↓',{s:7},'Ca(OH)₂','#f4f2ea','crystal'],
['Al','S','2Al³⁺+3S²⁻+6H₂O → 2Al(OH)₃↓+3H₂S↑',{d:9,p:3},'Al(OH)₃','#e6f0ee','gas'],
['Ca','SO3','Ca²⁺+SO₃²⁻ → CaSO₃↓',{s:8},'CaSO₃','#f0eee6','crystal'],
['Zn','SO3','Zn²⁺+SO₃²⁻ → ZnSO₃↓',{d:7,s:3},'ZnSO₃','#eef0ea','crystal'],
['Pb','SO3','Pb²⁺+SO₃²⁻ → PbSO₃↓',{d:8},'PbSO₃','#f0ece0','crystal'],
['Ag','SO3','2Ag⁺+SO₃²⁻ → Ag₂SO₃↓',{d:7,q:1},'Ag₂SO₃','#f2efe6','crystal'],
['Zn','PO4','3Zn²⁺+2PO₄³⁻ → Zn₃(PO₄)₂↓',{s:10},'Zn₃(PO₄)₂','#eef2f0','crystal'],
['Cu','I','2Cu²⁺+4I⁻ → 2CuI↓+I₂',{d:10},'CuI','#e8e0cc','crystal'],
['Cu','SCN','Cu²⁺+2SCN⁻ → Cu(SCN)₂↓',{d:8},'Cu(SCN)₂','#2c3430','crystal'],
['Pb','SCN','Pb²⁺+2SCN⁻ → Pb(SCN)₂↓',{d:7},'Pb(SCN)₂','#f0ece2','crystal'],
['Fe','HCO3','Fe³⁺+3HCO₃⁻ → Fe(OH)₃↓+3CO₂↑',{d:10,b:1},'Fe(OH)₃','#c8602a','bubble'],
['Cu','HCO3','Cu²⁺+2HCO₃⁻ → CuCO₃↓+CO₂↑+H₂O',{d:8},'CuCO₃','#3fae8a','bubble'],
['Zn','HCO3','Zn²⁺+2HCO₃⁻ → ZnCO₃↓+CO₂↑+H₂O',{d:7,s:3},'ZnCO₃','#eef0ea','bubble'],
['Pb','HCO3','Pb²⁺+2HCO₃⁻ → PbCO₃↓+CO₂↑+H₂O',{d:8},'PbCO₃','#f0ece2','bubble']);
IR.push(
['Al','SO3','2Al³⁺+3SO₃²⁻+3H₂O → 2Al(OH)₃↓+3SO₂↑',{d:9,p:2},'Al(OH)₃','#e6f0ee','gas'],
['Ag','HCO3','2Ag⁺+2HCO₃⁻ → Ag₂CO₃↓+CO₂↑+H₂O',{d:8,q:1},'Ag₂CO₃','#f3e7b0','bubble'],
['Fe','I','2Fe³⁺+2I⁻ → 2Fe²⁺+I₂',{d:9,b:2},'','','boom']);
// 化学修正：Fe³⁺ 无 FeCO₃；分步反应；氧化还原
for(let i=IR.length;i--;){const r=IR[i];if(r[4]=='FeCO₃'||(r[0]=='H'&&r[1]=='CO3')||(r[0]=='Cu'&&/CO3/.test(r[1]))||(r[0]=='Fe'&&['S','I','SCN'].includes(r[1])))IR.splice(i,1)}
IR.push(
['H','CO3','H⁺+CO₃²⁻ → HCO₃⁻（第一步无气泡）',{s:4},'','','water','HCO3'],
['H','PO4','H⁺+PO₄³⁻ → HPO₄²⁻',{s:3},'','','water','HPO4'],
['H','AlO2','AlO₂⁻+H⁺+H₂O → Al(OH)₃↓',{s:6},'Al(OH)₃','#e6f0ee','water'],
['H','ZnO2','ZnO₂²⁻+2H⁺ → Zn(OH)₂↓',{s:6},'Zn(OH)₂','#eef2f6','water'],
['Cu','CO3','2Cu²⁺+2CO₃²⁻+H₂O → Cu₂(OH)₂CO₃↓+CO₂↑',{d:9},'Cu₂(OH)₂CO₃','#2f9c78','bubble'],
['Cu','HCO3','2Cu²⁺+4HCO₃⁻ → Cu₂(OH)₂CO₃↓+3CO₂↑+H₂O',{d:9},'Cu₂(OH)₂CO₃','#2f9c78','bubble'],
['Fe','S','2Fe³⁺+S²⁻ → 2Fe²⁺+S↓',{d:9},'S','#f2dc5a','flash','Fe2'],
['Fe','I','2Fe³⁺+2I⁻ → 2Fe²⁺+I₂',{d:9,b:2},'','','boom',['Fe2','I2']],
['Fe','SO3','2Fe³⁺+SO₃²⁻+H₂O → 2Fe²⁺+SO₄²⁻+2H⁺',{d:8},'','','flash',['Fe2','SO4']],
['Fe','SCN','Fe³⁺+3SCN⁻ ⇌ Fe(SCN)₃（血红色）',{d:8,b:2},'','','boom','FeSCN'],
['Fe2','OH','Fe²⁺+2OH⁻→Fe(OH)₂↓，遇O₂变红褐Fe(OH)₃',{d:7,b:1},'Fe(OH)₃','#c8602a','crystal'],
['Fe2','S','Fe²⁺+S²⁻ → FeS↓',{d:8},'FeS','#26241f','crystal'],
['Fe2','CO3','Fe²⁺+CO₃²⁻ → FeCO₃↓',{d:7},'FeCO₃','#b8b8a0','crystal']);
Object.assign(C,{Fe2:['Fe²⁺','亚铁离子',110,'阳'],I2:['I₂','碘',30,'产物'],FeSCN:['Fe(SCN)₃','硫氰化铁',355,'产物'],AlO2:['AlO₂⁻','偏铝酸根',190,'阴'],ZnO2:['ZnO₂²⁻','锌酸根',200,'阴'],HPO4:['HPO₄²⁻','磷酸一氢根',40,'阴']});
// 酸溶解沉淀：沉淀被 H⁺ 吃掉并放回离子
const DIS={'Mg(OH)₂':['Mg','Mg(OH)₂+2H⁺ → Mg²⁺+2H₂O'],'Al(OH)₃':['Al','Al(OH)₃+3H⁺ → Al³⁺+3H₂O'],'CaCO₃':['Ca','CaCO₃+2H⁺ → Ca²⁺+H₂O+CO₂↑'],'BaCO₃':['Ba','BaCO₃+2H⁺ → Ba²⁺+H₂O+CO₂↑'],'Cu(OH)₂':['Cu','Cu(OH)₂+2H⁺ → Cu²⁺+2H₂O'],'Fe(OH)₃':['Fe','Fe(OH)₃+3H⁺ → Fe³⁺+3H₂O'],'PbCO₃':['Pb','PbCO₃+2H⁺ → Pb²⁺+H₂O+CO₂↑'],'MgCO₃':['Mg','MgCO₃+2H⁺ → Mg²⁺+H₂O+CO₂↑'],'ZnCO₃':['Zn','ZnCO₃+2H⁺ → Zn²⁺+H₂O+CO₂↑'],'Zn(OH)₂':['Zn','Zn(OH)₂+2H⁺ → Zn²⁺+2H₂O'],'Pb(OH)₂':['Pb','Pb(OH)₂+2H⁺ → Pb²⁺+2H₂O']};
const SALT={'Ag SO4':'Ag₂SO₄','Ba Cl':'BaCl₂','Ba I':'BaI₂','Ca Cl':'CaCl₂','Ca SO4':'CaSO₄','Ca I':'CaI₂','Cu Cl':'CuCl₂','Cu SO4':'CuSO₄','Fe Cl':'FeCl₃','Fe SO4':'Fe₂(SO₄)₃','NH4 Cl':'NH₄Cl','NH4 SO4':'(NH₄)₂SO₄','NH4 I':'NH₄I','Na Cl':'NaCl','Na SO4':'Na₂SO₄','Na CO3':'Na₂CO₃','Na I':'NaI','Zn Cl':'ZnCl₂','Zn SO4':'ZnSO₄','Zn I':'ZnI₂','K Cl':'KCl','K SO4':'K₂SO₄','K CO3':'K₂CO₃','K I':'KI','K NO3':'KNO₃','Na NO3':'NaNO₃','Ag NO3':'AgNO₃','Ba NO3':'Ba(NO₃)₂','Ca NO3':'Ca(NO₃)₂','Cu NO3':'Cu(NO₃)₂','Fe NO3':'Fe(NO₃)₃','NH4 NO3':'NH₄NO₃','Zn NO3':'Zn(NO₃)₂'};
Object.assign(SALT,{'Mg Cl':'MgCl₂','Mg SO4':'MgSO₄','Mg NO3':'Mg(NO₃)₂','Al Cl':'AlCl₃','Al SO4':'Al₂(SO₄)₃','Al NO3':'Al(NO₃)₃','Pb NO3':'Pb(NO₃)₂',
'K S':'K₂S','Na S':'Na₂S','K SO3':'K₂SO₃','Na SO3':'Na₂SO₃','K HCO3':'KHCO₃','Na HCO3':'NaHCO₃','K SCN':'KSCN','Na SCN':'NaSCN','NH4 SCN':'NH₄SCN','K PO4':'K₃PO₄','Na PO4':'Na₃PO₄'});
Object.assign(DIS,{'Ag₂CO₃':['Ag','Ag₂CO₃+2H⁺ → 2Ag⁺+H₂O+CO₂↑'],'CaSO₃':['Ca','CaSO₃+2H⁺ → Ca²⁺+H₂O+SO₂↑'],'BaSO₃':['Ba','BaSO₃+2H⁺ → Ba²⁺+H₂O+SO₂↑'],'Ca(OH)₂':['Ca','Ca(OH)₂+2H⁺ → Ca²⁺+2H₂O'],'Ca₃(PO₄)₂':['Ca','Ca₃(PO₄)₂+4H⁺ → 3Ca²⁺+2H₂PO₄⁻'],'Cu₂(OH)₂CO₃':['Cu','Cu₂(OH)₂CO₃+4H⁺ → 2Cu²⁺+CO₂↑+3H₂O'],'FeS':['Fe2','FeS+2H⁺ → Fe²⁺+H₂S↑'],'FeCO₃':['Fe2','FeCO₃+2H⁺ → Fe²⁺+H₂O+CO₂↑']});
Object.assign(SALT,{'Na AlO2':'NaAlO₂','K AlO2':'KAlO₂','Na ZnO2':'Na₂ZnO₂','K ZnO2':'K₂ZnO₂','Na HPO4':'Na₂HPO₄','K HPO4':'K₂HPO₄','Fe2 SO4':'FeSO₄'});
const isAnion=k=>['AlO2','ZnO2','HPO4','SiO3','Br','CrO4','Cr2O7','HSO3','ClO','NO2i','OH','Cl','SO4','CO3','I','NO3','S','SO3','HCO3','SCN','PO4'].includes(k);
const text=e=>[e.d&&`伤害 ${e.d}`,e.s&&`护盾 ${e.s}`,e.h&&`治疗 ${e.h}`,e.b&&`灼烧 ${e.b}`,e.p&&`中毒 ${e.p}`,e.r&&`持续回复 ${e.r} 回合`,e.q&&'夺牌 1'].filter(Boolean).join('，');
