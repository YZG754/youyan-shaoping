// 降临者的仪式演出（取自单机版噩梦模式）
// 全屏演出：只看不挡，点击可以穿透过去
function apo(kind,lines,ms){document.querySelectorAll('.apo').forEach(e=>e.remove());
const d=document.createElement('div');d.className='apo '+kind;d.style.setProperty('--ms',ms+'ms');
// 版画风仪式：符文法阵、蜡烛、触手、群眼、余烬
const R=Math.random,P=(r,a)=>(50+Math.cos(a)*r).toFixed(2)+' '+(50+Math.sin(a)*r).toFixed(2),
line=(p,t,c='')=>`<path class="d ${c}" pathLength="1" style="animation-delay:${t}s" d="${p}"/>`,ring=(r,t,c)=>line(`M50 ${50-r}a${r} ${r} 0 1 1 -.01 0`,t,c),
poly=(n,step,r)=>[...Array(n+1)].map((_,i)=>(i?'L':'M')+P(r,i*step*6.2832/n-1.5708)).join(''),
eye=(x,y,w,t,c='')=>`<g transform="translate(${x} ${y}) scale(${w/44})"><g class="lid ${c}" style="animation-delay:${t}s"><path class="ball" d="M-22 0Q0 -19 22 0Q0 19 -22 0Z"/><circle r="9.5"/>${[...Array(16)].map((_,i)=>`<path class="fine" d="M${Math.cos(i*.393)*4} ${Math.sin(i*.393)*4}L${Math.cos(i*.393)*9} ${Math.sin(i*.393)*9}"/>`).join('')}<path class="slit" d="M0 -8Q3.6 0 0 8Q-3.6 0 0 -8Z"/><circle class="glint" cx="3" cy="-3" r="1.3"/>${[-2,-1,0,1,2].map(i=>`<path class="fine" d="M${i*8} ${-9.5+i*i*1.3}l${i*1.6} -5"/>`).join('')}</g></g>`;
let ticks='';for(let i=0;i<72;i++)ticks+=`M${P(44.5,i*.0873)}L${P(i%6?45.8:47.5,i*.0873)}`;
const moons=[...Array(6)].map((_,i)=>{const[x,y]=P(38,i*1.0472-1.5708).split(' ');return`<circle class="seal" cx="${x}" cy="${y}" r="3.2"/><circle cx="${+x+(i-2.5)*.6}" cy="${y}" r="2" fill="var(--ink)"/>`}).join('');
const runes='ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';
// 从两侧和下方爬进来的触手，带一排吸盘
// 由粗到细的脊线：沿途转向越来越快，尖端自然卷起来
const H=100*innerHeight/innerWidth,tent=(x,y,ang,len,curl,w,t)=>{const L=[],Rr=[],S_=[];let px=x,py=y;
for(let i=0;i<=40;i++){const u=i/40,a=ang+Math.sin(u*5+t*9)*.35+curl*u*u*u*4.2,r=w*Math.pow(1-u,.8)+.15,nx=-Math.sin(a),ny=Math.cos(a);
L.push((px+nx*r).toFixed(1)+' '+(py+ny*r).toFixed(1));Rr.unshift((px-nx*r).toFixed(1)+' '+(py-ny*r).toFixed(1));
if(i%3==1&&i<34)S_.push(`<ellipse class="suck" style="animation-delay:${(t+u).toFixed(2)}s" cx="${px+nx*r*.45*curl}" cy="${py+ny*r*.45*curl}" rx="${r*.34}" ry="${r*.26}" transform="rotate(${a*57.3} ${px+nx*r*.45*curl} ${py+ny*r*.45*curl})"/>`);
px+=Math.cos(a)*len/40;py+=Math.sin(a)*len/40}
return`<g class="arm" style="transform-origin:${x}px ${y}px;animation-delay:${(-t*4).toFixed(2)}s"><g class="grow" style="transform-origin:${x}px ${y}px;animation-delay:${t}s"><path class="flesh" d="M${L.join('L')}L${Rr.join('L')}Z"/>${S_.join('')}</g></g>`};
let arms='';for(const d of[1,-1]){const X=d>0?-4:104,A=v=>d>0?v:3.1416-v;
[[.12,-.1,34,1,3.2],[.4,.25,30,-1,2.6],[.68,-.35,40,1,4.4],[.96,-.75,52,-1,6]].forEach(([fy,an,len,c,w],i)=>arms+=tent(X,H*fy,A(an),len,c*d,w,.12*i+(d<0?.07:0)))}
const candles=[...Array(9)].map((_,i)=>{const a=i*.698-1.5708;return`<span class="candle" style="left:${50+Math.cos(a)*50}%;top:${50+Math.sin(a)*50}%;--t:${.2+i*.13}s"><i></i></span>`}).join('');
const words=t=>[...t].map((c,i)=>`<em style="animation-delay:${(.9+i*Math.min(.05,1.2/t.length)).toFixed(2)}s">${c==' '?'&nbsp;':c}</em>`).join('');
d.innerHTML=`<svg class="arms" viewBox="0 0 100 ${H}">${arms}</svg><canvas></canvas>
<div class="altar"><svg viewBox="0 0 100 100">
<g class="turn">${ring(49,0)}${ring(47.8,.1,'fine')}${line(ticks,.25,'fine')}</g>
<g class="turn back"><defs><path id="rp" d="M50 8.5a41.5 41.5 0 1 1 -.01 0"/></defs><text class="rune"><textPath href="#rp" textLength="258">${[...Array(52)].map(()=>runes[R()*runes.length|0]).join('')}</textPath></text>${ring(44,.3,'fine')}${ring(39.8,.4)}</g>
<g class="turn slow">${line('M'+P(38,-1.5708)+'L'+P(38,.524)+'L'+P(38,2.618)+'Z',.5)}${line('M'+P(38,.524-1.5708)+'L'+P(38,2.618-1.5708)+'L'+P(38,4.712-1.5708)+'Z',.65)}${moons}</g>
<g class="turn back">${line(poly(5,2,25),.8,'fine')}${ring(26.5,.9)}</g>
${eye(50,50,34,.9,'main')}${[0,1,2,3,4].map(i=>{const[x,y]=P(19,i*1.2566+1.5708).split(' ');return eye(+x,+y,7.5,1.5+i*.14)}).join('')}
</svg>${candles}</div>
<div class="words"><b></b><b></b><p>${words(lines[0])}</p><hr><p>${words(lines[1])}</p></div><small class="skip">点两下跳过</small>`;
requestAnimationFrame(()=>{const c=d.querySelector('canvas');if(!c)return;const g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
const col=getComputedStyle(d).getPropertyValue('--ink'),E=[...Array(90)].map(()=>({x:R()*c.width,y:R()*c.height,v:.3+R()*1.3,r:.6+R()*1.8,p:R()*6}));
(function f(t){if(!d.isConnected)return;g.clearRect(0,0,c.width,c.height);g.fillStyle=col;for(const e of E){e.y+=kind=='lose'?e.v:-e.v;if(e.y<0)e.y=c.height;if(e.y>c.height)e.y=0;g.globalAlpha=.25+.55*Math.abs(Math.sin(t/400+e.p));g.beginPath();g.arc(e.x+Math.sin(t/900+e.p)*14,e.y,e.r,0,7);g.fill()}requestAnimationFrame(f)})(0)});
if(S&&kind=='deny')S.loom();
document.body.append(d);let taps=0,last=0;
d.addEventListener('click',e=>{e.stopPropagation();const n=Date.now();taps=n-last<900?taps+1:1;last=n;
if(taps>=2)d.remove();else d.querySelector('.skip').textContent='再点一下跳过'});setTimeout(()=>d.classList.add('gone'),ms-700);setTimeout(()=>d.remove(),ms)}
