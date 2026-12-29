// 动画速度：用一套“虚拟时钟”，3D、粒子、卡牌和等待时间一起变快变慢（声音不变）
let SPD=1;try{SPD=+localStorage.getItem('hx-speed')||1}catch(e){}
(()=>{const real=performance.now.bind(performance),raf=window.requestAnimationFrame.bind(window),st=window.setTimeout.bind(window),iv=window.setInterval.bind(window);
let base=real(),virt=base;const now=()=>virt+(real()-base)*SPD;performance.now=now;
window.requestAnimationFrame=f=>raf(()=>f(now()));window.setTimeout=(f,ms,...a)=>st(f,(ms||0)/SPD,...a);
window.setSpeed=v=>{virt=now();base=real();SPD=v;try{localStorage.setItem('hx-speed',v)}catch(e){}};
iv(()=>document.getAnimations&&document.getAnimations().forEach(a=>{if(a.playbackRate!==SPD)a.playbackRate=SPD}),60)})();
const SPEEDS=[[.6,'慢'],[1,'正常'],[1.5,'快'],[2.5,'很快']];
addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('set-speed');if(!b)return;
const show=()=>b.textContent='动画速度：'+(SPEEDS.find(s=>s[0]==SPD)||SPEEDS[1])[1];
b.onclick=()=>{const i=SPEEDS.findIndex(s=>s[0]==SPD);setSpeed(SPEEDS[(i+1)%SPEEDS.length][0]);show()};show()});
