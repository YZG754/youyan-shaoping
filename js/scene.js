// 3D实验台场景（Three.js r128 本地 vendor，离线可用）
const $=id=>document.getElementById(id);
const retro=true;
// 表面粗糙度：按物体坐标生成噪声，扰动颜色和法线
const ROUGH={value:1};
const NOISE=`uniform float uRough;varying vec3 vR;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float grit(vec3 p){return vn(p*22.)*.65+vn(p*55.)*.35;}
`;
function roughen(m){if(m.userData.r||m.map||!(m.isMeshStandardMaterial||m.isMeshPhongMaterial))return;m.userData.r=1;
const clear=m.transparent;
if(m.isMeshStandardMaterial){m.roughness=clear?.55:Math.max(.55,m.roughness);m.metalness*=.35}else{m.shininess=14;m.specular.set(0x333333)}
m.onBeforeCompile=sh=>{sh.uniforms.uRough=ROUGH;
sh.vertexShader='varying vec3 vR;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvR=position;');
sh.fragmentShader=NOISE+sh.fragmentShader
.replace('#include <color_fragment>',`#include <color_fragment>
diffuseColor.rgb*=1.+(grit(vR)-.5)*${clear?'.08':'.2'}*uRough;`)
.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{float h=grit(vR)*${clear?'.003':'.012'}*uRough;vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition),r1=cross(b,normal),r2=cross(normal,a);float d=dot(a,r1);
normal=normalize(abs(d)*normal-sign(d)*(dFdx(h)*r1+dFdy(h)*r2));}`)};
m.customProgramCacheKey=()=>'rough'+clear;m.needsUpdate=true}
const AC={H:'#e8f0f5',O:'#ff5048',Na:'#a66bff',Cl:'#6fe04c',C:'#59636b',Ca:'#b5bd6a',Mg:'#4fd6a0',Fe:'#e88a3c',Mn:'#c660c0',N:'#4f7bff',S:'#ffd93d',K:'#b05cff',Al:'#b9c6d6',Cu:'#ff8f50',Ag:'#dfe7f0',Ba:'#3fbf74',I:'#8a3fd1',Pb:'#7d8496',P:'#ff9a2e',Si:'#c8a878',Br:'#a0381c',Cr:'#8a9aa8',Zn:'#9fb4c8'};
// 3D 实验台
const S=window.THREE&&(()=>{try{
const T=THREE,el=$('stage'),rd=new T.WebGLRenderer({antialias:true,alpha:true});rd.setPixelRatio(Math.min(2,devicePixelRatio));el.append(rd.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,50),world=new T.Group();sc.add(world);cam.position.set(0,4,9.5);cam.lookAt(0,-.7,0);rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;rd.toneMapping=T.ACESFilmicToneMapping;sc.background=new T.Color(0x030306);rd.toneMappingExposure=.85;sc.fog=new T.Fog(0x030306,12,24);
const amb=new T.AmbientLight(0x454a6c,.2);sc.add(amb);const dl=new T.DirectionalLight(0x6a80c8,.2);dl.position.set(3,5,4);sc.add(dl);
const core=new T.PointLight(0x3fe0d0,1.4,9);core.position.y=-.8;sc.add(core);
const lathe=(a,m)=>world.add(new T.Mesh(new T.LatheGeometry(a.map(p=>new T.Vector2(...p)),48),m));
const liqM=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new T.Color(0x3fe0d0)},op:{value:.7}},
 vertexShader:'varying vec3 n,v,q;void main(){q=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-m.xyz;gl_Position=projectionMatrix*m;}',
 fragmentShader:'uniform vec3 c;uniform float op;varying vec3 n,v,q;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float d=clamp((-.5-q.y)/1.05,0.,1.);float top=step(-.502,q.y);vec3 col=c*mix(mix(1.,.62,d)*(1.-.3*f*f),1.12,top)+top*.05;gl_FragColor=vec4(col,op*mix(.9+.25*f,.8,top));}'});liqM.color=liqM.uniforms.c.value;liqM.opacity=.7;liqM.onBeforeRender=()=>{liqM.uniforms.op.value=liqM.opacity};const liqGlow=new T.Color(),liqTo=liqM.color.clone();
lathe([[0,-1.55],[1.42,-1.55],[1.5,-1.38],[1,-.5],[1,-.5],[0,-.5]],liqM);
lathe([[0,-1.62],[1.48,-1.62],[1.62,-1.42],[.48,.65],[.48,1.45],[.64,1.56]],new T.MeshPhongMaterial({color:0xbfe9ff,specular:0xffffff,shininess:160,transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false}));
const ring=(r,w,y,c,o)=>{const m=new T.Mesh(new T.TorusGeometry(r,w,8,80),new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));m.rotation.x=Math.PI/2;m.position.y=y;world.add(m);return m};
ring(.64,.02,1.56,0xcff6ff,.38);ring(1.55,.02,-1.6,0x9fe8ff,.6);
const halo=[ring(2.1,.015,-1.7,0x3fe0d0,.6),ring(2.5,.008,-1.7,0xf1c76b,.5),ring(2.95,.025,-1.7,0x3f8ad0,.25)];
for(let i=0;i<24;i++){const d=new T.Mesh(new T.BoxGeometry(.22,.04,.02),new T.MeshBasicMaterial({color:0x6fd8e8}));const a=i/24*6.283;d.position.set(Math.cos(a)*2.3,Math.sin(a)*2.3,0);d.rotation.z=a;halo[0].add(d)}
const rnd=s=>(Math.random()-.5)*s;
const pts=(n,size,col,f)=>{const a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set(f(),i*3);const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(a,3));const p=new T.Points(geo,new T.PointsMaterial({color:col,size,transparent:true,opacity:.75,blending:T.AdditiveBlending,depthWrite:false}));sc.add(p);return p};
const bub=pts(45,.07,0xe0ffff,()=>[rnd(1.6),-1.5+Math.random(),rnd(1.6)]),dust=pts(220,.035,0x8fd0ff,()=>[rnd(16),rnd(9),rnd(8)-2]);
const ball=new T.SphereGeometry(.23,24,18),mats={};
const atom=n=>new T.Mesh(ball,mats[n]||(mats[n]=new T.MeshPhongMaterial({color:AC[n],emissive:new T.Color(AC[n]).multiplyScalar(.22),shininess:100})));
const mol=k=>{const g=new T.Group(),a=atoms(k);a.forEach((n,i)=>{const m=atom(n);m.position.set((i-(a.length-1)/2)*.3,i%2*.24,0);g.add(m)});return g};
var step,mood;let shown=[],tw=[],kick=0,key='',last=0;
const pre=pts(240,.11,0xffffff,()=>[0,-2,0]);pre.visible=false;pre.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(720),3));pre.material.vertexColors=true;pre.material.blending=T.NormalBlending;let npp=0;
const fit=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;rd.setSize(w,h);cam.aspect=w/h;const land=w>h;cam.fov=land?52:58;cam.position.set(0,land?3.6:4,land?9:9.5);cam.lookAt(0,land?-.25:-.7,0);if(land)cam.clearViewOffset();else{cam.fov=61;cam.setViewOffset(w,h,0,h*.055,w,h)}cam.updateProjectionMatrix()};new ResizeObserver(fit).observe(el);fit();
const fling=(n,a,b,dur,delay,fade)=>{const m=atom(n);m.visible=false;sc.add(m);tw.push({m,a,b,dur,t:-delay,fade})};
const V=(x,y,z)=>new T.Vector3(x,y,z),core0=V(0,-.7,0);
(function loop(now=0){requestAnimationFrame(loop);const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;const s=now/1000;
world.rotation.y=world.userData.still?Math.sin(s*.3)*.22:s*.25;world.rotation.z=Math.sin(s*40)*kick*.09;kick*=.92;core.intensity=1.4+kick*7;
halo.forEach((h,i)=>h.rotation.z=s*(i%2?-.3:.2));dust.rotation.y=s*.02;
const p=bub.geometry.attributes.position;for(let i=0;i<p.count;i++){let y=p.getY(i)+dt*(.5+i%5*.12+kick*3);if(y>-.5)y=-1.5;p.setY(i,y)}p.needsUpdate=true;
shown.forEach((m,i)=>{const side=shown.length<2?1:i?1:-1;m.position.set(side*2.2,.3+Math.sin(s*2+i*3)*.15,0);m.rotation.y=s*1.2+i;m.scale.setScalar(Math.min(1,m.scale.x+dt*5))});
tw=tw.filter(o=>{o.t+=dt;if(o.t<0)return true;const q=Math.min(1,o.t/o.dur),e=1-(1-q)**3;o.m.visible=true;o.m.position.lerpVectors(o.a,o.b,e);o.m.scale.setScalar(o.fade?1-q**3:1);if(q<1)return true;sc.remove(o.m);return false});
if(pre.visible){const a=pre.geometry.attributes.position;for(let i=0;i<a.count;i++){const y=a.getY(i),floor=-1.52+i%9*.025;if(y>floor)a.setY(i,Math.max(floor,y-dt*(.2+i%7*.07)))}a.needsUpdate=true}
if(step){step(dt,now);mood(dt,now)}sc.traverse(o=>o.isMesh&&roughen(o.material));rd.render(sc,cam)})();
// 写实牌桌
halo.forEach(h=>h.visible=false);
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return new T.CanvasTexture(c)};
const std=o=>new T.MeshStandardMaterial(o);
const add=(geo,m,x=0,y=0,z=0,p=sc)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const aniso=rd.capabilities.getMaxAnisotropy();
const sharp=t=>(t.anisotropy=aniso,t);
const rn=(a,b)=>a+Math.random()*(b-a);
const specks=(g,w,h,n,cols,max)=>{for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];g.fillRect(Math.random()*w,Math.random()*h,rn(.5,max),rn(.5,max))}};
const stain=(g,x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'transparent');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
// 木桌：拼板、年轮、木节、划痕、污渍
const wood=sharp(tex(2048,2048,g=>{const pw=256;for(let p=0;p<8;p++){const x=p*pw;g.fillStyle=`hsl(${rn(20,27)},${rn(48,58)}%,${rn(17,24)}%)`;g.fillRect(x,0,pw,2048);
for(let i=0;i<130;i++){const gx=x+rn(0,pw),amp=rn(2,12),ph=rn(0,7);g.strokeStyle=Math.random()<.6?`rgba(30,12,4,${rn(.1,.45)})`:`rgba(190,130,80,${rn(.06,.2)})`;g.lineWidth=rn(.6,3);g.beginPath();for(let y=0;y<=2048;y+=32){const xx=Math.max(x,Math.min(x+pw,gx+Math.sin(y/190+ph)*amp));y?g.lineTo(xx,y):g.moveTo(xx,y)}g.stroke()}
if(Math.random()<.7){const kx=x+rn(50,pw-50),ky=rn(100,1950);for(let r=34;r>2;r-=4){g.strokeStyle=`rgba(25,10,3,${.7-r/70})`;g.lineWidth=2;g.beginPath();g.ellipse(kx,ky,r*.6,r*1.5,0,0,7);g.stroke()}}
g.fillStyle='#0d0603';g.fillRect(x,0,4,2048);g.fillStyle='#ffd9a822';g.fillRect(x+4,0,2,2048)}
for(let i=0;i<260;i++){const x=rn(0,2048),y=rn(0,2048);g.strokeStyle=`rgba(225,180,130,${rn(.05,.25)})`;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+rn(-60,60),y+rn(-20,20));g.stroke()}
for(let i=0;i<30;i++)stain(g,rn(0,2048),rn(0,2048),rn(30,140),'rgba(10,4,0,.35)');specks(g,2048,2048,9000,['#0004','#ffd0a018'],3)}));
// 绒布：纤维、金线法阵
const felt=sharp(tex(2048,2048,g=>{g.fillStyle='#1c4c39';g.fillRect(0,0,2048,2048);
for(let i=0;i<60000;i++){const x=rn(0,2048),y=rn(0,2048),a=rn(0,7);g.strokeStyle=Math.random()<.5?'#b8ffd814':'#00000026';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*7,y+Math.sin(a)*7);g.stroke()}
for(let i=0;i<24;i++)stain(g,rn(200,1850),rn(200,1850),rn(60,200),'rgba(0,0,0,.22)');
g.translate(1024,1024);g.strokeStyle='#d9b566';g.globalAlpha=.75;[980,940,700,684,430].forEach((r,i)=>{g.lineWidth=i%2?3:7;g.beginPath();g.arc(0,0,r,0,7);g.stroke()});
g.lineWidth=4;for(let k=0;k<2;k++){g.beginPath();for(let i=0;i<=3;i++){const a=i/3*6.2832+k*3.1416-1.5708;g[i?'lineTo':'moveTo'](Math.cos(a)*684,Math.sin(a)*684)}g.stroke()}
g.fillStyle='#e8c87a';g.font='52px Georgia,serif';g.textAlign='center';g.textBaseline='middle';const sym='☉☽☿♀♂♃♄△▽';for(let i=0;i<36;i++){g.save();g.rotate(i/36*6.2832);g.fillText(sym[i%sym.length],0,-820);g.restore()}
g.setLineDash([22,14]);g.lineWidth=4;g.beginPath();g.arc(0,0,1000,0,7);g.stroke()}));
// 织物纹理
const weave=sharp(tex(256,256,g=>{g.fillStyle='#808080';g.fillRect(0,0,256,256);for(let i=0;i<256;i+=4){g.fillStyle='#b0b0b0';g.fillRect(i,0,2,256);g.fillStyle='#50505088';g.fillRect(0,i,256,2)}specks(g,256,256,2000,['#fff5','#0005'],3)}));weave.wrapS=weave.wrapT=1000;weave.repeat.set(8,6);
// 石墙
const stone=sharp(tex(2048,1024,g=>{g.fillStyle='#07070a';g.fillRect(0,0,2048,1024);for(let r=0;r<8;r++)for(let c=-1;c<9;c++){const x=c*256+(r%2)*128,y=r*128;g.fillStyle=`hsl(${rn(220,250)},${rn(6,12)}%,${rn(14,23)}%)`;g.fillRect(x+4,y+4,248,120);g.fillStyle='#ffffff14';g.fillRect(x+4,y+4,248,3);g.fillStyle='#00000066';g.fillRect(x+4,y+118,248,6);
for(let i=0;i<5;i++)stain(g,x+rn(20,230),y+rn(20,100),rn(15,60),Math.random()<.3?'rgba(60,90,40,.25)':'rgba(0,0,0,.35)')}specks(g,2048,1024,16000,['#0006','#ffffff12'],4)}));
const wallTex=stone.clone();wallTex.wrapS=1000;wallTex.repeat.set(3,1);wallTex.needsUpdate=true;
add(new T.PlaneGeometry(48,14),std({map:wallTex,bumpMap:wallTex,bumpScale:.12,roughness:.95}),0,2,-8.8);
add(new T.BoxGeometry(9,.3,8),std({map:wood,bumpMap:wood,bumpScale:.02,roughness:.5,metalness:.08}),0,-1.84,-.6);
// 桌下：围板、抽屉、横梁、车木桌腿、脚踏杆、地面
const woodDark=std({map:wood,bumpMap:wood,bumpScale:.02,color:0x8f7460,roughness:.62,metalness:.05});
const woodTrim=std({map:wood,color:0xc79a68,roughness:.48,metalness:.08});
const brass=std({color:0xb8913f,metalness:.85,roughness:.32});
add(new T.BoxGeometry(8.2,.58,.18),woodDark,0,-2.28,3.02);
add(new T.BoxGeometry(8.2,.58,.18),woodDark,0,-2.28,-4.22);
add(new T.BoxGeometry(.18,.58,7.2),woodDark,-4.08,-2.28,-.6);
add(new T.BoxGeometry(.18,.58,7.2),woodDark,4.08,-2.28,-.6);
add(new T.BoxGeometry(8.35,.09,.26),woodTrim,0,-2.6,3.02);
add(new T.BoxGeometry(.26,.09,7.35),woodTrim,-4.08,-2.6,-.6);
add(new T.BoxGeometry(.26,.09,7.35),woodTrim,4.08,-2.6,-.6);
add(new T.BoxGeometry(7.6,.16,.5),woodDark,0,-2.08,1.4);
add(new T.BoxGeometry(7.6,.16,.5),woodDark,0,-2.08,-2.6);
// 正面抽屉：面板、内框、黄铜拉手与锁孔
add(new T.BoxGeometry(2.5,.44,.07),woodTrim,0,-2.28,3.14);
add(new T.BoxGeometry(2.24,.3,.04),woodDark,0,-2.28,3.18);
add(new T.SphereGeometry(.075,16,12),brass,0,-2.28,3.26);
add(new T.CylinderGeometry(.035,.035,.12,12),brass,0,-2.28,3.2).rotation.x=1.5708;
add(new T.CylinderGeometry(.028,.028,.03,12),std({color:0x140c06,roughness:.6}),0,-2.42,3.21).rotation.x=1.5708;
[-2.75,2.75].forEach(x=>{add(new T.BoxGeometry(1.9,.36,.05),woodDark,x,-2.28,3.13);add(new T.BoxGeometry(1.66,.22,.03),woodTrim,x,-2.28,3.16)});
for(let i=0;i<11;i++)add(new T.SphereGeometry(.032,10,8),brass,-3.6+i*.72,-2.6,3.17);
// 四条车木腿：方柱头、收腰、鼓肚、球脚、黄铜脚环
const legProfile=[[0,0],[.3,0],[.33,.07],[.19,.17],[.16,.48],[.25,.82],[.18,1.18],[.15,1.66],[.24,1.98],[.27,2.28],[0,2.28]].map(q=>new T.Vector2(...q));
[[-3.85,2.75],[3.85,2.75],[-3.85,-3.95],[3.85,-3.95]].forEach(([x,z])=>{
add(new T.LatheGeometry(legProfile,24),woodDark,x,-4.3,z);
add(new T.BoxGeometry(.58,.62,.58),woodDark,x,-2.3,z);
add(new T.TorusGeometry(.29,.035,10,28),brass,x,-4.22,z).rotation.x=1.5708;
add(new T.SphereGeometry(.2,18,12),woodTrim,x,-4.34,z).scale.y=.62;});
// 侧撑与正面黄铜脚踏杆
add(new T.BoxGeometry(.14,.18,6.5),woodDark,-3.85,-3.92,-.6);
add(new T.BoxGeometry(.14,.18,6.5),woodDark,3.85,-3.92,-.6);
add(new T.BoxGeometry(7.5,.16,.14),woodDark,0,-3.92,-3.95);
add(new T.CylinderGeometry(.045,.045,7.5,14),brass,0,-3.82,2.75).rotation.z=1.5708;
const underGlow=new T.PointLight(0xffb36b,.55,8);underGlow.position.set(0,-3.1,4.6);sc.add(underGlow);
const floorTex=wood.clone();floorTex.wrapS=floorTex.wrapT=1000;floorTex.repeat.set(3,2);floorTex.needsUpdate=true;
floorTex.repeat.set(6,3);
add(new T.PlaneGeometry(48,20),std({map:floorTex,bumpMap:floorTex,bumpScale:.03,color:0x6e5a4c,roughness:.8}),0,-4.42,-1).rotation.x=-1.5708;
// 两侧药剂架：横屏填满左右，不再漏黑边
const shelfL=[];
 [-8.4,8.4].forEach(sx=>{const g=new T.Group();g.position.set(sx,-4.42,-3.6);g.rotation.y=sx<0?.42:-.42;sc.add(g);
add(new T.BoxGeometry(3,6.4,.18),woodTrim,0,3.2,-.3,g);
[-1.45,1.45].forEach(x=>add(new T.BoxGeometry(.16,6.4,.7),woodTrim,x,3.2,0,g));
const sl=new T.PointLight(0xffb060,.5,7,1.6);sl.position.set(0,4.6,1.6);g.add(sl);shelfL.push(sl);
[0.15,1.75,3.35,4.95,6.35].forEach(y=>add(new T.BoxGeometry(3,.14,.75),woodTrim,0,y,0,g));
const cols=[0x2f8cff,0xa033c8,0x48c878,0xe2b23a,0xe8603c,0x3fe0d0];
for(let sh=0;sh<4;sh++)for(let i=0;i<5;i++){const h=.55+((sh*5+i)%3)*.22,c=cols[(sh*5+i)%6];
add(new T.LatheGeometry([[0,0],[.17,0],[.18,.05],[.18,h*.68],[.07,h*.85],[.07,h]].map(p=>new T.Vector2(...p)),18),std({color:new T.Color(c).multiplyScalar(.45),roughness:.18,metalness:.25}),-1.15+i*.58,.07+sh*1.6,0,g);
add(new T.CylinderGeometry(.07,.07,.18,10),woodTrim,-1.15+i*.58,.12+sh*1.6+h,0,g)}});
add(new T.CircleGeometry(2.7,128),std({map:felt,bumpMap:felt,bumpScale:.008,roughness:.92}),0,-1.68,-.4).rotation.x=-1.5708;
add(new T.TorusGeometry(2.72,.06,20,160),std({color:0xb8913f,metalness:.85,roughness:.32}),0,-1.67,-.4).rotation.x=-1.5708;
for(let i=0;i<36;i++){const a=i/36*6.2832;add(new T.SphereGeometry(.035,12,8),std({color:0xf0d488,metalness:.9,roughness:.25}),Math.cos(a)*2.72,-1.61,-.4+Math.sin(a)*2.72)}
const spot=new T.SpotLight(0xffd39a,2.3,20,.66,.6,1.2);spot.position.set(0,4,-.3);spot.target.position.set(0,-1.7,-.4);spot.castShadow=true;spot.shadow.mapSize.set(1024,1024);spot.shadow.bias=-.0005;sc.add(spot,spot.target);
add(new T.ConeGeometry(.75,.5,32,1,true),std({color:0x1d3b32,metalness:.7,roughness:.35,side:2}),0,4.25,-.8).castShadow=false;
add(new T.SphereGeometry(.17,16,12),new T.MeshBasicMaterial({color:0xfff0c8}),0,4.02,-.8).castShadow=false;
const beam=add(new T.ConeGeometry(2.8,4.9,40,1,true),new T.MeshBasicMaterial({color:0xffcf8a,transparent:true,opacity:.04,blending:2,depthWrite:false}),0,.75,-.7);beam.castShadow=beam.receiveShadow=false;
world.traverse(o=>{if(o.isMesh&&o.material.type=='MeshPhongMaterial')o.castShadow=o.material.opacity>.5});
// 试剂瓶
const glass=std({color:0xcfe8ff,transparent:true,opacity:.24,roughness:.05,metalness:.3,depthWrite:false,side:2});
[[-2.3,-1,'#2f8cff','CuSO₄',1.3],[2.3,-.9,'#a033c8','KMnO₄',1.2],[-1.7,-2.3,'#d8e8ee','HCl',1.6],[1.8,-2.2,'#e2b23a','FeCl₃',1.45],[-2.9,.7,'#48c878','FeSO₄',1],[2.95,.8,'#e8603c','Br₂',1.05]].forEach(([x,z,c,l,h])=>{const g=new T.Group();g.position.set(x,-1.68,z);sc.add(g);
add(new T.CylinderGeometry(.31,.31,h*.5,24),std({color:c,roughness:.15,emissive:c,emissiveIntensity:.04}),0,h*.26,0,g);
add(new T.LatheGeometry([[0,0],[.34,0],[.36,.06],[.36,.72*h],[.13,.9*h],[.13,1.1*h]].map(p=>new T.Vector2(...p)),28),glass,0,0,0,g).castShadow=false;
add(new T.CylinderGeometry(.15,.12,.14,16),std({map:sharp(tex(256,256,k=>{k.fillStyle='#a5794a';k.fillRect(0,0,256,256);specks(k,256,256,2600,['#5a3a1c','#d2a871','#7a5430'],9)})),roughness:.95}),0,1.13*h,0,g);
add(new T.CylinderGeometry(.368,.368,.34,48,1,true,-.85,1.7),std({map:sharp(tex(1024,384,k=>{const q=k.createLinearGradient(0,0,0,384);q.addColorStop(0,'#f3e7c6');q.addColorStop(1,'#d6c293');k.fillStyle=q;k.fillRect(0,0,1024,384);
for(let i=0;i<14;i++)stain(k,rn(0,1024),rn(0,384),rn(20,120),'rgba(120,80,30,.28)');specks(k,1024,384,2500,['#6b4a2244','#fff6'],4);
k.strokeStyle='#4a3218';k.lineWidth=10;k.strokeRect(24,24,976,336);k.lineWidth=3;k.strokeRect(46,46,932,292);
k.fillStyle='#24170c';k.textAlign='center';k.textBaseline='middle';k.font='bold 170px Georgia,serif';k.fillText(l,512,180);k.font='44px Georgia,serif';k.fillText('✦  REAGENT  ✦',512,300)})),roughness:.75}),0,.42*h,0,g)});
// 对手：精细模型——高分段曲面、斗篷褶皱、兜帽滚边、弯曲手臂、手指、织纹布料
const opp=new T.Group();opp.position.z=-5;sc.add(opp);
const clothTex=sharp(tex(512,512,g=>{const q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,'#39435c');q.addColorStop(.55,'#262e42');q.addColorStop(1,'#161b29');g.fillStyle=q;g.fillRect(0,0,512,512);
for(let i=0;i<9000;i++){g.fillStyle=Math.random()<.5?'#ffffff10':'#00000018';g.fillRect(rn(0,512),rn(0,512),2,1)}
for(let x=0;x<512;x+=4){g.fillStyle='#00000012';g.fillRect(x,0,1,512)}}));
const cloth=std({map:clothTex,roughness:.92,side:2,bumpMap:weave,bumpScale:.012});
const clothDark=std({color:0x1a2030,roughness:.95,side:2});
const skin=std({color:0x7a5540,roughness:.72});
const trim=std({color:0x8a6a2e,metalness:.65,roughness:.42});
// 斗篷主体：64 分段车削 + 正弦褶皱位移，下摆波浪边
const cloakGeo=new T.LatheGeometry([[0,-2.42],[1.62,-2.42],[1.58,-1.7],[1.44,-.8],[1.3,0],[1.22,.55],[1.02,.95],[.62,1.22],[.3,1.34],[0,1.38]].map(q=>new T.Vector2(...q)),72);
{const pa=cloakGeo.attributes.position;for(let i=0;i<pa.count;i++){const x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i);
const ang=Math.atan2(z,x),r=Math.hypot(x,z);if(r<.05)continue;
const fold=Math.sin(ang*9+1.3)*.045*Math.max(0,1-(y+2.42)/3.4)+Math.sin(ang*17)*.016*Math.max(0,1-(y+2.42)/2.6);
const nr=r+fold;pa.setX(i,Math.cos(ang)*nr);pa.setZ(i,Math.sin(ang)*nr*.62);
if(y<-2.3)pa.setY(i,y+Math.sin(ang*9+1.3)*.05)}cloakGeo.computeVertexNormals()}
add(cloakGeo,cloth,0,0,0,opp);
// 肩部与领口
add(new T.SphereGeometry(1.02,48,32),cloth,0,.92,0,opp).scale.set(1.18,.62,.66);
add(new T.TorusGeometry(.52,.09,20,48),clothDark,0,1.34,.06,opp).rotation.x=1.25;
// 兜帽：高分段球面 + 滚边圆环 + 深邃面部
add(new T.SphereGeometry(.56,48,32),new T.MeshBasicMaterial({color:0x030304}),0,1.82,.02,opp);
const hood=add(new T.SphereGeometry(.8,64,44,0,6.283,0,2.1),cloth,0,1.92,-.1,opp);hood.rotation.x=-.82;hood.scale.set(1,1.06,1);
const hoodRim=add(new T.TorusGeometry(.58,.055,20,64),trim,0,1.86,.34,opp);hoodRim.rotation.x=.32;hoodRim.scale.set(1,1.12,1);
// 胸前吊坠
add(new T.OctahedronGeometry(.11),std({color:0x7a1020,emissive:0xa01828,emissiveIntensity:.7,roughness:.25,metalness:.3}),0,.72,.72,opp);
// 手臂：曲线管（肩→肘→腕）+ 袖口 + 带手指的手
const V3=a=>new T.Vector3(...a);
[-1,1].forEach(sd=>{
const curve=new T.CatmullRomCurve3([V3([sd*1.12,.78,.05]),V3([sd*1.62,.1,.42]),V3([sd*1.5,-.55,.95]),V3([sd*.78,-.38,1.55])]);
add(new T.TubeGeometry(curve,40,.3,20),cloth,0,0,0,opp);
add(new T.SphereGeometry(.34,28,20),cloth,sd*1.55,-.5,.9,opp);
const cuff=add(new T.TorusGeometry(.24,.07,16,36),trim,sd*.72,-.36,1.6,opp);cuff.rotation.set(.5,sd*.7,0);
const hand=new T.Group();hand.position.set(sd*.58,-.3,1.78);hand.rotation.set(-.4,sd*-.35,sd*.2);opp.add(hand);
add(new T.SphereGeometry(.2,28,20),skin,0,0,0,hand).scale.set(.92,1.18,.55);
for(let f=0;f<4;f++){const fx=(f-1.5)*.095,fl=.3-Math.abs(f-1.5)*.045;
const fg=add(new T.CylinderGeometry(.032,.04,fl,12),skin,fx,.24,0,hand);fg.rotation.x=-.55;fg.position.z=.05;
add(new T.SphereGeometry(.034,12,10),skin,fx,.24+fl*.42,.05+fl*.48,hand)}
const th=add(new T.CylinderGeometry(.036,.044,.24,12),skin,sd*-.19,.02,.04,hand);th.rotation.z=sd*.8;th.rotation.x=-.4});
const back=std({map:sharp(tex(512,768,g=>{const q=g.createRadialGradient(256,384,40,256,384,460);q.addColorStop(0,'#7c2230');q.addColorStop(1,'#35090f');g.fillStyle=q;g.fillRect(0,0,512,768);
g.strokeStyle='#e0bd72';[[18,10],[38,3],[52,3]].forEach(([m,w])=>{g.lineWidth=w;g.strokeRect(m,m,512-m*2,768-m*2)});g.translate(256,384);g.lineWidth=3;
for(let i=0;i<24;i++){g.rotate(6.2832/24);g.beginPath();g.ellipse(0,-105,26,95,0,0,7);g.stroke()}[60,200,212].forEach(r=>{g.beginPath();g.arc(0,0,r,0,7);g.stroke()});
g.fillStyle='#e0bd72';g.font='90px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText('☿',0,4);g.setTransform(1,0,0,1,0,0);specks(g,512,768,3000,['#0005','#ffd9a020'],3)})),roughness:.5,side:2});
const fan=new T.Group();fan.position.set(0,-.55,1.85);opp.add(fan);
const eyeM=new T.MeshBasicMaterial({color:0xff2a1a,fog:false});
const eyes=[-1,1].map(k=>{const e=new T.Mesh(new T.SphereGeometry(.055,12,8),eyeM);e.position.set(k*.19,1.85,.57);opp.add(e);return e});
const rim=new T.PointLight(0xa01018,1.6,9);rim.position.set(0,1.5,-6.6);sc.add(rim);
const under=new T.PointLight(0x2a8a50,.8,6);under.position.set(0,-.6,-3.4);sc.add(under);
// 反应特效
const soft=tex(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.4,'#fff8');q.addColorStop(1,'#fff0');g.fillStyle=q;g.fillRect(0,0,64,64)});
let parts=[],lamp=1;
const R2=v=>(Math.random()-.5)*v;
function puff(n,cols,o){for(let i=0;i<n;i++){const m=new T.Sprite(new T.SpriteMaterial({map:soft,color:cols[i%cols.length],transparent:true,depthWrite:false,blending:o.solid?T.NormalBlending:T.AdditiveBlending}));
const a=Math.random()*6.283,r=(o.r||.3)*Math.random(),v=o.out*(.4+Math.random());
m.position.set(Math.cos(a)*r,(o.y??.9)+R2(.3),Math.sin(a)*r);m.scale.setScalar(.001);sc.add(m);
parts.push({m,v:V(Math.cos(a)*v,o.up*(.5+Math.random()),Math.sin(a)*v),g:o.g||0,t:-Math.random()*(o.delay||0),life:o.life*(.7+Math.random()*.6),s:o.s*(.6+Math.random()*.8),grow:o.grow||0,a:o.a||1,floor:o.floor})}}
function shock(c,size){const m=new T.Mesh(new T.RingGeometry(.9,1,64),new T.MeshBasicMaterial({color:c,transparent:true,blending:T.AdditiveBlending,side:2,depthWrite:false}));m.rotation.x=-1.5708;m.position.y=-1.55;sc.add(m);parts.push({m,v:V(0,0,0),g:0,t:0,life:.8,s:.4,grow:size,a:1,ring:1})}
function spikes(c){for(let i=0;i<14;i++){const m=new T.Mesh(new T.ConeGeometry(.12,.5+Math.random()*.8,5),new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.35,roughness:.3,transparent:true}));const a=i/14*6.283,r=1.5+Math.random()*.5;m.position.set(Math.cos(a)*r,-1.4,Math.sin(a)*r);m.rotation.set(Math.sin(a)*.45,0,-Math.cos(a)*.45);m.scale.setScalar(.001);sc.add(m);parts.push({m,v:V(0,0,0),g:0,t:-i*.03,life:2.2,s:1,grow:0,a:1,spike:1})}}
function bolt(c){for(let k=0;k<5;k++){let p=V(0,.9,0);const pts2=[p],end=V(R2(6),R2(3)+1,R2(3));for(let i=1;i<=8;i++)pts2.push(p.clone().lerp(end,i/8).add(V(R2(.5),R2(.5),R2(.4))));const m=new T.Line(new T.BufferGeometry().setFromPoints(pts2),new T.LineBasicMaterial({color:c,transparent:true,blending:T.AdditiveBlending}));sc.add(m);parts.push({m,v:V(0,0,0),g:0,t:-k*.07,life:.35,s:1,grow:0,a:1,line:1})}}
const fxm={
elec(){const m=std({color:0x777c88,metalness:.9,roughness:.3});[-.5,.5].forEach((x,i)=>{const r=new T.Mesh(new T.CylinderGeometry(.06,.06,2.6,10),m);r.position.set(x,.1,0);sc.add(r);parts.push({m:r,v:V(0,0,0),g:0,t:0,life:2.4,s:1,a:1,spike:1});m.transparent=true});
for(let k=0;k<3;k++)setTimeout(()=>bolt(0x8fd8ff),k*300);puff(50,[0xbfe8ff],{out:.15,up:1.3,life:1.5,s:.13,delay:1.2,r:.6,y:-1})},
thermite(){shock(0xffe0a0,9);puff(160,[0xffffff,0xffd060,0xff6a10],{out:3.5,up:4,g:-7,life:1.5,s:.16,delay:.9,floor:1});puff(10,[0xffb050],{out:.3,up:.4,life:1.2,s:.9,y:.2,a:.45})},
ice(){spikes(0xcfefff);puff(90,[0xffffff,0xa8e0ff],{out:1.8,up:.2,g:-.5,life:2.6,s:.1,delay:.8,y:1.6,r:1.6});shock(0xa0e0ff,4)},
steam(){puff(60,[0xbfd0dd,0x8898a8],{out:.5,up:1.8,life:2.4,s:.5,grow:2,delay:1,a:.3,solid:1,r:.8,y:.4})},
boom(){shock(0xffa040,7);puff(90,[0xffd070,0xff6a20,0xff2a10],{out:4,up:2,g:-3,life:.9,s:.55});puff(30,[0x222022,0x3a3432],{out:1.2,up:1.5,life:2.2,s:.9,grow:1.4,solid:1,a:.75,delay:.3})},
fire(){puff(110,[0xffc040,0xff5a10,0xd01808],{out:.35,up:2.4,life:1,s:.5,delay:1,r:.8,y:.6});puff(30,[0xffe0a0],{out:1,up:3,g:-1,life:1.6,s:.09,delay:1})},
water(){puff(110,[0x50b8ff,0xa8e8ff,0x2870e0],{out:1.8,up:3.8,g:-8,life:1.1,s:.2,floor:1});shock(0x50b8ff,4.5);setTimeout(()=>shock(0x80d0ff,3.5),250)},
bubble(){puff(90,[0x9fffe0,0xd8fff4,0x40c8b0],{out:.5,up:1.6,life:1.7,s:.17,delay:1,r:.6,y:.8});shock(0x60e8c0,3)},
flash(){bolt(0xd8e8ff);shock(0xffffff,8);puff(60,[0xffffff,0xbcd4ff,0xfff0c0],{out:5,up:1,life:.6,s:.35})},
gas(c){puff(70,c?[c]:[0x8fbf20,0x4f7f18,0xc0d850],{out:1.5,up:.1,life:2.8,s:1,grow:1.6,delay:.8,a:.3,y:-.6,r:1.6,solid:1})},
crystal(c){spikes(c||0xb8a0ff);puff(50,[c||0xc7a6ff,0xffffff],{out:1.6,up:1.6,g:-2.5,life:1.4,s:.14})}};
step=function(dt,now){const f=Math.random(),gutter=now%13000>12100;lamp+=((gutter?.2+Math.random()*.25:f<.015?.15:1)-lamp)*.3;spot.intensity=1.8*lamp*(1+Math.sin(now*.011)*.04);
eyes.forEach(e=>e.scale.y=now%4200<120?.1:1);rim.intensity=1.3+Math.sin(now*.0017)*.5;
parts=parts.filter(p=>{p.t+=dt;if(p.t<0){p.m.visible=false;return true}p.m.visible=true;const q=p.t/p.life;if(q>=1){sc.remove(p.m);if(!p.m.isSprite)p.m.geometry.dispose();p.m.material.dispose();return false}
p.v.y+=p.g*dt;p.m.position.addScaledVector(p.v,dt);if(p.floor&&p.m.position.y<-1.55){p.m.position.y=-1.55;p.v.set(0,0,0)}
if(p.ring){p.m.scale.setScalar(.4+p.grow*(1-(1-q)**3))}else if(p.spike){p.m.scale.setScalar(Math.min(1,p.t*5))}else if(p.m.isSprite)p.m.scale.setScalar(p.s*(1+p.grow*q)*Math.min(1,.2+p.t*8));
p.m.material.opacity=p.a*(p.line?(Math.random()<.3?0:1-q):Math.min(1,(1-q)*2));return true})};
const wax=std({color:0x54483a,roughness:.95});
const candles=[[-1.05,-2.55,.75],[1.15,-2.6,.55],[-2.15,.25,.5],[2.15,.35,.65]].map(([x,z,h],i)=>{const y=-1.68;
add(new T.CylinderGeometry(.11,.13,h,24),wax,x,y+h/2,z);
for(let k=0;k<6;k++){const a=k*1.7+i;add(new T.SphereGeometry(.035,8,8),wax,x+Math.cos(a)*.11,y+h-rnd(.08)-.08,z+Math.sin(a)*.11).scale.y=2.6}
const f=new T.Sprite(new T.SpriteMaterial({map:soft,color:0xffa030,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));f.position.set(x,y+h+.14,z);sc.add(f);
const halo2=new T.Sprite(f.material.clone());halo2.material.opacity=.11;halo2.position.copy(f.position);halo2.scale.setScalar(.85);sc.add(halo2);
const l=i<3?new T.PointLight(0xff8a2a,.42,3.2,1.8):null;if(l){l.position.set(x,y+h+.3,z);sc.add(l)}return{f,halo2,l,p:i*2.3}});
const bone=std({color:0xbfb496,roughness:.7}),hole=new T.MeshBasicMaterial({color:0x050302});
const skull=new T.Group();skull.position.set(1.05,-1.42,-1.85);skull.rotation.y=-.35;sc.add(skull);
add(new T.SphereGeometry(.25,32,24),bone,0,.06,0,skull).scale.set(1,.95,1.05);add(new T.BoxGeometry(.24,.13,.2),bone,0,-.17,.08,skull);
[-1,1].forEach(k=>add(new T.SphereGeometry(.068,16,12),hole,k*.09,.03,.22,skull));add(new T.ConeGeometry(.03,.07,3),hole,0,-.07,.25,skull);
for(let k=-2;k<=2;k++)add(new T.BoxGeometry(.012,.07,.01),hole,k*.04,-.18,.182,skull);
const iron=std({color:0x3a3a40,metalness:.85,roughness:.45});
[-8.8,-6.2,-2.2,-1.65,1.75,2.35,6.2,8.8].forEach((x,i)=>{for(let k=0;k<22-i%2*6;k++){const m=add(new T.TorusGeometry(.09,.022,8,16),iron,x,4.6-k*.14,-4-i%2);m.rotation.y=k%2*1.5708;m.scale.y=1.35}});
const mists=Array.from({length:16},(_,i)=>{const m=new T.Sprite(new T.SpriteMaterial({map:soft,color:i%3?0x44506a:0x3a5a48,transparent:true,opacity:.1,depthWrite:false}));m.position.set(rnd(19),-1.5+Math.random()*.5,-6+Math.random()*7);m.scale.set(2.6+Math.random()*2,.9,1);m.userData.v=.08+Math.random()*.18;sc.add(m);return m});
let nextBolt=7000,boltT=0;
mood=function(dt,now){const s2=now/1000;
candles.forEach(c=>{const k=1+Math.sin(s2*13+c.p)*.08+Math.sin(s2*31+c.p*3)*.06+(Math.random()<.03?-.25:0);const d=Math.max(.12,lamp*lamp);c.f.scale.set(.11*k*d,.27*k*d,1);c.f.material.opacity=.75*d;c.halo2.scale.setScalar(.55*k);c.halo2.material.opacity=.06*d;if(c.l)c.l.intensity=.3*k*d});amb.intensity=.2*(.35+.65*lamp);core.intensity*=.45+.55*lamp;
shelfL.forEach((l,i)=>l.intensity=(.34+Math.sin(s2*7+i*3)*.03)*lamp);
 mists.forEach(m=>{m.position.x+=m.userData.v*dt;if(m.position.x>10)m.position.x=-10});
spot.position.x=Math.sin(s2*.8)*.55;spot.target.position.x=-Math.sin(s2*.8)*.35;
if(now>nextBolt){boltT=.5;nextBolt=now+9000+Math.random()*12000;if(typeof thunder=="function")thunder()}
boltT=Math.max(0,boltT-dt);const f=boltT>0&&(boltT>.38||boltT<.24&&boltT>.12)?1:0;dl.intensity=.2+f*2.4;sc.background.setHex(f?0x1a2138:0x030306)};
// 打出的牌
let laid=[],lean=0;
const face=k=>sharp(tex(512,736,g=>{g.fillStyle='#ece0c0';g.fillRect(0,0,512,736);for(let i=0;i<16;i++)stain(g,rn(0,512),rn(0,736),rn(30,150),'rgba(130,90,40,.25)');specks(g,512,736,3500,['#6b4a2240','#fff7'],3);
g.strokeStyle=`hsl(${C[k][2]},55%,30%)`;g.lineWidth=26;g.strokeRect(22,22,468,692);g.strokeStyle='#8a6a2e';g.lineWidth=5;g.strokeRect(48,48,416,640);g.beginPath();g.arc(256,280,170,0,7);g.stroke();
g.fillStyle='#231a12';g.textAlign='center';g.textBaseline='middle';g.font='bold 130px Georgia';g.fillText(C[k][0],256,285);g.font='72px sans-serif';g.fillText(C[k][1],256,560)}));
(function anim(t=0){requestAnimationFrame(anim);lean*=.96;opp.position.z=-5+lean;opp.scale.y=1+Math.sin(t/900)*.008;laid.forEach(m=>m.position.y+=(-1.595+m.position.x*.004-m.position.y)*.14)})();
const X={liquid(c,cols){liqTo.set(c).multiplyScalar(.78);liqGlow.set(c);core.color.set(c);const p=pre.geometry.attributes.position,q=pre.geometry.attributes.color,k=new T.Color();pre.visible=cols.length>0;for(let i=0;i<p.count;i++){if(cols.length){k.set(cols[i%cols.length]);q.setXYZ(i,k.r,k.g,k.b)}if(cols.length>npp||!cols.length)p.setXYZ(i,rnd(1.8),-.6-Math.random()*.8,rnd(1.8))}npp=cols.length;p.needsUpdate=q.needsUpdate=true},res(r){rd.setPixelRatio(r)},at(x,y,z){const v=V(x,y,z).project(cam),r=rd.domElement.getBoundingClientRect();return[r.x+(v.x+1)/2*r.width,r.y+(1-v.y)/2*r.height]},
foe(n){if(fan.children.length==n)return;while(fan.children.length)fan.remove(fan.children[0]);for(let i=0;i<n;i++){const p=new T.Group();p.rotation.z=-(i-(n-1)/2)*.17;p.position.z=i*.012;fan.add(p);add(new T.PlaneGeometry(.5,.75),back,0,.45,0,p)}},
lay(keys,mine){laid.forEach(m=>sc.remove(m));if(!mine)lean=.6;laid=keys.map((k,i)=>{const m=add(new T.PlaneGeometry(.75,1.08),std({map:face(k),roughness:.7}),(i-(keys.length-1)/2)*.7,.8,mine?1.8:-2);m.scale.setScalar(.75);m.material.polygonOffset=true;m.material.polygonOffsetFactor=-4;m.rotation.set(-1.5708,0,rnd(.25));return m})}};
const liq=world.children.find(o=>o.material===liqM),sed=[],base=X.liquid;
// 沉淀三态、瓶壁水雾与金属镜面
let names=[],hot=0,steamed=0,fog=0;const bits=[],wallR=y=>{for(let i=2;i<prof.length;i++){const[a,b]=prof[i-1],[c,d]=prof[i];if(y<=d)return a+(c-a)*Math.max(0,(y-b)/(d-b||1))-.05}return prof.at(-1)[0]-.05};
 let prof=[[0,-1.62],[1.48,-1.62],[1.62,-1.42],[.48,.65],[.48,1.45],[.64,1.56]];
X.solids=(p,t)=>{names=[...p];hot=t};
const part=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);world.add(o);return o};
const haze=(c,o)=>new T.MeshStandardMaterial({color:c,transparent:true,opacity:o,roughness:.9,depthWrite:false,emissive:c,emissiveIntensity:.18});
const disc=stops=>tex(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,31);stops.forEach(([o,c])=>q.addColorStop(o,c));g.fillStyle=q;g.fillRect(0,0,64,64)});
 const grain=disc([[0,'#fff'],[.65,'#fff'],[1,'#fff0']]),bead=disc([[0,'#fff1'],[.6,'#fff2'],[.85,'#fffd'],[1,'#fff0']]);
 Object.assign(bub.material,{map:bead,size:.11,transparent:true,depthWrite:false});Object.assign(pre.material,{map:grain,size:.07,transparent:true,depthWrite:false});bub.material.needsUpdate=pre.material.needsUpdate=true;
 const clear=()=>bits.splice(0).forEach(b=>{b.o.parent.remove(b.o);b.o.geometry.dispose();b.o.material.dispose()});
 const inner=new T.Group();world.add(inner);
let seen=[];
 const colOf={};
 const settle=(n,col,i,old)=>{colOf[n]=col;const floc=/\(OH\)/.test(n),curd=/^Ag(Cl|Br|I)/.test(n),
 N=floc?110:curd?170:320,size=floc?.17:curd?.085:.042,speed=floc?.09:curd?.3:.17,
 x0=Math.cos(i*2.4)*Math.min(i,2)*.16,z0=Math.sin(i*2.4)*Math.min(i,2)*.16,a=new Float32Array(N*3),tint=new Float32Array(N*3),p=[],k=new T.Color();
 let c=[0,0,0];for(let j=0;j<N;j++){const r=Math.random()**.7*.8,q=Math.random()*6.283,to=-1.53+(1-r/.8)**1.6*.36+Math.random()*.05;
 if(j%9==0)c=[rnd(1.3),-.6-Math.random()*.7,rnd(1.3)];
 const from=curd||floc?[c[0]+rnd(.22),c[1]+rnd(.18),c[2]+rnd(.22)]:[rnd(1.5),-.55-Math.random()*.85,rnd(1.5)];
 const end=[x0+Math.cos(q)*r,to,z0+Math.sin(q)*r];a.set(old?end:from,j*3);
 p.push({end,from,v:speed*(.5+Math.random()),ph:Math.random()*6.283});k.set(col).multiplyScalar(.75+Math.random()*.35);tint.set([k.r,k.g,k.b],j*3)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(a,3));geo.setAttribute('color',new T.BufferAttribute(tint,3));
 const o=new T.Points(geo,new T.PointsMaterial({map:floc?soft:grain,size,vertexColors:true,transparent:true,opacity:floc?.6:.95,depthWrite:false}));o.renderOrder=3;world.add(o);bits.push({o,p,age:old?99:0,floc});
 const m=new T.Mesh(new T.SphereGeometry(.52,32,12,0,6.283,0,1.5708),new T.MeshStandardMaterial({color:new T.Color(col).multiplyScalar(.85),roughness:1,emissive:col,emissiveIntensity:.12}));
 m.position.set(x0,-1.55+i*.012,z0);m.scale.set(1,old?.3:.01,1);world.add(m);bits.push({o:m,mound:1});
 if(!old){const h=new T.Sprite(new T.SpriteMaterial({map:soft,color:col,transparent:true,opacity:.55,depthWrite:false}));h.position.set(x0,-1,z0);h.scale.set(1.7,1.1,1);world.add(h);bits.push({o:h,haze:1})}};
 X.liquid=(c,cols)=>{base(c,cols);pre.visible=false;clear();let heap=0;names.forEach((n,i)=>{const col=cols[i]||'#e8e4da';
if(/^(Fe|Zn|Al|Mg|C|Na|S|MnO₂|钝化.*)$/.test(n)){const film=n[0]=='钝',x=((heap%3)-1)*.55,z=heap%2*.3;heap++;
const col2={Fe:0x6a6460,Zn:0xaab4c0,Al:0xd0d6de,Mg:0xc8c8c0,C:0x18181a,Na:0xe0e0d8,S:0xe8d040,'MnO₂':0x141012}[n.replace('钝化','')]||0x888888;
const o=part(new T.BoxGeometry(.36,n=='S'||n=='MnO₂'?.22:.86,.14),new T.MeshStandardMaterial({color:col2,metalness:film?.9:.6,roughness:film?.12:.45,flatShading:true,emissive:new T.Color(col2).multiplyScalar(film?.55:.4)}),x,-1.2,z);o.rotation.z=x*.3;o.renderOrder=3;o.material.transparent=true;o.material.depthTest=false;bits.push({o});
if(heap>1){const a=new Float32Array(60);for(let j=0;j<20;j++)a.set([x+rnd(.3),-1.4+Math.random()*.9,z+rnd(.2)],j*3);const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(a,3));const q=new T.Points(geo,new T.PointsMaterial({color:0xf0ffff,size:.07}));world.add(q);bits.push({o:q,rise:1})}}
else if(n=='Cu'||n=='Ag'){const y0=-1.45,y1=-.55,o=part(new T.LatheGeometry([y0,y1].map(y=>new T.Vector2(wallR(y)-.035,y)),48),new T.MeshStandardMaterial({color:n=='Ag'?0xe8eef4:0xc8703c,metalness:.85,roughness:.12,emissive:n=='Ag'?0x444a50:0x3a1808,transparent:true,opacity:.78,side:2}),0,0,0);bits.push({o})}
else if(n=='H₂SiO₃')for(let j=0;j<11;j++){const o=part(new T.SphereGeometry(.14+Math.random()*.12,16,12),haze(col,.3),rnd(.8),-1+rnd(.35),rnd(.8));bits.push({o,gel:j,y:o.position.y})}
else{settle(n,col,heap++,seen.includes(n))}});seen.filter(n=>!names.includes(n)&&colOf[n]).forEach(n=>{for(let i=0;i<90;i++){const a=Math.random()*6.283,r=Math.random()*.8,o=new T.Sprite(new T.SpriteMaterial({map:soft,color:colOf[n],transparent:true,depthWrite:false}));o.renderOrder=3;
 emit(o,1.8+Math.random()*1.4,q=>{o.position.set(Math.cos(a+q*4)*r*(1-q*.3),-1.45+q*(.5+r),Math.sin(a+q*4)*r*(1-q*.3));o.scale.setScalar(.13*(1-q)+q*.45);o.material.opacity=.9*(1-q)})}});seen=[...names];
liqM.opacity=typeof flask!='undefined'&&!flask.ions.length?.3:.7+Math.min(.18,names.length*.04);
 bits.forEach(b=>{if(b.o.geometry.type!='LatheGeometry')inner.add(b.o)})};
const mist=part(new T.LatheGeometry([-.45,.65,1.45].map(y=>new T.Vector2(wallR(y)-.02,y)),48),new T.MeshBasicMaterial({color:0xdfeaf0,transparent:true,opacity:0,side:2,depthWrite:false}),0,0,0);
const dm=new T.MeshStandardMaterial({color:0xe8f6ff,roughness:.05,metalness:.4,emissive:0x35505c,transparent:true,opacity:.85}),ball0=new T.SphereGeometry(.03,10,8);
const drops=Array.from({length:44},()=>({o:part(ball0,dm,0,0,0),a:Math.random()*6.283,y:-.4+Math.random()*1.5,v:.03+Math.random()**3*.45,s:.5+Math.random()}));
let tp=0;(function tick(t=0){requestAnimationFrame(tick);const dt=Math.min(.05,Math.max(0,(t-tp)/1000));tp=t;
const want=hot>0||t<steamed?1:0;fog+=(want-fog)*dt*(want?1.2:.25);mist.material.opacity=fog*.22;
for(const d of drops){d.y-=d.v*dt*(.4+.6*Math.abs(Math.sin(t/700+d.a*5)));if(d.y<-.48){d.y=.2+Math.random()*1.1;d.a=Math.random()*6.283}if(d.y>prof.at(-1)[1])d.y=-.4;const r=wallR(d.y)-.03;d.o.position.set(Math.cos(d.a)*r,d.y,Math.sin(d.a)*r);d.o.scale.set(d.s*fog,d.s*fog*1.5,d.s*fog);d.o.visible=fog>.03}
for(const b of bits){const p=b.o.position;if(b.rise){const a=b.o.geometry.attributes.position;for(let j=0;j<a.count;j++){let y=a.getY(j)+dt*(.25+j%5*.08);if(y>-.55)y=-1.4;a.setY(j,y)}a.needsUpdate=true}else if(b.p){if(b.age>14)continue;b.age+=dt;const a=b.o.geometry.attributes.position,w=Math.max(0,1-b.age/12);
 b.p.forEach((q,j)=>{let x=a.getX(j),y=a.getY(j),z=a.getZ(j);const h=y-q.end[1];
 if(h>.002){const pull=Math.min(1,dt*q.v/(h+.05));x+=(q.end[0]-x)*pull+Math.sin(b.age*1.7+q.ph)*dt*.14*w;z+=(q.end[2]-z)*pull+Math.cos(b.age*1.3+q.ph)*dt*.14*w;y=Math.max(q.end[1],y-dt*q.v*(b.floc?.8+.4*Math.sin(b.age*2+q.ph):1));a.setXYZ(j,x,y,z)}});a.needsUpdate=true}
 else if(b.mound)b.o.scale.y+=((b.o.scale.y<.3?.3:b.o.scale.y)-b.o.scale.y)*dt*.35;
 else if(b.haze){b.o.material.opacity=Math.max(0,b.o.material.opacity-dt*.12);b.o.scale.x=Math.max(1,b.o.scale.x-dt*.1)}
else if(b.drift!==undefined){p.y=b.y+Math.sin(t/2300+b.drift)*.1;p.x=b.x+Math.sin(t/3100+b.drift*2)*.08;b.o.rotation.y=t/4000+b.drift}
else if(b.gel!==undefined){p.y=b.y+Math.sin(t/1700)*.04;b.o.scale.setScalar(1+Math.sin(t/900+b.gel)*.07)}}})();
const gl=world.children[world.children.indexOf(liq)+1],lipAt=y=>world.children.find(o=>o.geometry&&o.geometry.type=='TorusGeometry'&&Math.abs(o.position.y-y)<.01),top=lipAt(1.56),foot=lipAt(-1.6);
 const turn=(o,pts)=>{o.geometry.dispose();o.geometry=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),48)};
 const edge=new T.Mesh(gl.geometry,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-p.xyz;gl_Position=projectionMatrix*p;}',
 fragmentShader:'varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),4.5);gl_FragColor=vec4(.6,.82,1.,f*.42);}'}));world.add(edge);
 const face0=new T.Mesh(new T.TorusGeometry(1,.012,6,64),new T.MeshBasicMaterial({transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false}));face0.rotation.x=Math.PI/2;face0.position.y=-.5;world.add(face0);
 (function glint(){requestAnimationFrame(glint);face0.material.color.copy(liqM.color);face0.position.y=liq.position.y-.5*liq.scale.y})();
 let drop=1;(function land(){requestAnimationFrame(land);if(drop>=1)return;drop=Math.min(1,drop+.022*SPD);const q=drop;
 const y=q<.6?1-(q/.6)**2:Math.sin((q-.6)/.4*3.1416)*.07,sq=q>.6?Math.sin((q-.6)/.4*3.1416)*.08:0;
 world.position.y=y*2.4;world.scale.set(1+sq,1-sq,1+sq);if(q>=1){world.position.y=0;world.scale.set(1,1,1)}})();
 const rig=new T.Group();world.add(rig);let anim=[];
 const metal=(c,r=.4)=>std({color:c,metalness:.85,roughness:r}),pane=std({color:0xcfe8ff,transparent:true,opacity:.26,roughness:.05,metalness:.3,depthWrite:false,side:2}),
 pipe=(pts,r,m)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),40,r,12),m,0,0,0,rig),
 rod=(x,y,h,c,w=.13)=>add(new T.BoxGeometry(w,h,.08),metal(c,.55),x,y,0,rig),
 dot=(m,f,s=.035)=>{for(let j=0;j<14;j++){const o=add(new T.SphereGeometry(s,8,8),m,0,0,0,rig);anim.push(t=>f(o,(t/1400+j/14)%1,j))}},
 drip=new T.MeshBasicMaterial({color:0xdff6ff,transparent:true,opacity:.8});
 const build=k=>{rig.children.slice().forEach(o=>{rig.remove(o);o.geometry.dispose()});anim=[];world.userData.still=!!k;
 if(k=='el'){for(const[x,c,pole]of[[-.6,0x202024,0x2050c0],[.6,0x34343a,0xc02818]]){rod(x,-.15,1.9,c,.2);pipe([[x,.8,0],[x,1.45,0],[x*.4,1.75,0]],.035,std({color:pole,roughness:.5}));
  dot(drip,(o,q,j)=>{o.position.set(x+Math.sin(j*9+q*8)*.09,-1.05+q*.55,.1+Math.cos(j*5)*.07);o.scale.setScalar(.5+q)})}
  add(new T.BoxGeometry(.9,.42,.42),std({color:0x24303a,metalness:.4,roughness:.5}),0,1.82,0,rig);
  const led=add(new T.SphereGeometry(.05,10,8),new T.MeshBasicMaterial({color:0x40ff70}),.28,1.86,.23,rig);anim.push(t=>led.visible=t%900<600)}
 if(k=='salt'){const side=1.75;add(new T.CylinderGeometry(.62,.62,1.9,36,1,true),pane,side,-.66,0,rig);add(new T.CylinderGeometry(.58,.58,1.15,36),new T.MeshBasicMaterial({color:0x4fb8d8,transparent:true,opacity:.45}),side,-1.03,0,rig);
  pipe([[.6,-.9,0],[.65,.55,0],[1.15,1,0],[1.65,.55,0],[1.55,-.9,0]],.11,pane);pipe([[.6,-.9,0],[.65,.55,0],[1.15,1,0],[1.65,.55,0],[1.55,-.9,0]],.06,std({color:0xe8e4d0,roughness:.9}));
  rod(-.55,-.35,1.7,0xb06838);rod(1.95,-.35,1.7,0x9098a8);pipe([[-.55,.5,0],[-.3,1.55,0],[.6,1.75,0]],.03,std({color:0xc02818}));pipe([[1.95,.5,0],[1.8,1.55,0],[1.2,1.75,0]],.03,std({color:0x181818}));
  add(new T.BoxGeometry(.66,.5,.2),std({color:0xd8c8a0,roughness:.6}),.9,1.78,0,rig);const n=add(new T.BoxGeometry(.025,.3,.02),new T.MeshBasicMaterial({color:0x801008}),.9,1.76,.12,rig);anim.push(t=>n.rotation.z=-.5+Math.sin(t/260)*.09+Math.sin(t/900)*.07)}
 if(k=='still'){const arm=[[0,1.15,0],[.5,1.25,0],[1.1,1,0],[1.6,0,0],[1.8,-.45,0]];pipe(arm,.07,pane);pipe(arm.slice(2,4),.22,pane);
  pipe([[0,.35,0],[0,2.05,0]],.04,std({color:0xf0f0f0,roughness:.2}));add(new T.SphereGeometry(.09,12,10),std({color:0xc01810,roughness:.3}),0,.35,0,rig);
  add(new T.LatheGeometry([[0,0],[.5,0],[.56,.1],[.18,.8],[.18,1.15]].map(p=>new T.Vector2(...p)),32),pane,1.8,-1.62,0,rig);
  add(new T.CylinderGeometry(.44,.5,.2,32),new T.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:.5}),1.8,-1.5,0,rig);
  dot(drip,(o,q,j)=>{o.visible=j<2;o.position.set(1.8,-.5-q*q*.9,0);o.scale.set(.9,1.3,.9)})}};
 let fine=[];const emit=(o,life,f)=>{o.visible=false;world.add(o);fine.push({o,life,f,t:0})},
 dot2=(map,color,add_)=>new T.Sprite(new T.SpriteMaterial({map,color,transparent:true,depthWrite:false,blending:add_?T.AdditiveBlending:T.NormalBlending})),R=Math.random,
 surf=()=>liq.position.y-.5*liq.scale.y;
 const fx0=X.fx;X.fx=(type,col)=>{fx0.call(X,type,col);
 const hot=/fire|boom|thermite/.test(type),gas=/gas|elec|bubble|boom|water/.test(type),c=col||(hot?'#ffb050':'#'+liqTo.getHexString()),y=surf(),w=wallR(y)-.08,mouth=prof.at(-1)[1];
 for(let i=0;i<3;i++){const m=new T.Mesh(new T.TorusGeometry(1,.014,6,64),new T.MeshBasicMaterial({color:0xeaffff,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.rotation.x=Math.PI/2;
  emit(m,.9,(q,o)=>{o.position.y=y+.01;const r=w*(.1+.9*q);o.scale.set(r,r,1);o.material.opacity=.7*(1-q)}).t;fine.at(-1).t=-i*.18}
 for(let i=0;i<26;i++){const a=R()*6.283,r=R()*w*.6,o=dot2(soft,c);o.renderOrder=2;emit(o,1.6+R(),q=>{const k=1+q*.9;o.position.set(Math.cos(a+q*2.5)*r*k,y-q*(y+1.4)*(.4+.6*(i/26)),Math.sin(a+q*2.5)*r*k);o.scale.setScalar(.15+q*.6);o.material.opacity=.55*Math.sin(Math.PI*q)})}
 if(gas)for(let i=0;i<60;i++){const a=R()*6.283,r=Math.sqrt(R())*w*.8,o=dot2(bead,0xffffff),z=.04+R()**2*.11;o.renderOrder=4;emit(o,.7+R()*.6,q=>{o.position.set(Math.cos(a)*r+Math.sin(q*14+i)*.04,-1.45+(y+1.45)*q,Math.sin(a)*r);o.scale.setScalar(z*(.7+q*.6));o.material.opacity=1});fine.at(-1).t=-R()*1.2}
 if(gas||hot)for(let i=0;i<22;i++){const a=R()*6.283,o=dot2(soft,type=='water'?0xdfeaf0:c);emit(o,1.8+R(),q=>{const r=.2+q*.7;o.position.set(Math.cos(a+q*3)*r*q,mouth+q*1.7,Math.sin(a+q*3)*r*q);o.scale.setScalar(.25+q*.9);o.material.opacity=.3*Math.sin(Math.PI*q)});fine.at(-1).t=-R()*.8}
 if(hot)for(let i=0;i<50;i++){const a=R()*6.283,v=.4+R()*1.4,o=dot2(grain,R()<.5?0xffd060:0xff6a20,1);emit(o,.6+R()*.8,q=>{o.position.set(Math.cos(a)*v*q,mouth+v*1.8*q-1.6*q*q,Math.sin(a)*v*q);o.scale.setScalar(.06*(1-q))})}};
 let last2=0;(function fineLoop(t=0){requestAnimationFrame(fineLoop);const dt=Math.min(.05,Math.max(0,(t-last2)/1000));last2=t;
 liqM.color.lerp(liqTo,Math.min(1,dt*2.2));
 fine=fine.filter(p=>{p.t+=dt;if(p.t<0)return true;const q=p.t/p.life;if(q>=1){world.remove(p.o);p.o.material.dispose();if(p.o.isMesh)p.o.geometry.dispose();return false}p.o.visible=true;p.f(q,p.o);return true})})();
 (function spin(t=0){requestAnimationFrame(spin);anim.forEach(f=>f(t))})();
 let deity=null,was=[];X.deity=on=>{if(deity){opp.remove(deity);deity=null;was.forEach(([o,v])=>o.visible=v)}if(!on)return;
 was=opp.children.map(o=>[o,o.visible]);was.forEach(([o])=>o.visible=false);deity=new T.Group();opp.add(deity);
 const lit=(c,o=1)=>new T.MeshBasicMaterial({color:c,fog:false,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:2}),
 at=(g,m,x=0,y=0,z=0,p=deity)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);p.add(q);return q},grp=(y,z)=>{const q=new T.Group();q.position.set(0,y,z);deity.add(q);return q};
 // 克苏鲁式本体：湿滑皮肉着色器 + 蠕动触手 + 满头的眼睛
 const time={value:0},flesh=(amp,base,rim)=>new T.ShaderMaterial({uniforms:{t:time,amp:{value:amp},a:{value:new T.Color(base)},b:{value:new T.Color(rim)}},
 vertexShader:`uniform float t,amp;varying vec3 n,v,q;void main(){vec3 p=position;float w=uv.x*uv.x*amp;p.x+=sin(t*1.7+p.y*2.6+p.z*3.)*w;p.z+=cos(t*1.3+p.x*2.2)*w*.7;p.y+=sin(t*1.1+p.x*3.)*w*.4;
 q=position;vec4 m=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);v=-m.xyz;gl_Position=projectionMatrix*m;}`,
 fragmentShader:`uniform float t;uniform vec3 a,b;varying vec3 n,v,q;void main(){vec3 N=normalize(n),V=normalize(v);float r=pow(1.-abs(dot(N,V)),2.2);
 float k=sin(q.x*9.+sin(q.y*7.)*2.)*sin(q.y*11.+sin(q.z*8.)*2.)*sin(q.z*10.+sin(q.x*6.));float vein=smoothstep(.06,0.,abs(k));
 float l=max(dot(N,normalize(vec3(.3,.8,.6))),0.);vec3 c=a*(.35+l)+b*r*1.3+b*vein*(.25+.2*sin(t*2.+q.y*3.))+pow(l,30.)*.5;gl_FragColor=vec4(c,1.);}`});
 const skin=flesh(.22,0x1c3430,0x4fd8b0),dark=flesh(.3,0x241830,0x9a50d0),head=flesh(0,0x22403a,0x58e0b8);
 const tentacle=(pts,r,m)=>{const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),g=new T.TubeGeometry(c,48,r,10),P=g.attributes.position;
 for(let i=0;i<=48;i++){const o=c.getPointAt(i/48),k=1-i/48*.94;for(let j=0;j<=10;j++){const x=i*11+j;P.setXYZ(x,o.x+(P.getX(x)-o.x)*k,o.y+(P.getY(x)-o.y)*k,o.z+(P.getZ(x)-o.z)*k)}}
 g.computeVertexNormals();return at(g,m)};
 const lump=(r,sx,sy,sz,y,z,bump)=>{const g=new T.SphereGeometry(r,64,48),P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),h=P.getY(i),w=P.getZ(i),k=1+bump*Math.sin(x*11+h*5)*Math.sin(h*13)*Math.sin(w*9+x*4);P.setXYZ(i,x*k,h*k,w*k)}
 g.computeVertexNormals();const o=at(g,head,0,y,z);o.scale.set(sx,sy,sz);return o};
 lump(.68,1,1.22,.85,2.35,-.1,.07);lump(.95,1.15,.85,.7,.95,-.35,.11);
 for(const d of[-1,1]){for(let i=0;i<5;i++)tentacle([[d*.5,.9-i*.2,-.3],[d*(1.3+i*.2),1.5-i*.55,-.2],[d*(2.1+i*.15),.7-i*.5,.1],[d*(1.7+i*.4),-.3-i*.3,.3],[d*(2.2+i*.2),-.1-i*.35,.5]],.3-i*.025,i%2?dark:skin);
  tentacle([[d*.45,2.8,-.3],[d*.95,3.3,-.4],[d*1.25,3.2,-.2],[d*1.15,2.85,0]],.14,dark)}
 for(let i=0;i<11;i++){const x=(i-5)*.095,d=x<0?-1:1,l=1.9-Math.abs(i-5)*.17+(i%2)*.3;tentacle([[x,2.05,.4],[x*1.5,1.55,.75],[x*2.2+d*.12,2.05-l,.65],[x*2.6+d*.3,1.9-l,.8],[x*2.4+d*.42,2.12-l,.85]],.105,i%3?skin:dark)}
 const gaze=[],orb=(x,y,z,r,c)=>{const g=new T.Group();g.position.set(x,y,z);deity.add(g);
 at(new T.SphereGeometry(r*1.35,16,12),head,0,0,-r*.6,g);at(new T.SphereGeometry(r,20,16),new T.MeshBasicMaterial({color:c,fog:false}),0,0,0,g);
 at(new T.SphereGeometry(r*.75,12,10),new T.MeshBasicMaterial({color:0x050008,fog:false}),0,0,r*.5,g).scale.set(.32,1.15,.7);
 at(new T.SphereGeometry(r*2.1,14,10),lit(c,.14),0,0,0,g);gaze.push(g)};
 orb(0,2.62,.5,.17,0xffc030);
 for(const d of[-1,1]){orb(d*.33,2.42,.47,.095,0xd8ff40);orb(d*.5,2.68,.3,.06,0xff4030);orb(d*.24,2.95,.35,.05,0xd8ff40);orb(d*.56,2.3,.27,.045,0xff4030);orb(d*.75,1.15,.3,.08,0xd8ff40)}
 const halos=[.85,1.3,1.8].map((r,i)=>{const h=grp(2.5,-.5-i*.1);at(new T.TorusGeometry(r,.025,8,90),lit(0xffd878,.8-i*.18),0,0,0,h);
  for(let k=0;k<12+i*6;k++){const a=k/(12+i*6)*6.283,q=at(new T.ConeGeometry(.04,.28+(k%2)*.2,4),lit(0xfff0b0,.7),Math.cos(a)*(r+.18),Math.sin(a)*(r+.18),0,h);q.rotation.z=a-1.5708}return h});
 const wings=[];for(const side of[-1,1])for(let w=0;w<3;w++){const g=grp(1.6-w*.35,-.6);g.position.x=side*.5;for(let k=0;k<9;k++){const len=2.6-k*.2-w*.35,geo=new T.ConeGeometry(.11,len,4);geo.translate(0,len/2,0);
  const q=at(geo,lit(k%2?0xbfd8ff:0xfff4d0,.34),0,0,-k*.01,g);q.scale.z=.15;q.rotation.z=-side*(.45+w*.55+k*.09)}wings.push([g,side,w])}
 const eyes=[...Array(7)].map((_,i)=>{const g=grp(1,0);at(new T.SphereGeometry(.13,14,10),new T.MeshBasicMaterial({color:0xffffff,fog:false}),0,0,0,g);at(new T.SphereGeometry(.06,10,8),new T.MeshBasicMaterial({color:0x101040,fog:false}),0,0,.11,g);return g});
 const beam=at(new T.CylinderGeometry(.9,2.1,9,32,1,true),lit(0xffe0a0,.09),0,2,-.8),me_=deity,t0=performance.now();
 (function live(t){if(me_!==deity)return;requestAnimationFrame(live);const s=(t||t0)/1000,k=Math.min(1,Math.max(0,(s-t0/1000)/2.6));
 me_.position.y=(1-k)**3*6-.3+Math.sin(s*1.1)*.08;if(me_.userData.out){const[t1,w]=me_.userData.out,p=Math.min(1,(performance.now()-t1)/3200),e=p*p*(3-2*p);
 me_.position.y+=w?e*7:e*.5;me_.scale.setScalar(w?1-e*.6:1+e*.55);halos.forEach(h=>{h.scale.setScalar(1+e*(w?2.5:.8));h.rotation.z+=e*e*5});beam.material.opacity=.07+Math.sin(p*3.1416)*.6}
 {const l=me_.userData.loom?Math.min(1,(performance.now()-me_.userData.loom)/2200):1,w=Math.sin(Math.PI*l);if(!me_.userData.out){me_.scale.setScalar(1+w*.35);me_.position.z=w*1.4}}
 time.value=s;gaze.forEach((g,i)=>{g.scale.y=Math.sin(s*1.4+i*2.3)>.97?.08:1;g.rotation.y=Math.sin(s*.7+i*.4)*.35;g.rotation.x=Math.sin(s*.5+i)*.15});halos.forEach((h,i)=>h.rotation.z=s*(i%2?-.25:.18)*(i+1)*.6);wings.forEach(([g,d,w])=>g.rotation.z=d*Math.sin(s*1.3-w*.5)*.09);
 eyes.forEach((g,i)=>{const a=s*.35+i*.898;g.position.set(Math.cos(a)*2.3,1.7+Math.sin(a*2+i)*.7,Math.sin(a)*.6);g.scale.y=Math.sin(s*2+i*3)>.95?.15:1});beam.material.opacity=.07+Math.sin(s*2)*.025})(t0)};
 X.loom=()=>{if(deity)deity.userData.loom=performance.now()};
 X.depart=win=>{if(deity)deity.userData.out=[performance.now(),win]};
 const die0=X.die,foe0=X.enemy;let gone=[];
 X.enemy=t=>{gone.forEach(o=>o.visible=true);gone=[];opp.position.x=0;foe0.call(X,t)};
 X.die=()=>{die0.call(X);if(deity)return;opp.updateMatrixWorld(true);const parts=[],pts=[],v=new T.Vector3();
 opp.traverse(o=>{if(o.isMesh&&o.visible){const a=o.geometry.attributes.position;o.getWorldPosition(v);parts.push({o,y:v.y});for(let i=0;i<a.count;i+=Math.max(1,a.count/14|0)){v.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);pts.push(v.x,v.y,v.z)}}});
 const n=pts.length/3,P=new Float32Array(pts),ys=pts.filter((_,i)=>i%3==1),hi=Math.max(...ys),lo=Math.min(...ys),g=new T.BufferGeometry(),vis=new Float32Array(n*3);g.setAttribute('position',new T.BufferAttribute(vis,3));
 const cloud=new T.Points(g,new T.PointsMaterial({map:soft,color:0xbfe8ff,size:.16,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));cloud.frustumCulled=false;sc.add(cloud);parts.sort((a,b)=>b.y-a.y);
 const t0=performance.now();requestAnimationFrame(function step(t){const s=(t-t0)/1000;opp.position.x=s<.8?Math.sin(s*70)*.12*(1-s/.8):0;
 const cut=hi-(hi-lo)*Math.max(0,(s-.7)/1.6);parts.forEach(p=>{if(p.y>cut&&p.o.visible){p.o.visible=false;gone.push(p.o)}});
 for(let i=0;i<n;i++){const age=s-.7-(hi-P[i*3+1])/(hi-lo||1)*1.6;if(age<0){vis[i*3+1]=-99;continue}const a=i*2.4+age*3;
 vis[i*3]=P[i*3]+Math.sin(a)*age*.4;vis[i*3+1]=P[i*3+1]+age*age*.8+age*.3;vis[i*3+2]=P[i*3+2]+Math.cos(a)*age*.4}
 g.attributes.position.needsUpdate=true;cloud.material.opacity=Math.max(0,1-Math.max(0,s-2.4)/1.2);
 if(s<3.6)return requestAnimationFrame(step);parts.forEach(p=>{if(p.o.visible){p.o.visible=false;gone.push(p.o)}});sc.remove(cloud);g.dispose();cloud.material.dispose()});
 puff(40,[0xffffff,0x9fd8ff],{out:2.4,up:.6,g:0,life:1.2,s:.4,delay:.7,r:.4,y:1})};
 X.shatter=()=>{const hide=[gl,liq,edge,rig,inner,mist,face0],bits2=[];
 const glassM=new T.MeshPhongMaterial({color:0xcfefff,transparent:true,opacity:.55,shininess:120,side:2}),dropM=new T.MeshBasicMaterial({color:liqM.color,transparent:true,opacity:.85});
 for(let i=0;i<150;i++){const shard=i<70,a=Math.random()*6.283,y=shard?-1.6+Math.random()*3:-1.5+Math.random(),r=Math.max(.2,wallR(y))*(shard?1:Math.random()),v=1+Math.random()*3.5;
 const o=new T.Mesh(shard?new T.TetrahedronGeometry(.08+Math.random()*.2):new T.SphereGeometry(.03+Math.random()*.06,6,6),shard?glassM:dropM);if(shard)o.scale.z=.18;o.position.set(Math.cos(a)*r,y,Math.sin(a)*r);sc.add(o);
 bits2.push({o,v:[Math.cos(a)*v,1+Math.random()*4,Math.sin(a)*v],w:[Math.random()*12-6,Math.random()*12-6]})}
 hide.forEach(o=>o.visible=false);let t0,last3;requestAnimationFrame(function fly(t){t0=t0||t;const dt=Math.min(.05,(t-(last3||t))/1000);last3=t;
 for(const b of bits2){b.v[1]-=9*dt;b.o.position.x+=b.v[0]*dt;b.o.position.y+=b.v[1]*dt;b.o.position.z+=b.v[2]*dt;if(b.o.position.y<-1.6){b.o.position.y=-1.6;b.v=[b.v[0]*.5,-b.v[1]*.25,b.v[2]*.5];b.w=[0,0]}b.o.rotation.x+=b.w[0]*dt;b.o.rotation.z+=b.w[1]*dt}
 if(t-t0<1500)return requestAnimationFrame(fly);bits2.forEach(b=>{sc.remove(b.o);b.o.geometry.dispose()});glassM.dispose();dropM.dispose();hide.forEach(o=>o.visible=true)})};
 X.gear=g=>{if(g.p!==prof){build(g.rig);drop=0;seen=[];puff(46,[0x8f7ab8,0xd8ccff,0x6a6480],{out:1.6,up:.35,g:0,life:1.3,s:.16,y:-1.35,r:1.2})}prof=g.p;turn(gl,g.p);edge.geometry=gl.geometry;const w=wallR(-.5)-.05;face0.scale.set(w,w,1);
 turn(liq,[[0,-1.55],...g.p.slice(1).filter(p=>p[1]<-.5).map(([r,y])=>[r-.1,Math.max(-1.55,y)]),[wallR(-.5)-.05,-.5],[wallR(-.5)-.05,-.5],[0,-.5]]);
 turn(mist,[-.45,.3,Math.min(1.45,g.p.at(-1)[1])].map(y=>[wallR(y)-.02,y]));
 const f=Math.min(1,(wallR(-1.2)+.05)/1.3);[inner,bub,pre].forEach(o=>o.scale.set(f,1,f));
 gl.material.color.set(g.clay?0xe8d8c0:0xbfe9ff);gl.material.opacity=g.clay?.45:.13;
 const[r,y]=g.p.at(-1);if(top){top.scale.set(r/.64,r/.64,1);top.position.y=y}if(foot){const k=(g.p[1][0]+.1)/1.55;foot.scale.set(k,k,1)}kick=1};
 X.evap=()=>{const t0=performance.now();requestAnimationFrame(function f(t){const q=Math.min(1,Math.max(0,(t-t0)/2200)),s=1-Math.sin(q*Math.PI)*.72;liq.scale.y=s;liq.position.y=-1.55*(1-s);if(q<1)requestAnimationFrame(f)})};
// —— 怪诞装饰：泡眼标本罐、墙上的眼、吊偶、触须、咧嘴画像 ——
const wet=(c,o={})=>std({color:c,roughness:.3,...o});
const eyeball=(r,iris)=>{const g=new T.Group();add(new T.SphereGeometry(r,24,18),wet(0xd8ccb0,{emissive:0x3a3428}),0,0,0,g);
add(new T.SphereGeometry(r*.46,18,14),wet(iris,{emissive:iris,emissiveIntensity:.25}),0,0,r*.68,g);add(new T.SphereGeometry(r*.2,12,10),new T.MeshBasicMaterial({color:0x020101}),0,0,r*1.08,g);
for(let i=0;i<5;i++){const a=i*1.26,v=(x,y,z)=>new T.Vector3(x*r,y*r,z*r);add(new T.TubeGeometry(new T.CatmullRomCurve3([v(Math.cos(a)*.95,Math.sin(a)*.95,.1),v(Math.cos(a+.3)*.8,Math.sin(a+.3)*.8,.62),v(Math.cos(a)*.52,Math.sin(a)*.52,.87)]),10,r*.022,5),wet(0x7a1418),0,0,0,g)}return g};
const jarEyes=[[-1.95,.95,0x6a8a30],[2.0,1.05,0x8a3020]].map(([x,z,c],i)=>{const g=new T.Group();g.position.set(x,-1.68,z);sc.add(g);
add(new T.CylinderGeometry(.33,.33,.8,32,1,true),std({color:0x8ab890,transparent:true,opacity:.2,roughness:.08,side:2,depthWrite:false}),0,.4,0,g).castShadow=false;
add(new T.CylinderGeometry(.31,.31,.66,24),std({color:0x3a5a28,transparent:true,opacity:.34,emissive:0x1a2a08,depthWrite:false}),0,.34,0,g).castShadow=false;
add(new T.TorusGeometry(.33,.035,10,32),std({color:0x6a5430,roughness:.5,metalness:.6}),0,.8,0,g).rotation.x=1.5708;
const e=eyeball(.23,c);e.position.y=.5;g.add(e);const e2=eyeball(.085,c);e2.position.set(i?-.12:.13,.16,.12);g.add(e2);return[e,e2]});
const wallEyes=[[-3.6,2.9],[3.3,3.6],[-2.6,.9],[3.9,1.3],[-4.3,4.6],[2.4,5.1]].map(([x,y],i)=>{const g=new T.Group();g.position.set(x,y,-8.55);sc.add(g);
[-.2,.2].forEach(k=>{const w=new T.Mesh(new T.CircleGeometry(.13,20),new T.MeshBasicMaterial({color:i%2?0xd8d0a0:0xa8c8a0,transparent:true,opacity:.75,fog:false}));w.position.x=k;w.scale.y=.6;g.add(w);
const q=new T.Mesh(new T.CircleGeometry(.05,12),new T.MeshBasicMaterial({color:0x100400,fog:false}));q.position.set(k,0,.02);q.scale.x=.45;g.add(q)});return{g,p:i*1700,T:5200+i*830}});
const sack=std({color:0x6a5a42,roughness:1,bumpMap:weave,bumpScale:.04}),thread=new T.MeshBasicMaterial({color:0x0a0604});
const dolls=[[-1.95,2.55,-4.4,1],[2.15,2.15,-4.8,.8]].map(([x,y,z,k],i)=>{const g=new T.Group();g.position.set(x,y+2,z);g.scale.setScalar(k);sc.add(g);
add(new T.CylinderGeometry(.012,.012,2,6),sack,0,-1,0,g);const d=new T.Group();d.position.y=-2;g.add(d);
add(new T.SphereGeometry(.27,24,18),sack,0,-.2,0,d);add(new T.CylinderGeometry(.12,.26,.6,16),sack,0,-.72,0,d);
[-1,1].forEach(s=>{add(new T.CylinderGeometry(.05,.07,.5,8),sack,s*.28,-.66,0,d).rotation.z=s*.75;add(new T.CylinderGeometry(.06,.08,.46,8),sack,s*.12,-1.22,0,d).rotation.z=s*.12});
add(new T.TorusGeometry(.055,.018,8,16),thread,-.1,-.16,.27,d);[0,1.571].forEach(a=>add(new T.BoxGeometry(.13,.022,.02),thread,.11,-.16,.26,d).rotation.z=a+.785);
for(let j=0;j<6;j++)add(new T.BoxGeometry(.012,.08,.02),thread,-.14+j*.056,-.34+Math.sin(j*1.9)*.018,.25,d).rotation.z=.2;
add(new T.BoxGeometry(.34,.012,.02),thread,0,-.34,.25,d);return g});
const tentM=std({color:0x3a2440,roughness:.35,emissive:0x0c0410}),sucker=std({color:0x9a7078,roughness:.5});
const tents=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*2.35,-2.3,-5.6);sc.add(g);let p=g;const segs=[];
for(let j=0;j<16;j++){const n=new T.Group();n.position.y=j?.25:0;p.add(n);const r=.24*(1-j/19);add(new T.SphereGeometry(r,16,12),tentM,0,0,0,n).scale.y=1.5;if(j%2)add(new T.TorusGeometry(r*.32,r*.11,6,14),sucker,-s*r*.55,0,r*.82,n);segs.push(n);p=n}return{segs,s}});
const grin=tex(512,640,g=>{g.fillStyle='#17110c';g.fillRect(0,0,512,640);stain(g,256,300,300,'rgba(150,130,90,.55)');g.fillStyle='#9a9078';g.beginPath();g.ellipse(256,300,150,210,0,0,7);g.fill();
g.fillStyle='#050303';[[195,240,34,46],[322,252,44,30]].forEach(([x,y,a,b])=>{g.beginPath();g.ellipse(x,y,a,b,.2,0,7);g.fill()});g.beginPath();g.moveTo(135,355);g.quadraticCurveTo(256,540,385,340);g.quadraticCurveTo(256,420,135,355);g.fill();
g.fillStyle='#d8cca8';for(let i=0;i<13;i++){const t=(i+.5)/13,x=135+250*t,y=355+70*Math.sin(t*3.14)-t*14;g.fillRect(x-7,y-6,13,22+(i%3)*8)}specks(g,512,640,3000,['#0008','#fff1'],5);g.strokeStyle='#4a3418';g.lineWidth=34;g.strokeRect(17,17,478,606)});
const paint=add(new T.PlaneGeometry(1.7,2.1),std({map:grin,roughness:.8}),2.75,2.75,-8.6);paint.rotation.z=.11;
(function weird(t=0){requestAnimationFrame(weird);const s=t/1000,dart=Math.floor(s/2.3);
jarEyes.forEach(([a,b],i)=>{a.lookAt(Math.sin(dart*7.1+i*3)*2.5,-.5+Math.sin(dart*3.3+i)*1.2,9);b.lookAt(Math.sin(s*.7+i)*4,1,9);a.position.y=.36+Math.sin(s*1.3+i*2)*.04});
wallEyes.forEach(w=>{const c=(t+w.p)%(w.T*2);w.g.scale.y=c<w.T?Math.min(1,c/600,(w.T-c)/600)*((c%2900)<110?.1:1):.001;w.g.scale.y=Math.max(.001,w.g.scale.y);w.g.visible=w.g.scale.y>.02});
dolls.forEach((d,i)=>{d.rotation.z=Math.sin(s*.9+i*2.4)*.09;d.children[1].rotation.y=Math.sin(s*.35+i*4)*1.1});
tents.forEach(({segs,s:k})=>segs.forEach((n,j)=>{n.rotation.z=Math.sin(s*1.1+j*.42+k)*.13+(j>8?k*.11:0);n.rotation.x=Math.sin(s*.8+j*.3)*.04}))})();
// —— 六种对手装束 ——
const M=(c,o={})=>std({color:c,roughness:.55,metalness:.2,...o});
const glow=c=>new T.MeshBasicMaterial({color:c,fog:false});
const lathePts=(a,n=32)=>new T.LatheGeometry(a.map(q=>new T.Vector2(...q)),n);
const gear=Array.from({length:6},()=>{const g=new T.Group();g.visible=false;opp.add(g);return g});
const bone2=M(0xd8ccb0),iron2=M(0x565a66,{metalness:.8,roughness:.4}),rust=M(0x7a3c1c,{metalness:.7,roughness:.65}),gold=M(0xc9a03c,{metalness:.9,roughness:.3}),leather=M(0x2a160e,{roughness:.8});
{const g=gear[0];add(new T.ConeGeometry(.17,.85,24),bone2,0,1.7,.95,g).rotation.x=1.75;[-1,1].forEach(k=>{add(new T.TorusGeometry(.13,.035,12,28),gold,k*.2,1.9,.62,g);add(new T.CircleGeometry(.11,24),M(0x102a30,{emissive:0x1a8a80,roughness:.1}),k*.2,1.9,.63,g)});
add(new T.CylinderGeometry(.95,.95,.06,48),leather,0,2.55,.05,g);add(new T.CylinderGeometry(.42,.5,.55,48),leather,0,2.84,.05,g);add(new T.TorusGeometry(.47,.04,10,48),gold,0,2.63,.05,g).rotation.x=1.5708}
{const g=gear[1];add(new T.SphereGeometry(.66,40,28,0,6.283,0,1.75),rust,0,2.02,.08,g);add(new T.BoxGeometry(1.05,.09,.12),iron2,0,2.0,.68,g);add(new T.BoxGeometry(.09,.75,.12),iron2,0,1.68,.7,g);
[-1,1].forEach(k=>{add(new T.SphereGeometry(.48,32,20,0,6.283,0,1.7),rust,k*1.28,1.0,.1,g).rotation.z=-k*.35;add(new T.ConeGeometry(.09,.5,10),iron2,k*1.42,1.5,.1,g).rotation.z=-k*.45;for(let i=0;i<4;i++)add(new T.SphereGeometry(.035,8,8),iron2,k*(1.0+i*.16),1.05,.56-i*.03,g)});
add(lathePts([[0,0],[.5,0],[.62,.5],[0,.62]]),iron2,0,.3,.55,g).scale.z=.35}
{const g=gear[2];add(new T.SphereGeometry(.4,40,28),bone2,0,1.82,.3,g).scale.set(.9,1.05,.75);[-1,1].forEach(k=>add(new T.SphereGeometry(.11,16,12),glow(0x050302),k*.16,1.88,.57,g));add(new T.BoxGeometry(.3,.16,.18),bone2,0,1.45,.5,g);for(let i=-2;i<=2;i++)add(new T.BoxGeometry(.015,.12,.02),glow(0x0a0604),i*.055,1.45,.6,g);
const eg=glow(0x7aff40);[-1,1].forEach(k=>add(new T.SphereGeometry(.045,10,8),eg,k*.16,1.88,.67,g));
[[-.7,.25,0x50ff80],[-.35,.05,0xff6030],[.35,.05,0x40c0ff],[.7,.25,0xd050ff]].forEach(([x,y,c])=>{add(new T.CylinderGeometry(.09,.09,.34,16),M(c,{emissive:c,emissiveIntensity:.6,transparent:true,opacity:.85}),x,y,.95,g);add(new T.CylinderGeometry(.05,.05,.09,10),leather,x,y+.22,.95,g)});
add(new T.TorusGeometry(1.0,.07,10,48,3.14159),leather,0,.35,.35,g).rotation.z=3.14159}
{const g=gear[3];const al=M(0xc8ced8,{metalness:.95,roughness:.22});add(new T.SphereGeometry(.45,48,32,0,6.283,0,3.14),al,0,1.84,.28,g).scale.set(.92,1.15,.6);
[-1,1].forEach(k=>{add(new T.BoxGeometry(.22,.035,.05),glow(0x40f0ff),k*.17,1.92,.57,g).rotation.z=k*.18});add(new T.BoxGeometry(.03,.55,.06),gold,0,1.82,.57,g);
for(let i=0;i<11;i++){const a=-1.9+i*.38;add(new T.ConeGeometry(.06,.5+(i%2)*.3,8),gold,Math.sin(a)*.85,2.0+Math.cos(a)*.85,-.2,g).rotation.z=-a}
add(new T.OctahedronGeometry(.2),M(0x20c0a0,{emissive:0x106050}),0,.45,.82,g)}
{const g=gear[4];[-1,1].forEach(k=>{const c=k<0?0xff5020:0x40b0ff;add(new T.ConeGeometry(.3,.5,32,1,true),M(c,{emissive:c,emissiveIntensity:.5,transparent:true,opacity:.6,side:2}),0,1.82+k*.25,.62,g).rotation.x=k>0?0:3.14159;
add(new T.SphereGeometry(.22,20,16),M(c,{emissive:c,emissiveIntensity:.9}),k*1.75,.9,.5,g);add(new T.TorusGeometry(.34,.025,8,32),gold,k*1.75,.9,.5,g)});
[-.52,.52].forEach(x=>add(new T.CylinderGeometry(.035,.035,1.15,10),gold,x,1.82,.62,g));[1.28,2.38].forEach(y=>add(new T.BoxGeometry(1.2,.09,.25),gold,0,y,.62,g))}
{const g=gear[5];add(new T.CylinderGeometry(.6,.56,.26,48,1,true),M(0xc9a03c,{metalness:.9,roughness:.3,side:2}),0,2.55,.1,g);
for(let i=0;i<10;i++){const a=i/10*6.283;add(new T.ConeGeometry(.09,.45,8),gold,Math.cos(a)*.57,2.88,.1+Math.sin(a)*.57,g);const f=new T.Sprite(new T.SpriteMaterial({map:soft,color:0x30ffd0,transparent:true,blending:2,depthWrite:false}));f.position.set(Math.cos(a)*.57,3.2,.1+Math.sin(a)*.57);f.scale.set(.3,.6,1);f.userData.flame=i;g.add(f)}
[-1,1].forEach(k=>{const h=new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(k*.5,2.3,0),new T.Vector3(k*1.25,2.55,0),new T.Vector3(k*1.5,3.1,.2),new T.Vector3(k*1.15,3.5,.4)]),24,.1,10);add(h,bone2,0,0,0,g);for(let i=0;i<5;i++)add(new T.ConeGeometry(.16,.7,6),iron2,k*(1.1+i*.18),1.35-i*.05,-.1,g).rotation.z=-k*(.3+i*.16)});
for(let i=0;i<5;i++){add(new T.TorusGeometry(.55-i*.05,.035,8,32,3.14159),bone2,0,.7-i*.19,.62,g).rotation.z=3.14159}}
let kind=0,hitT=0,atkT=0,dead=0;const rimC=[0xa01018,0xc05010,0x20a040,0x2080c0,0x9030c0,0x10c0a0],eyeC=[0xff2a1a,0xff8a10,0x7aff40,0x40f0ff,0xff50ff,0x30ffd0];
const clouds=Array.from({length:18},(_,i)=>{const m=new T.Sprite(new T.SpriteMaterial({map:soft,transparent:true,opacity:0,depthWrite:false}));m.scale.set(.9,.9,1);sc.add(m);return m});
let gasCols=[],temp=0;const tl=new T.PointLight(0xff6020,0,6);tl.position.set(0,.2,1.2);sc.add(tl);
(function act(t=0){requestAnimationFrame(act);const s=t/1000;hitT=Math.max(0,hitT-.035);atkT=Math.max(0,atkT-.022);const a=Math.sin(atkT*3.14159);
opp.position.x=Math.sin(hitT*38)*hitT*.35;opp.position.z+=a*1.5;opp.rotation.x=a*.22-hitT*.25+(dead?dead*.9:0);opp.rotation.y=Math.sin(s*.5)*.09;opp.rotation.z=Math.sin(s*.73)*.025;
if(dead){dead=Math.min(1.5,dead+.02);opp.position.y=-dead*dead*1.6}else opp.position.y=Math.sin(s*1.1)*.05;
gear[5].children.forEach(c=>{if(c.userData.flame!==undefined)c.scale.set(.28,.55+Math.sin(s*9+c.userData.flame)*.12,1)});
clouds.forEach((m,i)=>{const col=gasCols[i%Math.max(1,gasCols.length)];if(col)m.material.color.set(col);m.material.opacity+=((col?.2:0)-m.material.opacity)*.05;const g=i*2.4+s*(.25+i%3*.1);m.position.set(Math.cos(g)*(.25+i%4*.17),-.35+((s*.12+i*.137)%1)*1.5,Math.sin(g)*(.25+i%4*.17))});
tl.color.set(temp>0?0xff5a10:0x40a0ff);tl.intensity=Math.abs(temp)*.45*(1+Math.sin(s*7)*.15)})();
const ev0=X.evap;
X.evap=()=>{steamed=performance.now()+4000;ev0()};
{
// 画风：低模像素 × 神圣怪诞——看不清脸的白袍之物
const near=(w,h,f)=>{const t=tex(w,h,f);t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;return t};
const noise=(g,w,h,n,cs)=>{for(let i=0;i<n;i++){g.fillStyle=cs[i%cs.length];g.fillRect(Math.random()*w|0,Math.random()*h|0,2,2)}};
opp.children.forEach(o=>{if(o!==fan)o.visible=false});gear.forEach(g=>g.scale.setScalar(0));
const god=new T.Group();opp.add(god);
const put=(geo,m,x=0,y=0,z=0,p=god)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o};
const flat=(c,o=1)=>new T.MeshBasicMaterial({color:c,fog:false,transparent:o<1,opacity:o,depthWrite:o==1,side:2});
put(new T.PlaneGeometry(22,14),new T.MeshBasicMaterial({fog:false,map:near(256,160,g=>{g.fillStyle='#161a24';g.fillRect(0,0,256,160);noise(g,256,160,5000,['#0c0f16','#242a38','#11141d']);g.fillStyle='#07080c';for(let x=20;x<256;x+=54)g.fillRect(x,0,3,160);for(let y=16;y<160;y+=42)g.fillRect(0,y,256,3)})}),0,0,-8.6,sc);
const robe=new T.MeshStandardMaterial({color:0xe9e4d6,emissive:0x3a362c,roughness:.95,flatShading:true,side:2}),flesh=new T.MeshStandardMaterial({color:0xcfc6b8,emissive:0x2a2420,roughness:.7,flatShading:true}),holyG=flat(0xffe3a0);
const rg=new T.LatheGeometry([[1.7,-2.6],[1.1,-1.2],[.95,0],[1.05,.8],[.4,1.45],[.01,1.5]].map(q=>new T.Vector2(...q)),11);
{const p=rg.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)<-2)p.setY(i,p.getY(i)+(i%3)*.35)}rg.computeVertexNormals();put(rg,robe).scale.z=.55;
const head=new T.Group();head.position.y=2.15;god.add(head);
put(new T.SphereGeometry(.46,10,8),flat(0xfffaf0),0,0,0,head).scale.set(.85,1.3,.8);
const glow=(s,c,o,y,z)=>{const q=new T.Sprite(new T.SpriteMaterial({map:soft,color:c,transparent:true,opacity:o,blending:2,depthWrite:false,fog:false}));q.scale.set(s,s,1);q.position.set(0,y,z);god.add(q);return q};
const g1=glow(2,0xfff6dc,.85,2.15,.55);glow(5.5,0xffd98a,.28,2.2,-.6);
put(new T.ConeGeometry(.95,2,9,1,true),flat(0xf4efe2,.24),0,-.15,0,head);
const grin=put(new T.TorusGeometry(.24,.028,3,12,3.14),flat(0x120808),0,-.14,.72,head);grin.rotation.z=3.14159;grin.material.depthTest=false;grin.renderOrder=9;grin.visible=false;
const ring=new T.Group();ring.position.set(0,2.35,-.35);god.add(ring);
put(new T.TorusGeometry(1.05,.05,4,28,5.6),holyG,0,0,0,ring);
const ring2=new T.Group();ring.add(ring2);put(new T.TorusGeometry(1.55,.018,3,36),holyG,0,0,0,ring2);
for(let i=0;i<20;i++){const a=i/20*6.283,l=i%2?.35:.75,b=put(new T.ConeGeometry(.05,l,4),holyG,Math.cos(a)*(1.55+l/2),Math.sin(a)*(1.55+l/2),0,ring2);b.rotation.z=a-1.5708}
const eyesH=Array.from({length:9},(_,i)=>{const a=i/9*6.283+.3,e=new T.Group();e.position.set(Math.cos(a)*1.55,Math.sin(a)*1.55,.08);ring.add(e);
put(new T.SphereGeometry(.15,8,6),flat(0xf2eee0),0,0,0,e).scale.y=.62;put(new T.SphereGeometry(.062,6,5),flat(0x1a0406),0,0,.13,e);return{e,p:i*977%4100}});
const limb=(a,b,r)=>{const d=b.clone().sub(a),o=put(new T.CylinderGeometry(r*.6,r,d.length(),5),flesh);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())};
const hand=(at,sd,up)=>{const h=new T.Group();h.position.copy(at);h.rotation.z=-sd*up;god.add(h);put(new T.BoxGeometry(.24,.28,.09),flesh,0,0,0,h);for(let f=0;f<6;f++)put(new T.CylinderGeometry(.012,.03,.55,4),flesh,(f-2.5)*.055,.36,0,h).rotation.z=-(f-2.5)*.11};
const back6=[];for(const s of[-1,1]){for(const[e,w,up]of[[V(s*2.1,1.4,-.5),V(s*2.35,2.6,-.2),.2],[V(s*2.3,0,-.3),V(s*2.9,.7,.2),.9]]){const n=god.children.length,a=V(s*.8,.8,-.4);limb(a,e,.15);limb(e,w,.1);hand(w,s,up);back6.push(...god.children.slice(n))}
limb(V(s*.95,.7,.2),V(s*1.55,-.5,.9),.19);limb(V(s*1.55,-.5,.9),V(s*.65,-.35,1.7),.12);hand(V(s*.55,-.25,1.75),s,.5)}
amb.color.set(0x59608a);amb.intensity=.38;spot.color.set(0xfff0d0);spot.intensity=1.7;sc.fog.near=14;sc.fog.far=30;
const tint=[0xffe3a0,0xffa890,0xc8ffb0,0xb8e4ff,0xe0b8ff,0xd0e0e0];
(function holy(t=0){requestAnimationFrame(holy);holyG.color.setHex(tint[kind]||tint[0]);eyes.forEach(e=>e.visible=false);rim.color.set(0xfff0c0);rim.intensity=.9;under.intensity=.35;
god.position.y=Math.sin(t/1400)*.09-.22;ring2.rotation.z=t/9000;ring.rotation.z=Math.floor(t/700)*.035;
const jerk=t%6400;head.rotation.z=jerk>5200&&jerk<5900?.55:Math.sin(t/2600)*.06;grin.visible=jerk>5450&&jerk<5620;
g1.material.opacity=grin.visible?.25:.75+Math.random()*.15;
for(const q of eyesH){q.e.rotation.z=-ring.rotation.z;q.e.scale.y=(t+q.p)%4100<160?.08:1}})();
// 组织成员：同样的白袍、徽记与长手，各有各的头和光环
const extra=god.children.slice(),faceB=head.children[0],ringC=ring.children.slice();
const std2=(c,m=.1,r=.8)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,flatShading:true,side:2,emissive:c,emissiveIntensity:.12});
const sig=put(new T.TorusGeometry(.2,.035,3,3),flat(0xffd070),0,.72,.66);put(new T.SphereGeometry(.07,6,5),flat(0xffd070),0,.72,.66);
const mem=Array.from({length:5},()=>{const h=new T.Group(),r=new T.Group();head.add(h);ring.add(r);return{h,r}});
const H=(i,geo,m,x=0,y=0,z=0)=>put(geo,m,x,y,z,mem[i].h),Rg=(i,geo,m,x=0,y=0,z=0)=>put(geo,m,x,y,z,mem[i].r),sph=(r,a=10,b=8)=>new T.SphereGeometry(r,a,b),box=(x,y,z)=>new T.BoxGeometry(x,y,z),dark=flat(0x050305);
// 0 守盐人：鸟嘴面具，盐晶光环
H(0,sph(.5),std2(0x2a2420));const beak=H(0,new T.ConeGeometry(.24,1.15,6),std2(0xd8ccb0),0,-.3,.75);beak.rotation.x=2.1;
for(const s of[-1,1])H(0,sph(.13,8,6),flat(0xbfe8ff),s*.21,.1,.43);H(0,new T.CylinderGeometry(.85,.85,.05,12),std2(0x14100e),0,.4,0);H(0,new T.CylinderGeometry(.34,.45,.55,9),std2(0x14100e),0,.68,0);
for(let k=0;k<14;k++){const a=k/14*6.283;Rg(0,new T.OctahedronGeometry(k%2?.1:.2),flat(0xf2f8ff,.9),Math.cos(a)*1.35,Math.sin(a)*1.35,0)}
// 1 锈甲卫士：空头盔，缝里只有两点火
H(1,new T.CylinderGeometry(.5,.56,1,8),std2(0x7a4428,.7,.55));H(1,sph(.5,8,5),std2(0x8a5030,.7,.5),0,.5,0).scale.y=.6;H(1,box(.82,.13,.1),dark,0,.08,.52);
for(const s of[-1,1]){H(1,sph(.045,5,4),flat(0xff6a20),s*.2,.08,.58);const o=H(1,new T.ConeGeometry(.12,.8,5),std2(0x5a2c18,.6),s*.55,.65,0);o.rotation.z=-s*.7}
for(let k=0;k<12;k++){const a=k/12*6.283,o=Rg(1,new T.TorusGeometry(.17,.045,4,8),std2(0x9a5830,.8,.4),Math.cos(a)*1.3,Math.sin(a)*1.3,0);o.rotation.set(0,k%2?1.2:0,a)}
// 2 瘟疫炼金师：没有脸的兜帽，绕头的药瓶
H(2,sph(.42),dark);const hd=H(2,new T.SphereGeometry(.66,11,8,0,6.283,0,2.1),std2(0x26382a),0,.08,-.06);hd.rotation.x=-.85;
for(let k=0;k<3;k++)H(2,sph(.06,6,5),flat(0x80ff60),(k-1)*.17,k==1?.16:.02,.42);
for(let k=0;k<7;k++){const a=k/7*6.283,x=Math.cos(a)*1.3,y=Math.sin(a)*1.3;Rg(2,sph(.17,7,6),flat(k%2?0x70e050:0xd8d040,.75),x,y,0);Rg(2,new T.CylinderGeometry(.05,.06,.22,6),std2(0xc8d8d0),x,y+.22,0)}
// 3 铝面祭司：光滑金属假面，半酸半碱的环
H(3,sph(.5,14,10),std2(0xc8ced8,.9,.25)).scale.set(.85,1.25,.6);for(const s of[-1,1])H(3,box(.2,.035,.05),dark,s*.17,.12,.31);H(3,box(.03,.5,.04),dark,0,-.2,.31);
for(const s of[0,1]){const o=Rg(3,new T.TorusGeometry(1.3,.09,4,18,3),flat(s?0x50a0ff:0xff5040));o.rotation.z=1.64+s*3.14}
// 4 双面沙漏：头是一只沙漏，上下各一张脸
for(const s of[-1,1]){H(4,new T.ConeGeometry(.42,.6,9,1,true),flat(0xdff4ff,.35),0,s*.3,0).rotation.x=s>0?3.14159:0;H(4,new T.ConeGeometry(.24,.26,9),flat(s>0?0xff7030:0x60b0ff),0,s*.14+(s<0?-.3:.0),0);H(4,new T.CylinderGeometry(.5,.5,.09,10),std2(0x8a6a30,.7,.4),0,s*.64,0);
for(const e of[-1,1])H(4,sph(.04,5,4),dark,e*.12,s*.36,.34);Rg(4,new T.TorusGeometry(1.2+(s>0?.25:0),.025,3,30,4.2),flat(s>0?0xff8040:0x70c0ff)).rotation.z=s*1.3}
const robes=[0xd8d0bc,0x8a5a40,0x566a50,0xc4ccd8,0x9a88b0,0xe9e4d6];
(function cast(){requestAnimationFrame(cast);const k=kind|0,boss=k>4;robe.color.setHex(robes[k]);robe.emissive.setHex(robes[k]).multiplyScalar(.18);
mem.forEach((m,i)=>m.h.visible=m.r.visible=i==k);faceB.visible=boss;ringC.forEach(o=>o.visible=boss);back6.forEach(o=>o.visible=boss);if(!boss){g1.material.opacity=0;grin.visible=false}})();
// 各成员专属动作；atkT / hitT 为出手、受击计时
let spin=0;(function move(t=0){requestAnimationFrame(move);const k=kind|0,m=mem[k]||mem[0],s=t/1000,p=t%7000;spin+=.004+atkT*.09;
if(k<5){m.r.rotation.z=(k==1?-1:1)*spin;m.h.position.set(Math.sin(t*.08)*hitT*.18,0,0);m.h.rotation.set(0,Math.sin(s*.7)*.16,0)}
if(k==0){const q=p>5600&&p<6200?Math.sin((p-5600)/600*6.283*2):0;m.h.rotation.x=Math.abs(q)*.35}
if(k==1){const q=p>4800&&p<6400?Math.sin((p-4800)/1600*3.14159):0;m.h.position.y=q*.4;m.h.rotation.y+=q*1.2}
if(k==2)m.r.children.forEach((o,i)=>o.position.z=Math.sin(s*2.4+(i>>1))*.18);
if(k==3){m.h.rotation.z=Math.round(Math.sin(s*.8)*2)*.14;m.r.children.forEach((o,i)=>o.scale.setScalar(1+Math.sin(s*1.6+i*3.14)*.06))}
if(k==4){const q=Math.min(1,Math.max(0,(p-5800)/900));m.h.rotation.z=(Math.floor(t/7000)+q*q*(3-2*q))*3.14159;m.r.children.forEach((o,i)=>o.rotation.z=(i?-1:1)*spin*2)}
fan.rotation.z=Math.sin(s*1.3)*.05;fan.position.y=-.55+Math.sin(atkT*3.14159)*.6})();
rd.setPixelRatio(.55);rd.domElement.style.imageRendering='pixelated';X.res=r=>rd.setPixelRatio(.55*Math.min(r,1.4));
}
return{...X,enemy(i){kind=i;dead=0;gear.forEach((g,n)=>g.visible=n==i);rim.color.set(rimC[i]);cloth.color.set([0xd8d0c8,0xd09878,0x90c890,0xb8d8e8,0xc8a8d8,0x88a0a0][i]);eyeM.color.set(eyeC[i]);eyes.forEach(e=>e.visible=i!=2&&i!=3);hoodRim.visible=i!=1&&i!=4},
hit(){hitT=1},attack(){atkT=1},die(){dead=.01;puff(120,[eyeC[kind],0x303038],{out:1.6,up:1.6,life:2.6,s:.35,delay:.8,r:1,y:.8})},gas(c){gasCols=c},temp(v){temp=v},fx(t,c){fxm[t](c)},precip(c){pre.visible=!!c;if(!c)return;pre.material.color.set(c);const a=pre.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setXYZ(i,rnd(1.7),-.5-Math.random()*.4,rnd(1.7));a.needsUpdate=true},
show(keys){if(keys.join()==key)return;key=keys.join();shown.forEach(m=>sc.remove(m));shown=keys.map(k=>{const m=mol(k);m.scale.setScalar(.01);sc.add(m);return m})},
react(keys,prods,color){this.show([]);liqM.color.set(color);liqGlow.set(color).multiplyScalar(.35);core.color.set(color);
keys.forEach((k,i)=>atoms(k).forEach((n,j)=>fling(n,V((i?1:-1)*2.2+j*.2,.3,0),core0,.4,0)));
setTimeout(()=>kick=1,400);
prods.flatMap(atoms).forEach((n,i,a)=>{const g=i/a.length*6.283;fling(n,core0,V(Math.cos(g)*2.4,.4+Math.sin(g)*1.3,rnd(2)),1.1,.45,1)})}}
}catch(e){return null}})();
