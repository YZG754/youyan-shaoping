// 稀有元素与放射性离子
Object.assign(C,{
Li:['Li⁺','锂离子',350,'阳'],Sr:['Sr²⁺','锶离子',5,'阳'],Co:['Co²⁺','钴离子',335,'阳'],Ni:['Ni²⁺','镍离子',140,'阳'],Hg:['Hg²⁺','汞离子',215,'阳'],Ce:['Ce⁴⁺','铈离子',42,'阳'],
MnO4:['MnO₄⁻','高锰酸根',290,'阴'],Au:['Au','金',46,'单质'],Cs:['Cs','铯',52,'单质'],
UO2:['UO₂²⁺','铀酰',72,'阳'],Th:['Th⁴⁺','钍离子',95,'阳'],Ra:['Ra²⁺','镭离子',120,'阳'],
Csi:['Cs⁺','铯离子',52,'产物'],Ce3:['Ce³⁺','亚铈离子',60,'产物'],CoCl4:['[CoCl₄]²⁻','四氯合钴',220,'产物'],AuCl4:['[AuCl₄]⁻','四氯合金',46,'产物'],UO2c:['[UO₂(CO₃)₃]⁴⁻','铀酰络离子',70,'产物']});
Object.assign(CARD,{Au:'*Au',Cs:'*Cs'});
Object.assign(AC,{Li:'#e06090',Sr:'#ff6a5a',Co:'#e870a0',Ni:'#50d080',Hg:'#c0c8d8',Ce:'#e8c060',Au:'#ffcc33',Cs:'#e8d890',U:'#b8ff30',Th:'#80ffb0',Ra:'#50ffd0'});
const RADIO=['UO2','UO2c','Th','Ra'];
const radiation=f=>3*new Set(f.ions.filter(k=>RADIO.includes(k)).map(k=>k=='UO2c'?'UO2':k)).size;
// 沉淀颜色
const RAREPPT={'Li₂CO₃':'#f4f4f4','Li₃PO₄':'#f0f0ec','SrSO₄':'#f8f4f0','SrCO₃':'#f4ece8','Mn(OH)₂':'#eee4dc','MnS':'#e8a890','Co(OH)₂':'#e87890','CoCO₃':'#c860a0','CoS':'#18161c','Ni(OH)₂':'#70d890','NiCO₃':'#90e0b0','NiS':'#201c18','HgS':'#14121a','HgI₂':'#f05020','Hg':'#d0d8e8','Ce(OH)₄':'#e8d060','HgO':'#f0c820','MnCO₃':'#f4e4e0','Co':'#8890a0','Ni':'#b8c0b0','Au':'#ffcc33','Cs':'#e8d890','MnO₂':'#241c1c',
'UO₂(OH)₂':'#e8e020','(UO₂)₃(PO₄)₂':'#d8e840','Th(OH)₄':'#eef4ee','Th₃(PO₄)₄':'#e8f0e8','RaSO₄':'#d8fff0','RaCO₃':'#d0ffe8'};
(()=>{const m0=RX.length,A=(n,g,eq,see,e={d:9},fx='crystal',c='')=>R(n,c,g,eq,e,fx,see);
const P=(a,b,p,eq,see,e)=>A(a+' '+b,'*'+p,eq,see,e);
P('Li','CO3','Li₂CO₃','2Li⁺+CO₃²⁻ → Li₂CO₃↓','微溶的白色沉淀',{s:9});
P('Li','PO4','Li₃PO₄','3Li⁺+PO₄³⁻ → Li₃PO₄↓','白色沉淀',{s:9});
P('Sr','SO4','SrSO₄','Sr²⁺+SO₄²⁻ → SrSO₄↓','白色沉淀',{d:9});
P('Sr','CO3','SrCO₃','Sr²⁺+CO₃²⁻ → SrCO₃↓','白色沉淀',{s:10});
P('Mn2','OH','Mn(OH)₂','Mn²⁺+2OH⁻ → Mn(OH)₂↓','白色沉淀，遇氧气会变棕',{s:8});
P('Mn2','S','MnS','Mn²⁺+S²⁻ → MnS↓','肉色沉淀',{d:8});
P('Co','OH','Co(OH)₂','Co²⁺+2OH⁻ → Co(OH)₂↓','粉红色沉淀',{d:9});
P('Co','CO3','CoCO₃','Co²⁺+CO₃²⁻ → CoCO₃↓','紫红色沉淀',{s:9});
P('Co','S','CoS','Co²⁺+S²⁻ → CoS↓','黑色沉淀',{d:9});
P('Ni','OH','Ni(OH)₂','Ni²⁺+2OH⁻ → Ni(OH)₂↓','苹果绿沉淀',{d:9});
P('Ni','CO3','NiCO₃','Ni²⁺+CO₃²⁻ → NiCO₃↓','浅绿色沉淀',{s:9});
P('Ni','S','NiS','Ni²⁺+S²⁻ → NiS↓','黑色沉淀',{d:9});
P('Hg','S','HgS','Hg²⁺+S²⁻ → HgS↓','极难溶的黑色沉淀，剧毒被锁住',{d:12,p:2});
P('Hg','I','HgI₂','Hg²⁺+2I⁻ → HgI₂↓','橙红色沉淀，有毒',{d:10,p:3});
A('*Cu Hg','Cu *Hg','Cu+Hg²⁺ → Cu²⁺+Hg','铜片表面挂上水银',{d:9,p:2},'flash');
A('*Mn(OH)₂ ^O₂','*MnO₂','2Mn(OH)₂+O₂ → 2MnO₂+2H₂O','白色沉淀变棕黑',{d:8});
A('Co Cl','CoCl4','Co²⁺+4Cl⁻ ⇌ [CoCl₄]²⁻','受热由粉红变蓝，变色硅胶的原理',{d:8,s:4},'water','HT');
A('CoCl4','Co Cl','[CoCl₄]²⁻ ⇌ Co²⁺+4Cl⁻','降温由蓝变回粉红',{s:8},'water','ICE');
P('Ce','OH','Ce(OH)₄','Ce⁴⁺+4OH⁻ → Ce(OH)₄↓','黄色沉淀',{d:10});
A('Ce Fe2','Ce3 Fe','Ce⁴⁺+Fe²⁺ → Ce³⁺+Fe³⁺','铈量法：稀土也能当氧化剂',{d:12},'water');
A('Ce I','Ce3 I2','2Ce⁴⁺+2I⁻ → 2Ce³⁺+I₂','溶液变棕黄',{d:12},'fire');
A('MnO4 Fe2 H H','Mn2 Fe Fe','MnO₄⁻+5Fe²⁺+8H⁺ → Mn²⁺+5Fe³⁺+4H₂O','紫红色褪去',{d:13},'water');
A('MnO4 I H H','Mn2 I2','2MnO₄⁻+10I⁻+16H⁺ → 2Mn²⁺+5I₂+8H₂O','紫红变棕黄',{d:13},'fire');
A('MnO4 SO3 H H','Mn2 SO4','2MnO₄⁻+5SO₃²⁻+6H⁺ → 2Mn²⁺+5SO₄²⁻+3H₂O','紫红色褪去',{d:12},'water');
A('MnO4 H2O2 H H','Mn2 ^O₂ ^O₂','2MnO₄⁻+5H₂O₂+6H⁺ → 2Mn²⁺+5O₂↑+8H₂O','紫色褪去，大量气泡',{d:13},'bubble');
A('MnO4 ^SO₂','Mn2 SO4 SO4 H H','2MnO₄⁻+5SO₂+2H₂O → 2Mn²⁺+5SO₄²⁻+4H⁺','SO₂ 使高锰酸钾褪色',{d:12},'water');
A('MnO4 Mn2','*MnO₂','2MnO₄⁻+3Mn²⁺+2H₂O → 5MnO₂↓+4H⁺','紫色中析出棕黑固体',{d:11});
A('*Au cHNO3 cHCl','AuCl4 H ^NO','Au+HNO₃+4HCl → HAuCl₄+NO↑+2H₂O','王水溶金：黄金也扛不住',{d:22},'boom');
A('*Cs','Csi OH ^H₂','2Cs+2H₂O → 2Cs⁺+2OH⁻+H₂↑','铯遇水直接爆炸',{d:14},'boom');
P('UO2','OH','UO₂(OH)₂','UO₂²⁺+2OH⁻ → UO₂(OH)₂↓','黄色沉淀，辐射被封住',{d:11});
P('UO2','PO4','(UO₂)₃(PO₄)₂','3UO₂²⁺+2PO₄³⁻ → (UO₂)₃(PO₄)₂↓','黄绿色沉淀，辐射被封住',{d:11});
A('UO2 CO3','UO2c','UO₂²⁺+3CO₃²⁻ → [UO₂(CO₃)₃]⁴⁻','铀酰被碳酸根络合，仍在溶液里放射',{s:6},'water');
P('Th','OH','Th(OH)₄','Th⁴⁺+4OH⁻ → Th(OH)₄↓','白色沉淀，辐射被封住',{d:11});
P('Th','PO4','Th₃(PO₄)₄','3Th⁴⁺+4PO₄³⁻ → Th₃(PO₄)₄↓','白色沉淀，辐射被封住',{d:11});
P('Ra','SO4','RaSO₄','Ra²⁺+SO₄²⁻ → RaSO₄↓','极难溶，居里夫妇提取镭时就利用了难溶的硫酸盐',{d:13});
P('Ra','CO3','RaCO₃','Ra²⁺+CO₃²⁻ → RaCO₃↓','白色沉淀，辐射被封住',{s:12});
P('Hg','OH','HgO','Hg²⁺+2OH⁻ → HgO↓+H₂O','黄色沉淀：Hg(OH)₂ 不稳定，直接分解',{d:9,p:2});
P('Mn2','CO3','MnCO₃','Mn²⁺+CO₃²⁻ → MnCO₃↓','白色沉淀',{s:8});
A('MnO4 cHCl','Mn2 ^Cl₂','2MnO₄⁻+10Cl⁻+16H⁺ → 2Mn²⁺+5Cl₂↑+8H₂O','高锰酸钾遇浓盐酸放出黄绿色毒气',{d:10,p:3},'gas');
A('*Fe Ni','Fe2 *Ni','Fe+Ni²⁺ → Fe²⁺+Ni','铁表面析出镍',{d:8},'flash');
A('*Zn Ni','Zn *Ni','Zn+Ni²⁺ → Zn²⁺+Ni','锌表面析出镍',{d:8},'flash');
A('*Zn Co','Zn *Co','Zn+Co²⁺ → Zn²⁺+Co','锌表面析出钴',{d:8},'flash');
A('*Fe Hg','Fe2 *Hg','Fe+Hg²⁺ → Fe²⁺+Hg','析出液态的汞',{d:9,p:2},'flash');
A('*Zn Hg','Zn *Hg','Zn+Hg²⁺ → Zn²⁺+Hg','析出液态的汞',{d:9,p:2},'flash');
const mine=RX.splice(m0);mine.forEach(r=>r.heat=r.fx=='boom'?1:0);RX.unshift(...mine);
// 酸溶：放在末尾，让中和等反应优先
const D=(p,back,need,eq,see)=>{R('*'+p+' '+Array(need).fill('H').join(' '),'',back,eq,{d:6},'bubble',see);RX.at(-1).heat=0};
for(const[p,k,n,eq]of[['Mn(OH)₂','Mn2',2,'Mn(OH)₂+2H⁺ → Mn²⁺+2H₂O'],['Co(OH)₂','Co',2,'Co(OH)₂+2H⁺ → Co²⁺+2H₂O'],['Ni(OH)₂','Ni',2,'Ni(OH)₂+2H⁺ → Ni²⁺+2H₂O'],['HgO','Hg',2,'HgO+2H⁺ → Hg²⁺+H₂O'],['Ce(OH)₄','Ce',4,'Ce(OH)₄+4H⁺ → Ce⁴⁺+4H₂O']])D(p,k,n,eq,'酸溶解沉淀');
D('UO₂(OH)₂','UO2',2,'UO₂(OH)₂+2H⁺ → UO₂²⁺+2H₂O','沉淀被酸溶开，辐射回来了');
D('Th(OH)₄','Th',4,'Th(OH)₄+4H⁺ → Th⁴⁺+4H₂O','沉淀被酸溶开，辐射回来了');
D('(UO₂)₃(PO₄)₂','UO2 UO2 UO2',6,'(UO₂)₃(PO₄)₂+6H⁺ → 3UO₂²⁺+2H₃PO₄','沉淀被酸溶开，辐射回来了');
D('RaCO₃','Ra ^CO₂',2,'RaCO₃+2H⁺ → Ra²⁺+CO₂↑+H₂O','沉淀被酸溶开，辐射回来了');
D('Li₂CO₃','Li Li ^CO₂',2,'Li₂CO₃+2H⁺ → 2Li⁺+CO₂↑+H₂O','冒出气泡');
D('Li₃PO₄','Li Li Li',3,'Li₃PO₄+3H⁺ → 3Li⁺+H₃PO₄','沉淀溶解');
D('SrCO₃','Sr ^CO₂',2,'SrCO₃+2H⁺ → Sr²⁺+CO₂↑+H₂O','冒出气泡');
D('MnCO₃','Mn2 ^CO₂',2,'MnCO₃+2H⁺ → Mn²⁺+CO₂↑+H₂O','冒出气泡');
D('CoCO₃','Co ^CO₂',2,'CoCO₃+2H⁺ → Co²⁺+CO₂↑+H₂O','冒出气泡');
D('NiCO₃','Ni ^CO₂',2,'NiCO₃+2H⁺ → Ni²⁺+CO₂↑+H₂O','冒出气泡');
D('MnS','Mn2 ^H₂S',2,'MnS+2H⁺ → Mn²⁺+H₂S↑','臭鸡蛋气味')})();
const NEWCARDS=['Li','Sr','Mn2','Co','Ni','Hg','Ce','MnO4','Au','Cs','UO2','Th','Ra'];
POOL.push(...NEWCARDS);RARE.push(...NEWCARDS.filter(k=>k!='Mn2'));
// —— 补全：稀有元素的其余常见反应 ——
Object.assign(C,{CoSCN4:['[Co(SCN)₄]²⁻','四硫氰合钴',220,'产物'],CoNH3:['[Co(NH₃)₆]²⁺','六氨合钴',40,'产物'],NiNH3:['[Ni(NH₃)₆]²⁺','六氨合镍',240,'产物'],HgI4:['[HgI₄]²⁻','四碘合汞',60,'产物']});
Object.assign(RAREPPT,{'Sr₃(PO₄)₂':'#f4f0ec','SrSO₃':'#f4f0f0','SrSiO₃':'#f0ece8','SrCrO₄':'#f0d030','Mn₃(PO₄)₂':'#f0dcd8','MnSO₃':'#f0e4e0','MnSiO₃':'#e8c8c0','Co₃(PO₄)₂':'#8c3ca0','CoSiO₃':'#3458c0','Ni₃(PO₄)₂':'#90d890','NiSiO₃':'#80c8a0','Hg(SCN)₂':'#f8f8f4','Hg₃(PO₄)₂':'#f4f0e8','HgCrO₄':'#e85818','Ce(OH)₃':'#f2f2ee','Ce₃(PO₄)₄':'#f0e070','RaCrO₄':'#e8f040'});
Object.assign(SALT,{'Li Cl':'LiCl','Sr Cl':'SrCl₂','Sr NO3':'Sr(NO₃)₂','Mn2 SO4':'MnSO₄','Co Cl':'CoCl₂','Ni SO4':'NiSO₄','UO2 NO3':'UO₂(NO₃)₂','Csi Cl':'CsCl'});
(()=>{const m0=RX.length,A=(n,g,eq,see,e={d:9},fx='crystal',c='',x)=>{R(n,c,g,eq,e,fx,see,x);RX.at(-1).heat=fx=='boom'?1:0};
const P=(a,b,p,eq,see,e)=>A(a+' '+b,'*'+p,eq,see,e);
// 沉淀
P('Sr','PO4','Sr₃(PO₄)₂','3Sr²⁺+2PO₄³⁻ → Sr₃(PO₄)₂↓','白色沉淀',{s:9});
P('Sr','SO3','SrSO₃','Sr²⁺+SO₃²⁻ → SrSO₃↓','白色沉淀',{s:8});
P('Sr','SiO3','SrSiO₃','Sr²⁺+SiO₃²⁻ → SrSiO₃↓','白色沉淀',{s:8});
P('Sr','CrO4','SrCrO₄','Sr²⁺+CrO₄²⁻ → SrCrO₄↓','黄色沉淀',{d:8});
P('Mn2','PO4','Mn₃(PO₄)₂','3Mn²⁺+2PO₄³⁻ → Mn₃(PO₄)₂↓','浅粉色沉淀',{d:8});
P('Mn2','SO3','MnSO₃','Mn²⁺+SO₃²⁻ → MnSO₃↓','白色沉淀',{s:7});
P('Mn2','SiO3','MnSiO₃','Mn²⁺+SiO₃²⁻ → MnSiO₃↓','浅粉色胶状沉淀',{s:8});
P('Co','PO4','Co₃(PO₄)₂','3Co²⁺+2PO₄³⁻ → Co₃(PO₄)₂↓','紫色沉淀',{d:9});
P('Co','SiO3','CoSiO₃','Co²⁺+SiO₃²⁻ → CoSiO₃↓','蓝紫色沉淀，水中花园',{d:8});
P('Ni','PO4','Ni₃(PO₄)₂','3Ni²⁺+2PO₄³⁻ → Ni₃(PO₄)₂↓','绿色沉淀',{d:9});
P('Ni','SiO3','NiSiO₃','Ni²⁺+SiO₃²⁻ → NiSiO₃↓','绿色胶状沉淀，水中花园',{d:8});
P('Hg','PO4','Hg₃(PO₄)₂','3Hg²⁺+2PO₄³⁻ → Hg₃(PO₄)₂↓','白色沉淀，有毒',{d:9,p:2});
P('Hg','CrO4','HgCrO₄','Hg²⁺+CrO₄²⁻ → HgCrO₄↓','橙红色沉淀，有毒',{d:10,p:2});
P('Ce','PO4','Ce₃(PO₄)₄','3Ce⁴⁺+4PO₄³⁻ → Ce₃(PO₄)₄↓','黄色沉淀',{d:10});
P('Ra','CrO4','RaCrO₄','Ra²⁺+CrO₄²⁻ → RaCrO₄↓','黄色沉淀，辐射被封住',{d:11});
A('Ce3 OH','*Ce(OH)₃','Ce³⁺+3OH⁻ → Ce(OH)₃↓','白色沉淀',{s:8});
A('Hg SCN','*Hg(SCN)₂','Hg²⁺+2SCN⁻ → Hg(SCN)₂↓','点燃会长出“法老之蛇”',{d:10,p:2});
A('*Hg(SCN)₂','*HgS *C','2Hg(SCN)₂ —Δ→ 2HgS+C₃N₄+CS₂','法老之蛇：灰黄色长条疯狂生长',{d:16,p:3},'boom','IG');
// 碳酸氢根、氨水
P('Mn2','HCO3','MnCO₃','Mn²⁺+2HCO₃⁻ → MnCO₃↓+CO₂↑+H₂O','沉淀和气泡',{d:8});
P('Co','HCO3','CoCO₃','Co²⁺+2HCO₃⁻ → CoCO₃↓+CO₂↑+H₂O','沉淀和气泡',{d:8});
P('Ni','HCO3','NiCO₃','Ni²⁺+2HCO₃⁻ → NiCO₃↓+CO₂↑+H₂O','沉淀和气泡',{d:8});
for(const[k,p,eq,see]of[['Mn2','Mn(OH)₂','Mn²⁺+2NH₃·H₂O → Mn(OH)₂↓+2NH₄⁺','白色沉淀'],['Th','Th(OH)₄','Th⁴⁺+4NH₃·H₂O → Th(OH)₄↓+4NH₄⁺','白色沉淀，辐射被封住'],['UO2','UO₂(OH)₂','UO₂²⁺+2NH₃·H₂O → UO₂(OH)₂↓+2NH₄⁺','黄色沉淀，辐射被封住'],['Ce','Ce(OH)₄','Ce⁴⁺+4NH₃·H₂O → Ce(OH)₄↓+4NH₄⁺','黄色沉淀']])A('NH3w '+k,'*'+p+' NH4',eq,see,{d:9});
for(const[k,p,cx,eq1,eq2,see1,see2]of[['Co','Co(OH)₂','CoNH3','Co²⁺+2NH₃·H₂O → Co(OH)₂↓+2NH₄⁺','Co²⁺+6NH₃·H₂O → [Co(NH₃)₆]²⁺+6H₂O','粉红色沉淀','过量氨水：沉淀溶解成黄褐色'],['Ni','Ni(OH)₂','NiNH3','Ni²⁺+2NH₃·H₂O → Ni(OH)₂↓+2NH₄⁺','Ni²⁺+6NH₃·H₂O → [Ni(NH₃)₆]²⁺+6H₂O','绿色沉淀','过量氨水：沉淀溶解成蓝紫色']]){
A('NH3w '+k,'*'+p+' NH4',eq1,see1,{d:8},'crystal','',0);A('NH3w '+k,cx,eq2,see2,{d:11},'water','',1)}
// 络合
A('Co SCN','CoSCN4','Co²⁺+4SCN⁻ → [Co(SCN)₄]²⁻','溶液变蓝：检验钴离子',{d:9},'water');
A('Hg I','HgI4','Hg²⁺+4I⁻ → [HgI₄]²⁻','I⁻ 过量，沉淀不出现',{s:10},'water','',1);
A('*HgI₂ I','HgI4','HgI₂+2I⁻ → [HgI₄]²⁻','橙红色沉淀溶解',{s:9},'water');
// 气体
A('^H₂S Hg','*HgS H H','Hg²⁺+H₂S → HgS↓+2H⁺','黑色沉淀',{d:11,p:2});
// 氧化还原
A('Mn2 ClO','*MnO₂ Cl H H','Mn²⁺+ClO⁻+H₂O → MnO₂↓+Cl⁻+2H⁺','棕黑色沉淀',{d:9});
A('*Mn(OH)₂ H2O2','*MnO₂','Mn(OH)₂+H₂O₂ → MnO₂+2H₂O','白色沉淀变棕黑',{d:9});
A('Ce SO3','Ce3 Ce3 SO4 H H','2Ce⁴⁺+SO₃²⁻+H₂O → 2Ce³⁺+SO₄²⁻+2H⁺','黄色褪去',{d:10},'water');
A('Ce S','Ce3 Ce3 *S','2Ce⁴⁺+S²⁻ → 2Ce³⁺+S↓','淡黄色浑浊',{d:10});
A('Ce H2O2','Ce3 Ce3 ^O₂ H H','2Ce⁴⁺+H₂O₂ → 2Ce³⁺+O₂↑+2H⁺','H₂O₂ 这次当还原剂',{d:11},'bubble');
A('Ce Br','Ce3 Ce3 Br2','2Ce⁴⁺+2Br⁻ → 2Ce³⁺+Br₂','溶液变橙色',{d:11},'fire');
A('Ce ^SO₂','Ce3 Ce3 SO4 H H H H','2Ce⁴⁺+SO₂+2H₂O → 2Ce³⁺+SO₄²⁻+4H⁺','黄色褪去',{d:10},'water');
A('Ce cHCl','Ce3 Ce3 ^Cl₂','2Ce⁴⁺+2Cl⁻ → 2Ce³⁺+Cl₂↑','黄绿色气体',{d:10,p:2},'gas');
A('MnO4 S H H','Mn2 *S','2MnO₄⁻+5S²⁻+16H⁺ → 2Mn²⁺+5S↓+8H₂O','紫色褪去，出现浑浊',{d:13});
A('MnO4 ^H₂S H H','Mn2 *S','2MnO₄⁻+5H₂S+6H⁺ → 2Mn²⁺+5S↓+8H₂O','紫色褪去，出现浑浊',{d:13});
A('MnO4 Br H H','Mn2 Br2','2MnO₄⁻+10Br⁻+16H⁺ → 2Mn²⁺+5Br₂+8H₂O','紫红变橙',{d:13},'fire');
A('MnO4 HSO3 H H','Mn2 SO4','2MnO₄⁻+5HSO₃⁻+H⁺ → 2Mn²⁺+5SO₄²⁻+3H₂O','紫色褪去',{d:12},'water');
// 金属置换
for(const[m,mn]of[['Mg','Mg'],['Al','Al']]){const two=m=='Mg';
for(const[k,x,nm]of[['Ni','Ni','镍'],['Co','Co','钴'],['Hg','Hg','汞']])A('*'+m+' '+k,m+' *'+x,two?`Mg+${C[k][0]} → Mg²⁺+${x}`:`2Al+3${C[k][0]} → 2Al³⁺+3${x}`,'析出'+nm,{d:9},'flash')}
A('*Fe Co','Fe2 *Co','Fe+Co²⁺ → Fe²⁺+Co','铁表面析出钴',{d:8},'flash');
A('*Ni H H','Ni ^H₂','Ni+2H⁺ → Ni²⁺+H₂↑','缓慢冒泡',{d:6},'bubble');
A('*Co H H','Co ^H₂','Co+2H⁺ → Co²⁺+H₂↑','缓慢冒泡',{d:6},'bubble');
A('*Zn AuCl4','Zn *Au','3Zn+2[AuCl₄]⁻ → 3Zn²⁺+2Au+8Cl⁻','金又被置换出来了',{h:8,s:6},'flash');
A('*Fe AuCl4','Fe2 *Au','3Fe+2[AuCl₄]⁻ → 3Fe²⁺+2Au+8Cl⁻','金又被置换出来了',{h:8,s:6},'flash');
A('*Cu AuCl4','Cu *Au','3Cu+2[AuCl₄]⁻ → 3Cu²⁺+2Au+8Cl⁻','金又被置换出来了',{h:8,s:6},'flash');
A('*Au ^Cl₂','AuCl4','2Au+3Cl₂+2Cl⁻ → 2[AuCl₄]⁻','加热时氯气也能咬动黄金',{d:14},'fire','HT');
A('*Cs H','Csi ^H₂','2Cs+2H⁺ → 2Cs⁺+H₂↑','铯遇酸更猛烈',{d:16},'boom');
// 电解镀金属
for(const[k,nm]of[['Ni','镍'],['Co','钴'],['Hg','汞']])A(k+' Cl','*'+k+' ^Cl₂',`${C[k][0]}+2Cl⁻ —⚡→ ${k}+Cl₂↑`,'阴极析出'+nm+'，阳极冒黄绿色气体',{d:9},'elec','EL');
const add=RX.splice(m0);
// 需要 H⁺ 的反应排在原有中性反应前面
RX.unshift(...add);
// 中性高锰酸钾与酸溶放末尾
R('MnO4 SO3','','*MnO₂ SO4 OH','2MnO₄⁻+3SO₃²⁻+H₂O → 2MnO₂↓+3SO₄²⁻+2OH⁻',{d:10},'crystal','中性条件下生成棕黑色沉淀');RX.at(-1).heat=0;
const D=(p,back,need,eq,see='酸溶解沉淀')=>{R('*'+p+' '+Array(need).fill('H').join(' '),'',back,eq,{d:6},'bubble',see);RX.at(-1).heat=0};
D('Sr₃(PO₄)₂','Sr Sr Sr',4,'Sr₃(PO₄)₂+4H⁺ → 3Sr²⁺+2H₂PO₄⁻');
D('SrSO₃','Sr ^SO₂',2,'SrSO₃+2H⁺ → Sr²⁺+SO₂↑+H₂O');
D('MnSO₃','Mn2 ^SO₂',2,'MnSO₃+2H⁺ → Mn²⁺+SO₂↑+H₂O');
D('SrSiO₃','Sr *H₂SiO₃',2,'SrSiO₃+2H⁺ → Sr²⁺+H₂SiO₃↓');
D('MnSiO₃','Mn2 *H₂SiO₃',2,'MnSiO₃+2H⁺ → Mn²⁺+H₂SiO₃↓');
D('CoSiO₃','Co *H₂SiO₃',2,'CoSiO₃+2H⁺ → Co²⁺+H₂SiO₃↓');
D('NiSiO₃','Ni *H₂SiO₃',2,'NiSiO₃+2H⁺ → Ni²⁺+H₂SiO₃↓');
D('Mn₃(PO₄)₂','Mn2 Mn2 Mn2',4,'Mn₃(PO₄)₂+4H⁺ → 3Mn²⁺+2H₂PO₄⁻');
D('Co₃(PO₄)₂','Co Co Co',4,'Co₃(PO₄)₂+4H⁺ → 3Co²⁺+2H₂PO₄⁻');
D('Ni₃(PO₄)₂','Ni Ni Ni',4,'Ni₃(PO₄)₂+4H⁺ → 3Ni²⁺+2H₂PO₄⁻');
D('Ce(OH)₃','Ce3',3,'Ce(OH)₃+3H⁺ → Ce³⁺+3H₂O');
D('SrCrO₄','Sr Cr2O7',2,'2SrCrO₄+2H⁺ → 2Sr²⁺+Cr₂O₇²⁻+H₂O','黄色沉淀溶解成橙色');
D('RaCrO₄','Ra Cr2O7',2,'2RaCrO₄+2H⁺ → 2Ra²⁺+Cr₂O₇²⁻+H₂O','沉淀被酸溶开，辐射回来了')})();
