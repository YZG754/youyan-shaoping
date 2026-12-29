// 补充反应
{const t=k=>CARD[k]||k,add=(n,g,eq,see,fx,c='')=>R(n.split(' ').map(t).join(' '),c,g,eq,{d:6},fx,see);
RAREPPT['PbBr₂']='#f4f2e8';
add('Pb Br Br','*PbBr₂','Pb²⁺+2Br⁻ → PbBr₂↓','白色沉淀','crystal');
add('Fe2 Fe2 Br2','Fe Fe Br Br','2Fe²⁺+Br₂ → 2Fe³⁺+2Br⁻','橙色褪去，溶液变黄','water');
add('MnO4 NO2i H','Mn2 NO3','2MnO₄⁻+5NO₂⁻+6H⁺ → 2Mn²⁺+5NO₃⁻+3H₂O','紫色褪去','water');
add('MnO2 H2O2','*MnO₂ ^O₂','2H₂O₂ —MnO₂→ 2H₂O+O₂↑','剧烈冒泡','bubble');
add('Zn OH OH','ZnO2 ^H₂','Zn+2OH⁻ → ZnO₂²⁻+H₂↑','锌粒溶解，冒气泡','bubble');}
// 可逆反应：换个条件或浓度，平衡就往回走
{const rev=(n,g,eq,see,fx,c='')=>(R(n.split(' ').map(k=>CARD[k]||k).join(' '),c,g,eq,{d:6},fx,see),RX.at(-1).rv=eq.includes('Cl₂')?'cl':eq.includes('Ba')?'ba':undefined);
rev('^Cl₂','H Cl HClO','Cl₂+H₂O ⇌ H⁺+Cl⁻+HClO','冷水里氯气部分溶解，黄绿色变浅','water','ICE');
rev('H Cl HClO','^Cl₂','H⁺+Cl⁻+HClO ⇌ Cl₂↑+H₂O','酸化后平衡左移，冒出黄绿色气体','gas');
rev('^NH₃','^N₂ ^H₂','2NH₃ ⇌ N₂+3H₂','高温下氨分解','gas','HI');
rev('^SO₃','^SO₂ ^O₂','2SO₃ ⇌ 2SO₂+O₂','高温向吸热方向移动','gas','HI');
rev('*BaSO₄ CO3 CO3','*BaCO₃ SO4','BaSO₄+CO₃²⁻ ⇌ BaCO₃+SO₄²⁻','浓碳酸根让沉淀转化','crystal');
rev('*BaCO₃ SO4','*BaSO₄ CO3','BaCO₃+SO₄²⁻ ⇌ BaSO₄+CO₃²⁻','转化成更难溶的沉淀','crystal');
rev('FeSCN OH OH OH','*Fe(OH)₃ SCN SCN SCN','Fe(SCN)₃+3OH⁻ ⇌ Fe(OH)₃↓+3SCN⁻','血红色褪去，出现红褐色沉淀','crystal');}
// 沉淀溶解
{const k=x=>CARD[x]||x,dis=(n,g,eq,see)=>R(n.split(' ').map(k).join(' '),'',g,eq,{d:6},'water',see);
dis('*AgCl NH3w NH3w','AgNH3 Cl','AgCl+2NH₃·H₂O → [Ag(NH₃)₂]⁺+Cl⁻+2H₂O','白色沉淀溶解');
dis('*Cu(OH)₂ NH3w NH3w NH3w NH3w','CuNH3 OH OH','Cu(OH)₂+4NH₃·H₂O → [Cu(NH₃)₄]²⁺+2OH⁻+4H₂O','蓝色沉淀溶解，溶液变深蓝');
dis('*Mg(OH)₂ NH4 NH4','Mg NH3w NH3w','Mg(OH)₂+2NH₄⁺ → Mg²⁺+2NH₃·H₂O','白色沉淀溶解');
dis('*H₂SiO₃ OH OH','SiO3','H₂SiO₃+2OH⁻ → SiO₃²⁻+2H₂O','胶状沉淀溶解');}
