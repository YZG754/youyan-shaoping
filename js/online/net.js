// 联机：账号、大厅、房间、对局事件播放
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(){try{return JSON.parse(localStorage.getItem('hx-token'))}catch(e){return null}},set(v){try{v?localStorage.setItem('hx-token',JSON.stringify(v)):localStorage.removeItem('hx-token')}catch(e){}}};
let ws=null,user=null,room=null,rooms=[],screen='',pendingName='',wantSkin=false,sess=store.get(),dead=false;
let G=null; // 当前对局 {seat,players,ranked,deadline,over,result}
const send=o=>{if(new URLSearchParams(location.search).get('watch')&&!['watch','ping'].includes(o.t))return false;if(ws&&ws.readyState==1){ws.send(JSON.stringify(o));return true}return false};
// 主页按钮的线条图标
const ICON={fr:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 5a3.3 3.3 0 0 1 0 6.3M18 14.6c2.2.7 3.6 2.6 3.6 5.4"/>',
  rec:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 11h7M9 15h7"/>',skin:'<path d="M4 5c5-2 11-2 16 0v6c0 5-3.5 8-8 10-4.500-2-8-5-8-10z"/><path d="M8.5 10h2M13.500 10h2M9 15c2 1.400 4 1.400 6 0"/>',
  'atlas-btn':'<path d="M9 3h6M10 3v6l-5 9c-.8 1.600.3 3 2 3h10c1.700 0 2.800-1.400 2-3l-5-9V3"/><path d="M7.500 15h9"/>','help-btn':'<path d="M12 6c-2-1.500-5-2-9-1.500v14c4-.5 7 0 9 1.500 2-1.500 5-2 9-1.500v-14c-4-.5-7 0-9 1.500zM12 6v14"/>',
  'set-btn':'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
const serverBase=()=>(window.SERVER||location.origin).replace(/\/$/,'');
function face(p,cls=''){if(p.toyAvatar&&p.av==0)return`<img class="av ${cls}" src="${esc(p.toyAvatar)}" alt="">`;if(p.av==-1)return`<img class="av ${cls}" src="${serverBase()}/avatar/${+p.uid}?v=${+p.pic}" alt="">`;
  return portrait(p.av>0?p.av-1:+p.skin||0,cls)}
const portrait=(i,cls='')=>`<img class="av ${cls}" src="${serverBase()}/assets/avatars/skin${i}.jpg" alt="">`;
// 时间一律按玩家设备的系统时间和时区显示
const clockText=at=>{const d=new Date(at),two=n=>String(n).padStart(2,'0');return(d.toDateString()==new Date().toDateString()?'':(d.getMonth()+1)+'/'+d.getDate()+' ')+two(d.getHours())+':'+two(d.getMinutes())};
const ago=t=>{if(!t)return'离线';const m=Math.floor((Date.now()-t)/60000);return m<1?'刚刚在线':m<60?m+' 分钟前在线':m<1440?Math.floor(m/60)+' 小时前在线':m<43200?Math.floor(m/1440)+' 天前在线':'很久没上线'};
const rankTag=p=>{const r=RANKS[rankOf(p)];return`<i class="rank" style="--c:${r.c}">${r.n}</i>`};
function toast(t){const d=document.createElement('div');d.textContent=t;$('toast').append(d);setTimeout(()=>d.remove(),3200)}
function show(name,html,cls=''){const same=screen==name;screen=name;setTimeout(chatSync);const n=$('net');n.className='ov home '+cls+(same?' still':'');n.innerHTML=`<div class="home-box">${html}</div>`;n.style.display='flex';document.body.classList.add('menu');n.scrollTop=0;return n}
const hideNet=()=>{screen='';setTimeout(chatSync);$('net').style.display='none';document.body.classList.remove('menu')};
const click=(id,f)=>{const e=$(id);if(e)e.onclick=()=>{sfx('pick');f()}};
const submit=(id,f)=>{$(id).onsubmit=e=>{e.preventDefault();startAudio();f()}};
function setSkin(i){if(!S)return;S.deity(false);S.enemy(i==6?0:i);if(i==6)S.deity(true)}

// ---- 连接 ----
let probedBase=null;
async function resolveBase(){
  if(window.SERVER)return window.SERVER;
  if(probedBase)return probedBase;
  const origin=location.protocol.startsWith('http')?location.origin:'';
  if(!origin||!window.FALLBACK_SERVER)return probedBase=origin;
  try{const r=await fetch(origin+'/health',{cache:'no-store'});if(r.ok&&(await r.text()).trim()=='ok')return probedBase=origin}catch(e){}
  return probedBase=window.FALLBACK_SERVER;
}
async function connect(){
  const base=await resolveBase();
  if(!base){show('nosrv','<h1>幽焰烧瓶</h1><p class="sub">联机版需要通过服务器打开。<br>启动服务器后访问它的网址，或在 js/config.js 里填服务器地址。</p>');return}
  show('conn','<h1>幽焰烧瓶</h1><p class="sub">正在连接服务器…</p>');
  ws=new WebSocket(base.replace(/^http/,'ws').replace(/\/$/,'')+'/ws');
  ws.onopen=()=>{const watchRoom=new URLSearchParams(location.search).get('watch');if(watchRoom){user={name:'观战',uid:0,pts:0,skin:0,best:0};document.getElementById('ctl').style.display='none';document.getElementById('hand').style.pointerEvents='none';const bk=document.createElement('button');bk.textContent='返回后台';bk.style.cssText='position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:99;padding:8px 18px;border-radius:99px;background:#000a;color:#ffe9b0;border:1px solid #ffe9b066;cursor:pointer';bk.onclick=()=>location.href='/admin';document.body.append(bk);send({t:'watch',no:watchRoom,seat:+new URLSearchParams(location.search).get('seat')||0,token:new URLSearchParams(location.hash.slice(1)).get('t')||localStorage.getItem('hxadmin')||prompt('admin token')||''})}else if(sess)send({t:'token',name:sess.name,token:sess.token});else nameScreen()};
  ws.onmessage=e=>{const m=JSON.parse(e.data);ON[m.t]?.(m)};
  ws.onclose=()=>{if(dead)return;queue.length=0;room=null;show('conn','<h1>连接断开</h1><p class="sub">正在重新连接…对局中 60 秒内回来可以继续</p>');setTimeout(connect,2000)}}
setInterval(()=>send({t:'ping'}),20000);

// ---- 登录 ----
function nameScreen(){show('name',`<h1>幽焰烧瓶</h1><p class="sub">联机对战 · 先给自己取个名字</p>
<form id="f"><input id="in" maxlength="12" placeholder="2–12 个字" autocomplete="username" required><button class="btn go big">下一步</button></form>`);
  submit('f',()=>send({t:'check',name:$('in').value}));const bk=document.createElement('button');bk.className='btn big';bk.textContent='⇄ 切换单人 / 联机';bk.onclick=()=>location.href='index.html';$('net').querySelector('.home-box').append(bk)}
function pwScreen(name,exists){pendingName=name;show('pw',`<h1 class="small">${exists?'登录':'注册账号'}</h1>
<p class="sub">${exists?'“'+esc(name)+'”已经注册过，请输入密码。不是你的账号就换个名字。':'给“'+esc(name)+'”设一个密码（6 位以上）。请记好，忘了找不回来。'}</p>
<form id="f"><input name="u" value="${esc(name)}" autocomplete="username" hidden><input id="pw" type="password" ${exists?'':'minlength="6"'} maxlength="64" placeholder="密码" autocomplete="${exists?'current':'new'}-password" required>
${exists?'':'<input id="pw2" type="password" placeholder="再输一次" autocomplete="new-password" required>'}<button class="btn go big">${exists?'登录':'注册'}</button></form>
<button class="btn big" id="back">换个名字</button>`);
  click('back',nameScreen);
  submit('f',()=>{const p=$('pw').value;if(!exists&&p!=$('pw2').value)return toast('两次密码不一样');wantSkin=!exists;send({t:exists?'login':'register',name,password:p})})}

// ---- 皮肤与主页 ----
function skinScreen(first,view=user.skin){const open=rankOf(user.best);setSkin(view);
  show('skin',`<h1 class="small">选择皮肤</h1><p class="sub">对手看到的就是这个形象</p><div class="skins">${RANKS.map((r,i)=>`<button class="skin${i==view?' on':''}${i>open?' lock':''}" data-i="${i}" style="--c:${r.c}">${r.skin}<small>${i>open?'🔒 '+r.n+' 解锁':r.n}</small></button>`).join('')}</div>
<button class="btn go big" id="ok" ${view>open?'disabled':''}>${view>open?RANKS[view].pts+' 分解锁':'就用这个'}</button>`,'low');
  $('net').querySelectorAll('.skin').forEach(b=>b.onclick=()=>{sfx('pick');skinScreen(first,+b.dataset.i)});
  click('ok',()=>{send({t:'skin',i:view});user.skin=view;home()})}
function progress(u){const i=rankOf(u.pts),a=RANKS[i],b=RANKS[i+1];return`<div class="prog"><i style="width:${b?Math.min(100,(u.pts-a.pts)/(b.pts-a.pts)*100):100}%;background:${a.c}"></i></div><small>${b?'距离'+b.n+'还差 '+(b.pts-u.pts)+' 分':'已是最高段位'}</small>`}
function home(){if(invite&&!room){send({t:'join',no:invite});invite=''}G=null;me=null;setBossMusic(false);send({t:'lobby',on:false});if(room)return roomScreen();setSkin(user.skin);
  show('home',`<h1>幽焰烧瓶</h1><button class="card-me" id="prof">${face(user,'big')}<span class="me-info"><span class="me-name"><b>${esc(user.name)}</b>${rankTag(user.pts)}</span><span class="me-score">${user.pts} 分 · ${user.wins} 胜 ${user.losses} 负 · UID ${user.uid}</span>${progress(user)}</span><span class="me-go">›</span></button>
<button class="btn go big" id="play">开始游戏</button>
<div class="tiles">${[['fr','好友','fr-open'],['rec','对局记录'],['skin','换皮肤'],['atlas-btn','反应图鉴'],['help-btn','玩法说明'],['set-btn','设置']].map(([id,t,c])=>`<button class="tile ${c||''}" id="${id}">${icon(id)}<span>${t}</span>${c?'<i></i>':''}</button>`).join('')}</div>
<button class="link" id="out">退出登录</button>`,'hm');
  click('play',lobby);click('rec',recordsScreen);click('prof',profileScreen);bindFriends();click('skin',()=>skinScreen());click('atlas-btn',()=>{renderAtlas();$('atlas').style.display='flex'});
  click('help-btn',openHelp);click('set-btn',openSettings);click('out',()=>{send({t:'logout',token:sess?.token})})}

// ---- 大厅 ----
let lbTab='open';const asked=new Map(); // 房间号 -> 发请求的时间
const FILTERS={open:['可加入',r=>r.players.length<2&&!r.playing],all:['全部',()=>true],ranked:['段位赛',r=>r.ranked],casual:['休闲',r=>!r.ranked]};
function lobby(){if(room)return roomScreen();setBossMusic(false);send({t:'lobby',on:true});
  show('lobby',`<div class="lb-head"><div class="lb-top"><button class="btn" id="back" aria-label="返回">←</button><h2>对战大厅</h2><button class="btn" id="byno">房间号</button><button class="btn go" id="mk">＋ 创建</button></div><div class="lb-tabs" id="tabs"></div></div><div id="rooms"></div>`,'wide');
  click('back',home);click('byno',joinScreen);click('mk',()=>createScreen());drawRooms()}
const tags=r=>[r.ranked?'段位赛':'休闲',r.hp+' 血',r.limit?r.limit+' 秒/回合':'不限时',!r.ranked&&r.deck=='basic'&&'基础牌组',!r.ranked&&r.rule>=0&&'场地·'+RULES[r.rule].n,!r.ranked&&r.gear>=0&&GEARS[r.gear].n,r.approve&&'需同意'].filter(Boolean).map(t=>`<u>${t}</u>`).join('');
function roomCard(r){const host=r.players[0],full=r.players.length>=2,sent=Date.now()-(asked.get(r.no)||0)<30000;
  const meta=[r.hp+' 血',r.limit?r.limit+' 秒':'不限时',!r.ranked&&r.deck=='basic'&&'基础牌组',!r.ranked&&r.rule>=0&&RULES[r.rule].n,!r.ranked&&r.gear>=0&&GEARS[r.gear].n,r.approve&&'需同意'].filter(Boolean).join(' · ');
  const who=p=>`${face(p,'mini')}${esc(p.name)} ${rankTag(p.pts)}${p.on?'':'<em>离线</em>'}`;
  return`<div class="room ${r.ranked?'ranked':''} ${full||r.playing?'off':''}">
<div class="lb-info"><div class="lb-name"><b>${esc(r.name)}</b><span>#${r.no}</span></div>
<div class="lb-who">${who(host)}${r.players[1]?`<span class="vs">VS</span>${who(r.players[1])}`:''}</div>
<div class="lb-meta"><u>${r.ranked?'段位赛':'休闲'}</u>${meta}</div></div>
<button class="btn ${full||r.playing||sent?'':'go'}" data-no="${r.no}" ${full||r.playing||sent?'disabled':''}>${r.playing?'对战中':full?'已满':sent?'已发送':'申请加入'}</button></div>`}
function drawRooms(){if(screen!='lobby')return;const el=$('rooms');el.classList.toggle('still',el.children.length>0);
  $('tabs').innerHTML=Object.entries(FILTERS).map(([k,[n,f]])=>`<button class="${k==lbTab?'on':''}" data-f="${k}">${n}<small>${rooms.filter(f).length}</small></button>`).join('');
  $('tabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{sfx('pick');lbTab=b.dataset.f;el.innerHTML='';drawRooms()});
  const list=rooms.filter(FILTERS[lbTab][1]);
  el.innerHTML=list.map(roomCard).join('')||`<div class="lb-empty"><p>${rooms.length?'这一类暂时没有房间':'现在没有公开的房间'}</p><button class="btn go" id="mk2">创建一个房间</button></div>`;
  click('mk2',()=>createScreen());
  el.querySelectorAll('button[data-no]').forEach(b=>b.onclick=()=>{sfx('pick');asked.set(b.dataset.no,Date.now());send({t:'request',no:b.dataset.no});drawRooms();setTimeout(drawRooms,30100)})}
function joinScreen(){send({t:'lobby',on:false});show('join',`<h1 class="small">输入房间号</h1><form id="f"><input id="in" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" placeholder="6 位数字" required><button class="btn go big">进入</button></form><button class="btn big" id="back">返回大厅</button>`);
  click('back',lobby);submit('f',()=>send({t:'join',no:$('in').value}))}
function createScreen(edit){send({t:'lobby',on:false});const cur=edit?room:{public:true,ranked:true,approve:false,limit:90,hp:60,rule:-1,gear:-1,deck:'all'},opt=(v,t,d)=>`<option value="${v}"${v===d?' selected':''}>${t}</option>`,
  sel_=(id,label,list,d)=>`<label>${label}<select id="${id}">${list.map(([v,t])=>opt(v,t,d)).join('')}</select></label>`,chk=(id,label,d)=>`<label class="chk"><input type="checkbox" id="${id}"${d?' checked':''}>${label}</label>`;
  show(edit?'edit':'create',`<h1 class="small">${edit?'房间设置':'创建房间'}</h1><form id="f"><label>房间名<input id="o-name" maxlength="16" placeholder="${esc(user.name)} 的房间" value="${edit&&!cur.auto?esc(cur.name):''}"></label>
${chk('o-public','在大厅展示',cur.public)}${chk('o-ranked','段位赛（计分）',cur.ranked)}${chk('o-approve','加入需要我同意',cur.approve)}
${sel_('o-limit','回合时限',[[60,'60 秒'],[90,'90 秒'],[0,'不限（仅休闲）']],cur.limit)}
${sel_('o-hp','血量',[[40,'40（快局）'],[60,'60'],[90,'90（长局）']],cur.hp)}
${sel_('o-rule','场地',[[-1,'随机'],...RULES.map((r,i)=>[i,r.n])],cur.rule)}
${sel_('o-gear','开局仪器',[[-1,'随机'],...GEARS.map((g,i)=>[i,g.n])],cur.gear)}
${sel_('o-deck','牌组',[['all','全部'],['basic','基础']],cur.deck)}
<p class="sub" id="note"></p><button class="btn go big">${edit?'保存':'创建'}</button></form><button class="btn big" id="back">${edit?'返回房间':'返回大厅'}</button>`);
  const sync=()=>{const r=$('o-ranked').checked;for(const id of['o-hp','o-rule','o-gear','o-deck'])$(id).disabled=r;$('note').textContent=r?'段位赛固定 60 血、全部牌组、随机场地和仪器':'休闲房不影响段位分'};
  $('o-ranked').onchange=sync;sync();click('back',edit?roomScreen:lobby);
  submit('f',()=>{send({t:edit?'config':'create',opts:{name:$('o-name').value,public:$('o-public').checked,ranked:$('o-ranked').checked,approve:$('o-approve').checked,
    limit:+$('o-limit').value,hp:+$('o-hp').value,rule:+$('o-rule').value,gear:+$('o-gear').value,deck:$('o-deck').value}});if(edit)roomScreen()})}

// ---- 房间 ----
function bindChat(){const b=$('net').querySelector('.chat-open');if(!b)return;if(!room)return b.remove();b.onclick=()=>{sfx('pick');openChat()};setTimeout(chatSync)}
function roomScreen(){const r=room,host=r.host==user.name,[a,b]=r.players;setSkin(r.players.find(p=>p.name!=user.name)?.skin??user.skin);
  const slot=p=>p?`<div class="slot">${face(p)}<b>${esc(p.name)}</b>${rankTag(p.pts)}<small>${p.pts} 分 · ${RANKS[p.skin].skin}${p.on?'':' · 离线'}</small><small class="${p.name==r.host?'owner':''}">${p.name==r.host?'👑 房主':r.ready?'已准备':'未准备'}</small>${p.uid!=user.uid?`<button class="btn mini add" data-uid="${p.uid}">加好友</button>`:''}</div>`:'<div class="slot empty">等待对手…</div>';
  show('room',`<h1 class="small">${esc(r.name)}</h1><p class="sub">房间号 <b class="no">${r.no}</b> <button class="btn mini" id="copy">复制</button>${r.public?'':' · 未在大厅展示'}</p>
<div class="slots">${slot(a)}<span class="vs">VS</span>${slot(b)}</div><div class="tags">${tags(r)}</div>
${host?`<button class="btn go big" id="start" ${b&&r.ready?'':'disabled'}>${!b?'等待对手加入':r.ready?'开始对战':'等对手准备'}</button><div class="pair"><button class="btn big" id="cfg">⚙ 房间设置</button>${b?'<button class="btn big" id="kick">请出对手</button>':''}</div>`:`<button class="btn ${r.ready?'':'go'} big" id="ready">${r.ready?'取消准备':'准备'}</button>`}
<div class="pair"><button class="btn big" id="share">分享房间</button><button class="btn big chat-open">💬 聊天<i></i></button></div><div class="pair"><button class="btn big" id="skin">换皮肤</button><button class="btn big" id="leave">离开房间</button></div><button class="btn big fr-open">👥 邀请好友<i></i></button>`,'low');
  bindFriends();addButtons();
  click('share',shareRoom);bindChat();
  click('copy',()=>{navigator.clipboard?.writeText(r.no).then(()=>toast('已复制'),()=>toast(r.no))});
  click('start',()=>send({t:'start'}));click('cfg',()=>createScreen(true));click('kick',()=>send({t:'kick'}));click('ready',()=>send({t:'ready',on:!r.ready}));click('leave',()=>send({t:'leave'}));click('skin',()=>skinScreen())}

// ---- 对局 ----
const queue=[];let pumping=false,pending=false;
const nameOf=s=>G.players[s].name;
const tag=i=>{const p=G.players[i?1-G.seat:G.seat];return`${face(p,'mini')}${esc(p.name)} ${rankTag(p.pts)}`};
const canAct=()=>!!G&&!G.over&&myTurn&&!pumping&&!pending&&!new URLSearchParams(location.search).get('watch');
function refresh(){busy=!canAct();if(!me)return;render();showFlask();
  $('me').classList.toggle('turn',myTurn&&!G?.over);$('foe').classList.toggle('turn',!myTurn&&!G?.over);$('go').textContent=G&&!myTurn?'对手回合':'投入反应';$('flask').classList.toggle('wait',busy)}
function act(a){if(!canAct())return;if(send({t:'act',...a})){pending=true;sel=[];marks=null;refresh()}}
function enterBattle(m){G={seat:m.you,players:m.players,ranked:m.ranked,no:m.no,over:null,result:null,deadline:0};queue.length=0;log=m.log||[];sel=[];marks=null;me=null;dropping=false;excess=false;pending=false;
  hideNet();closeMenu();$('reqs').innerHTML='';$('hand').innerHTML='';$('msg').textContent='';send({t:'lobby',on:false});
  setSkin(G.players[1-m.you].skin);setBossMusic(G.players[1-m.you].skin==6);delete $('foe').dataset.who;delete $('me').dataset.who;if(S){S.lay([],true);S.show([])}}
function apply(s){const mine=s.p[G.seat],other=s.p[1-G.seat],had=new Set(me?me.hand.map(c=>c.id):[]);
  mine.hand.forEach(c=>{if(!had.has(c.id))c.fresh=1});mine.last=me?.last;other.last=foe?.last;other.hand=Array(other.n).fill(0);
  me=mine;foe=other;flask=s.flask;risk=s.risk;rule=s.rule;LOCK=ruleIs('凝固');fogK=s.fogK;round=s.round;quest=QUESTS[s.quest];
  if(gear!==GEARS[s.gear]||!G.geared){G.geared=1;setGear(GEARS[s.gear])}
  myTurn=s.turn==G.seat;acts=myTurn?s.acts:0;endCD=me.endCD;
  sel=sel.map(c=>me.hand.find(d=>d.id==c.id)).filter(Boolean);
  render();showFlask()}
const quick=()=>document.hidden||queue.length>60;
const PLAY={
  snap:apply,
  wait:e=>quick()?0:wait(e.ms),
  log:e=>{log.push(e.entry)},
  start:()=>{log=[];if(G.players[1-G.seat].skin==6){sfx('boom');apo('back',['Cthulhu fhtagn','降临者在桌子对面坐下了。'],3600)}},
  msg:e=>{$('msg').textContent=(e.seat!=null&&e.seat!=G.seat?nameOf(e.seat)+'：':'')+e.text},
  banner:e=>banner(e.title,e.sub,e.color,e.ms),
  sfx:e=>{sfx(e.n);if(e.n=='flash')flash('flash')},
  float:e=>float(e.seat==null?'pot':e.seat==G.seat?'me':'foe',e.text,e.color),
  hurt:e=>{const mine=e.seat==G.seat,w=mine?me:foe,el=mine?'me':'foe';w.s=Math.max(0,w.s-e.block);w.hp-=e.n-e.block;
    if(mine&&e.n>e.block){$('blood').animate([{opacity:0},{opacity:1,offset:.12},{opacity:0}],{duration:900});$('app').animate([{transform:'translate(-9px,4px)'},{transform:'translate(8px,-3px)'},{transform:'translate(-5px,2px)'},{transform:'none'}],{duration:380})}
    sfx(e.block==e.n?'shield':'hurt');float(el,e.block==e.n?'格挡':'−'+(e.n-e.block),'#ff8a7a');render()},
  hit:e=>{if(e.seat!=G.seat&&S)S.hit()},
  turn:e=>{myTurn=e.seat==G.seat;marks=null;dropping=false;excess=false;sel=[];banner(myTurn?'你的回合':nameOf(e.seat)+' 的回合',myTurn?'行动 '+e.acts+' 次':'',myTurn?'#f1c76b':'#ff6a5a',900)},
  async fly(e){const mine=e.seat==G.seat;let cards=e.cards;
    if(quick()){if(mine&&me)me.hand=me.hand.filter(c=>!cards.some(d=>d.id==c.id));return}
    const froms=cards.map(c=>{if(!mine&&S)return S.at(0,.1,-3.1);return mid(document.querySelector(`#hand [data-id="${c.id}"]`)||$(mine?'me':'foe'))});
    const ghosts=mine&&cards.some(c=>c.mys)?await revealMys(cards,froms):[];
    if(mine){me.hand=me.hand.filter(c=>!cards.some(d=>d.id==c.id));sel=[];render()}else if(S)S.attack();
    const anim=Promise.all(cards.map((c,i)=>wait(i*130).then(()=>ghosts[i]?throwGhost(ghosts[i]):fly(froms[i],`hsl(${C[c.k][2]} 65% 50%)`))));
    await Promise.race([anim,wait(2500)])},
  thrown:e=>{if(S){S.react(e.keys,[],`hsl(${C[e.keys[0]][2]},70%,55%)`);S.lay(e.keys,e.seat==G.seat)}},
  synth:e=>{float('pot','合成 '+e.got,'#ffd36a');banner(e.text,'合成牌回到手牌',e.seat==G.seat?'#f4ead6':'#ff9a8a');sfx('crystal');burst('crystal',...pot3())},
  react(e){$('msg').textContent=e.see||e.eq;if(quick())return;const[x,y]=pot3(),type=e.fx;burst(type,x,y);sfx(SND[type]||type);flash(type);if(S)S.fx(type,e.col);if(e.evap&&S){S.fx('steam');S.evap()}
    banner(e.eq,(e.see?e.see+'<br>':'')+(e.seat==G.seat?'':esc(nameOf(e.seat))+' · ')+e.eff+(e.how?'<br><small>'+e.how+'</small>':''),e.seat==G.seat?'#f4ead6':'#ff9a8a',3400);
    if(vibOn&&navigator.vibrate)navigator.vibrate(type=='boom'||type=='thermite'?[60,40,90]:30);
    if(e.d){document.body.classList.remove('shake');document.body.offsetWidth;document.body.classList.add('shake')}},
  shatter:e=>{if(S){S.shatter();S.fx('boom')}sfx('boom');burst('boom',...pot3(),1.6);flash('boom');banner('炸瓶！',esc(nameOf(e.seat))+' 受到 '+e.dmg+' 点伤害，瓶子清空','#ff7a40',2000);
    document.body.classList.remove('shake');document.body.offsetWidth;document.body.classList.add('shake')},
  async over(e){G.over=e;const win=e.winner==G.seat,god=G.players[1-G.seat].skin==6;sfx(win?'win':'lose');
    if(god){if(S)S.depart(win);apo(win?'win':'lose',win?['群星偏离了轨道','祂合上了眼。门，为你打开了。']:['Cthulhu fhtagn','你的意识沉入瓶底，祂收下了它。'],4800)}
    else if(win){if(S)S.die();burst('flash',innerWidth/2,innerHeight/3);burst('crystal',innerWidth/2,innerHeight/2,2)}
    await wait(god?4800:win?3200:900)},
  result:e=>{if(new URLSearchParams(location.search).get('watch'))return;G.result=e;user=e.profile;endScreen()}};
async function pump(){if(pumping)return;pumping=true;refresh();
  while(queue.length){const e=queue.shift(),g=G;if(!g)break;try{await PLAY[e.k]?.(e)}catch(err){console.error(err)}if(g!==G){break}}
  pumping=false;if(queue.length)return pump();refresh()}

// ---- 战报与结算 ----
function turnsHTML(list=log,seat=G.seat,name=nameOf){const t={};list.forEach(x=>(t[x.turn]=t[x.turn]||[]).push(x));
  return Object.entries(t).map(([n,list])=>`<div class="turn"><h4>第 ${n} 轮</h4>${list.map(x=>`<div class="act ${x.seat==seat?'mine':'foe'}"><p><b>${x.seat==null?'场地':esc(name(x.seat))}</b> ${x.act}</p>${x.steps.map(s=>`<div class="step"><span class="eq">${s.eq}</span>${s.see?`<span class="see">现象：${s.see}</span>`:''}${s.eff?`<span class="see">${s.eff}</span>`:''}</div>`).join('')}${x.note?`<p class="note">${x.note}</p>`:''}<p class="note">生命 ${x.hp[seat]} : ${x.hp[1-seat]} · 瓶内：${x.bottle}</p></div>`).join('')}</div>`).join('')}
const reportText=(list=log,seat=G.seat,name=nameOf)=>`幽焰烧瓶 对局记录：${name(seat)} vs ${name(1-seat)}\n`+list.map(x=>`[第${x.turn}轮] ${x.seat==null?'场地':name(x.seat)} ${x.act}${x.steps.map(s=>'\n  '+s.eq+(s.see?'（'+s.see+'）':'')+(s.eff?' '+s.eff:'')).join('')}${x.note?'\n  '+x.note:''}\n  生命 ${x.hp.join(':')}  瓶内 ${x.bottle}`).join('\n');
function panelOv(html){const o=$('menu');o.innerHTML=`<div class="home-box menu-box">${html}</div>`;o.style.display='flex';o.scrollTop=0;return o}
const closeMenu=()=>$('menu').style.display='none';
function showLog(){panelOv(`<h1 class="small">战报</h1><div class="turns">${turnsHTML()}</div><button class="btn go big">关闭</button>`);$('menu').onclick=e=>{if(e.target.closest('button'))closeMenu()}}
const REASON={ko:'',surrender:'认输',leave:'离开房间',disconnect:'掉线超时'};
const statsTable=(st,i)=>`<table class="stats"><tr><th></th><th>你</th><th>对手</th></tr>${[['剩余生命','hp'],['造成伤害','dmg'],['治疗','heal'],['护盾','shield'],['引发反应','rx'],['最高连锁','maxChain'],['最强一击','bestDmg']].map(([n,k])=>`<tr><th>${n}</th><td>${st[i][k]}</td><td>${st[1-i][k]}</td></tr>`).join('')}</table>`;
function endScreen(){const r=G.result,win=r.win,st=G.over.stats,i=G.seat;closeMenu();$('settings').style.display='none';
  show('end',`<h1>${win?'胜利':'落败'}</h1><p class="sub">${esc(user.name)} vs ${esc(G.players[1-G.seat].name)} · UID ${G.players[1-G.seat].uid}</p>${REASON[r.reason]?`<p class="sub">${win?'对方':'你'}${REASON[r.reason]}</p>`:''}
<div class="card-me"><b>${esc(user.name)}</b> ${rankTag(user.pts)}<span>${r.ranked?(r.delta>=0?'+':'')+r.delta+' 分 → ':''}${user.pts} 分</span>${progress(user)}${r.note?`<small>${r.note}</small>`:''}</div>
${r.unlocked.length?`<p class="unlock">✦ 解锁皮肤：${r.unlocked.join('、')}</p>`:''}
${statsTable(st,i)}
<div class="end-btns"><button class="btn go big" id="again">回房间</button><button class="btn big add" data-uid="${G.players[1-G.seat].uid}">＋ 加对手为好友</button><button class="btn big chat-open">💬 聊天<i></i></button><button class="btn big" id="log">查看战报</button><button class="btn big" id="cp">复制战报</button><button class="btn big" id="quit">回大厅</button></div>`);
  click('again',()=>{me=null;if(S){S.lay([],true);S.show([])}room?roomScreen():lobby()});
  bindChat();addButtons();click('log',showLog);click('cp',()=>navigator.clipboard?.writeText(reportText()).then(()=>toast('已复制'),()=>toast('复制失败')));
  click('quit',()=>{send({t:'leave'});room=null;me=null;lobby()})}

// ---- 对局记录 ----
let records=null;
function recordsScreen(){send({t:'history'});drawRecords()}
function drawRecords(){const list=records||[],wins=list.filter(h=>h.win).length;
  show('records',`<div class="lb-head"><div class="lb-top"><button class="btn" id="back" aria-label="返回">←</button><h2>对局记录</h2></div></div>
${list.length?`<p class="sub">最近 ${list.length} 局 · ${wins} 胜 ${list.length-wins} 负</p>`+list.map(h=>`<button class="rec ${h.win?'win':'lose'}" data-id="${h.id}"><b class="res">${h.win?'胜':'负'}</b>${face({uid:h.oppUid,av:h.oppAv,pic:h.oppPic,skin:h.oppSkin})}<span class="lb-info"><span class="lb-name"><b>${esc(h.opp)}</b></span><span class="lb-meta">${clockText(h.at)} · ${h.ranked?'段位赛':'休闲'} · ${h.rounds} 轮${REASON[h.reason]?' · '+(h.win?'对方':'你')+REASON[h.reason]:''}</span></span><em>${h.ranked?(h.delta>=0?'+':'')+h.delta:''}</em></button>`).join(''):`<p class="none">${records?'还没有对局记录。打完一局就会出现在这里。':'读取中…'}</p>`}`,'wide');
  click('back',home);$('net').querySelectorAll('.rec').forEach(b=>b.onclick=()=>{sfx('pick');send({t:'match',id:b.dataset.id})})}
function matchScreen(m){const name=s=>m.names[s];
  show('match',`<div class="lb-head"><div class="lb-top"><button class="btn" id="back" aria-label="返回">←</button><h2>对阵 ${esc(name(1-m.seat))}</h2><button class="btn" id="cp">复制</button></div></div>${statsTable(m.stats,m.seat)}<div class="turns">${turnsHTML(m.log,m.seat,name)}</div>`,'wide');
  click('back',drawRecords);click('cp',()=>navigator.clipboard?.writeText(reportText(m.log,m.seat,name)).then(()=>toast('已复制'),()=>toast('复制失败')))}

// ---- 服务器消息 ----
const ON={
  chat:m=>gotChat(m),
  records:m=>{records=m.list;if(screen=='records')drawRecords()},
  match:m=>{if(screen=='records')matchScreen(m)},
  name:m=>pwScreen(m.name,m.exists),
  err:m=>toast(m.text),
  info:m=>toast(m.text),
  relogin:()=>{friends=[];asks=[];$('reqs').innerHTML='';sess=null;store.set(null);user=null;room=null;G=null;me=null;nameScreen()},
  kicked:()=>{dead=true;show('kicked','<h1 class="small">已下线</h1><p class="sub">这个账号在别处登录了</p><button class="btn go big" id="re">重新登录</button>');click('re',()=>location.reload())},
  auth:m=>{if(user?.uid!=m.user.uid){records=null;friends=[];asks=[];found=null;talking=null;$('reqs').innerHTML=''}user=m.user;sess={name:user.name,token:m.token};store.set(sess);room=null;G=null;me=null;queue.length=0;if(wantSkin){wantSkin=false;skinScreen(true)}else home()},
  me:m=>{user=m.user;if(sess){sess.name=user.name;store.set(sess)}if(screen=='profile')profileScreen();else if(screen=='home')home()},
  lobby:m=>{rooms=m.rooms;drawRooms()},
  room:m=>{const had=room;room=m.room;setTimeout(chatSync);if(had&&room&&(screen=='friends'||screen=='dm'))return;if(!room&&(screen=='friends'||screen=='dm'))return;if(G&&!G.result&&room)return;
    if(screen=='end'){if(!room)G.no=null;return}
    if(room){if(screen=='edit'&&room.host==user.name)return;if(screen!='skin')roomScreen()}else if(['room','skin','edit',''].includes(screen)&&user){G=null;me=null;lobby()}},
  req:m=>{sfx('pick');const d=document.createElement('div');d.className='req';d.innerHTML=`<p><b>${esc(m.from.name)}</b> ${rankTag(m.from.pts)} 想加入你的房间</p><button class="btn go">同意</button><button class="btn">拒绝</button>`;
    const[a,b]=d.querySelectorAll('button'),done=ok=>{send({t:'reply',name:m.from.name,ok});d.remove()};a.onclick=()=>done(true);b.onclick=()=>done(false);$('reqs').append(d);setTimeout(()=>d.remove(),30000)},
  game:m=>{if(!G||G.no!=m.no||G.result||m.resume||m.ev.some(e=>e.k=='start'))enterBattle(m);G.players=m.players;G.limit=room?.limit;G.deadline=m.left?Date.now()+m.left:0;pending=false;
    queue.push(...(m.resume?m.ev.filter(e=>e.k=='snap'||e.k=='over'):m.ev));pump()},
  nope:()=>{pending=false;refresh()},
  result:m=>{queue.push({...m,k:'result'});pump()}};

// ---- 对局里的按钮（覆盖单机版同名函数：改成发给服务器） ----
function gearMenu(){if(!canAct())return;sfx('pick');const o=document.createElement('div');o.className='ov home';o.style.cssText='display:flex;z-index:30';
  o.innerHTML=`<div class="home-box" style="max-height:92vh;overflow:auto"><h1 class="small">换仪器</h1><p class="sub">瓶里的东西和不稳定度会一起搬过去 · 每回合一次</p>${GEARS.map((g,i)=>`<button class="btn big" data-i="${i}" ${g===gear||!me.gear?'disabled':''}>${g.n}${g===gear?'（使用中）':''}<small style="display:block;font-size:12px;opacity:.75;white-space:normal">${g.t}</small></button>`).join('')}<button class="btn go big" data-i="x">返回</button></div>`;
  o.onclick=e=>{const b=e.target.closest('button');if(!b)return;o.remove();if(b.dataset.i!='x')act({a:'gear',i:+b.dataset.i})};document.body.append(o)}
function gearAct(){if(acts&&me.act)act({a:'gearAct'})}
function absorb(){if(acts)act({a:'absorb'})}
$('go').onclick=()=>{if(marks||busy||!acts||!sel.length)return;act({a:'play',ids:sel.map(c=>c.id),ex:excess});excess=false};
$('ex').onclick=()=>{if(busy)return;excess=!excess;sfx('pick');render()};
$('drop').onclick=()=>{if(busy)return;dropping=!dropping;sfx('pick');render();showFlask()};
$('dump').onclick=()=>{if(!busy&&me.dump)act({a:'dump'})};
$('end').onclick=()=>{if(busy)return;if(endCD>0){$('msg').textContent='结束回合冷却中，还要 '+endCD+' 回合';return}act({a:'end'})};
$('swap').onclick=()=>{if(busy||!me.swap)return;sfx('pick');
  if(!marks){marks=[];sel=[];excess=false;render();$('msg').textContent='点选要丢掉的牌，再点一次确认'}
  else if(marks.length)act({a:'swap',ids:marks.map(c=>c.id)});else{marks=null;render();$('msg').textContent='取消换牌'}};
$('msg').onclick=()=>{if(G&&me)showLog()};
$('set-home').onclick=()=>{if(!G||G.over){$('settings').style.display='none';return toast('现在没有进行中的对局')}
  if($('set-home').dataset.sure){delete $('set-home').dataset.sure;$('set-home').textContent='认输';$('settings').style.display='none';send({t:'surrender'})}
  else{$('set-home').dataset.sure=1;$('set-home').textContent='再点一次确认认输';setTimeout(()=>{delete $('set-home').dataset.sure;$('set-home').textContent='认输'},3000)}};
setInterval(()=>{const c=$('clock');if(!G||G.over||!G.deadline||!me){c.textContent='';return}const s=Math.max(0,Math.min(G.limit||999,Math.ceil((G.deadline-Date.now())/1000)));c.innerHTML=`<span>${myTurn?'你':'对手'} ${s}s</span><i style="transform:scaleX(${Math.min(1,s/(G.limit||90))})"></i>`;c.classList.toggle('low',s<=10)},250);
// 上划出牌：按住一张牌往上划，直接投出去（选中多张时划其中一张，一起投）
let swipe=null,swiped=0;
$('hand').addEventListener('pointerdown',e=>{const b=e.target.closest('.card');swipe=b&&canAct()&&!marks?{id:+b.dataset.id,x:e.clientX,y:e.clientY,b}:null});
addEventListener('pointerup',e=>{const s=swipe;swipe=null;if(!s||!canAct()||marks)return;const up=s.y-e.clientY;if(up<60||up<Math.abs(e.clientX-s.x))return;
  const c=me.hand.find(c=>c.id==s.id);if(!c)return;swiped=Date.now();if(!sel.includes(c)){sel=[c];excess=false}render();$('go').click()});
addEventListener('pointercancel',()=>swipe=null);
$('hand').addEventListener('click',e=>{if(Date.now()-swiped<300){e.stopPropagation();e.preventDefault()}},true);
// 键盘：1–7 选牌，回车投入，Esc 取消
addEventListener('keydown',e=>{if(!G||G.over||screen||/INPUT|SELECT/.test(e.target.tagName))return;
  if(e.key>='1'&&e.key<='7'){$('hand').children[e.key-1]?.click()}else if(e.key=='Enter'){e.preventDefault();$('go').click()}else if(e.key=='Escape'){sel=[];marks=null;excess=false;dropping=false;refresh()}});
// ---- 聊天 ----
let chats=[],chatNo='',unread=0,muted=false;
function chatSync(){const no=room?.no||'';if(no!==chatNo){chatNo=no;chats=[];unread=0;$('bubbles').innerHTML='';$('chat-box').hidden=true}
  if(!no)$('chat-box').hidden=true;document.querySelectorAll('#chat i,.chat-open i').forEach(i=>i.textContent=unread||'')}
function chatList(){const el=$('chat-log');if(!el)return;el.textContent='';
  for(const m of chats){const p=document.createElement('p'),b=document.createElement('b');b.textContent=m.from==user.name?'我':m.from;if(m.from==user.name)p.className='mine';const t=document.createElement('small');t.textContent=clockText(m.at||Date.now());p.append(b,' '+m.text,t);el.append(p)}
  if(!chats.length)el.innerHTML='<p class="none">还没有消息</p>';el.scrollTop=el.scrollHeight}
function openChat(){const box=$('chat-box');box.hidden=false;box.className=screen?'menu':'play';unread=0;chatSync();
  box.innerHTML=`<div class="ch-head"><label><input type="checkbox" id="ch-mute"${muted?' checked':''}> 屏蔽对方</label><button class="btn" id="ch-x">收起</button></div><div id="chat-log"></div>
<div class="ch-quick">${QUICK.map((t,i)=>`<button data-q="${i}">${t}</button>`).join('')}</div>
<form id="ch-f"><input id="ch-in" maxlength="40" placeholder="说点什么…" autocomplete="off"><button class="btn go">发送</button></form>`;
  chatList();
  $('ch-x').onclick=()=>box.hidden=true;$('ch-mute').onchange=e=>{muted=e.target.checked};
  box.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{send({t:'chat',q:+b.dataset.q});box.hidden=true});
  $('ch-f').onsubmit=e=>{e.preventDefault();const text=$('ch-in').value.trim();if(text&&send({t:'chat',text}))$('ch-in').value=''}}
function gotChat(m){const mine=m.from==user?.name;if(!mine&&muted)return;chats=[...chats.slice(-29),m];chatList();
  if(!mine&&$('chat-box').hidden){unread++;sfx('pick')}chatSync();
  if(!$('chat-box').hidden)return;
  // 气泡放在两块血条下面正中的空处（横屏在正上方），不盖手牌和按钮
  const d=document.createElement('div'),b=document.createElement('b');d.className='bubble'+(mine?' mine':'');b.textContent=(mine?'我':m.from)+'：';d.append(b,m.text);
  const box=$('bubbles'),portrait=innerHeight>innerWidth;box.style.top=(!screen&&portrait?$('foe').getBoundingClientRect().bottom+6:8)+'px';
  box.querySelectorAll(mine?'.mine':':not(.mine)').forEach(x=>x.remove());box.append(d);setTimeout(()=>d.remove(),4000)}
$('chat').onclick=()=>{sfx('pick');$('chat-box').hidden?openChat():$('chat-box').hidden=true};
// 点到聊天框外面就收起
addEventListener('pointerdown',e=>{if(!e.target.closest('#chat-box,#chat,.chat-open'))$('chat-box').hidden=true});

// ---- 分享房间 ----
let invite=/^\d{6}$/.test(new URLSearchParams(location.search).get('room')||'')?new URLSearchParams(location.search).get('room'):'';
if(invite)history.replaceState(null,'',location.pathname);
const roomLink=no=>location.origin+location.pathname+'?room='+no;
function shareRoom(){const link=roomLink(room.no),text=`来《幽焰烧瓶》和我对战！房间号 ${room.no}`;
  const copy=()=>{const manual=()=>prompt('长按复制链接发给朋友',link);navigator.clipboard?navigator.clipboard.writeText(text+'\n'+link).then(()=>toast('邀请链接已复制，发给朋友吧'),manual):manual()};
  if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({title:'幽焰烧瓶',text,url:link}).catch(e=>{if(e.name!='AbortError')copy()});else copy()}
addEventListener('keydown',e=>{if(e.key=='Escape')$('chat-box').hidden=true});
// ---- 好友 ----
let friends=[],asks=[],found=null,talking=null,history_=[];
const fTotal=()=>asks.length+friends.reduce((t,f)=>t+f.unread,0);
function bindFriends(){$('net').querySelectorAll('.fr-open').forEach(b=>{b.onclick=()=>{sfx('pick');friendScreen()};b.querySelector('i').textContent=fTotal()||''})}
function addButtons(){$('net').querySelectorAll('.add[data-uid]').forEach(b=>{if(friends.some(f=>f.uid==b.dataset.uid))return b.remove();b.onclick=()=>{sfx('pick');send({t:'fadd',uid:b.dataset.uid});b.disabled=true;b.textContent='已发送'}})}
const STATE={off:'离线',idle:'在线',room:'在房间里',playing:'对战中'};
function friendScreen(){talking=null;send({t:'lobby',on:false});send({t:'friends'});
  show('friends',`<div class="lb-head"><div class="lb-top"><button class="btn" id="back" aria-label="返回">←</button><h2>${room?'邀请好友':'好友'}</h2><button class="btn" id="uid">我的 UID ${user.uid}</button></div>
<form id="f" class="fr-search"><input id="in" maxlength="12" placeholder="输入 UID 或名字找人" autocomplete="off"><button class="btn go">搜索</button></form></div><div id="found"></div><div id="asks"></div><div id="flist"></div>`,'wide');
  click('back',()=>{found=null;room?roomScreen():home()});click('uid',()=>navigator.clipboard?.writeText(user.uid).then(()=>toast('UID 已复制'),()=>toast(user.uid)));
  submit('f',()=>{const q=$('in').value.trim();if(!q||(q.length<2&&!/^\d$/.test(q)))return toast('名字至少 2 个字，UID 输完整数字');send({t:'find',q})});drawFriends()}
const person=(p,sub,btns)=>`<div class="fr ${p.on?'':'off'}"><span class="fr-av">${face(p)}<i class="dot"></i></span><div class="lb-info"><div class="lb-name"><b>${esc(p.name)}</b>${rankTag(p.pts)}</div><div class="lb-meta">${sub}</div></div>${btns}</div>`;
function drawFriends(){if(screen!='friends')return;
  $('found').innerHTML=found?`<h3>搜索结果</h3>`+(found.list.map(p=>person(p,'UID '+p.uid,p.friend||friends.some(f=>f.uid==p.uid)?'<span class="lb-meta">已是好友</span>':`<button class="btn go" data-add="${p.uid}">添加</button>`)).join('')||'<p class="none">没有找到。名字从开头匹配，UID 输完整数字。</p>'):'';
  $('asks').innerHTML=asks.length?`<h3>好友申请</h3>`+asks.map(p=>person(p,'UID '+p.uid,`<button class="btn go" data-yes="${p.uid}">同意</button><button class="btn" data-no="${p.uid}">忽略</button>`)).join(''):'';
  const order={idle:0,room:1,playing:2,off:3};
  $('flist').innerHTML=`<h3>我的好友 ${friends.length}</h3>`+([...friends].sort((a,b)=>b.unread-a.unread||order[a.state]-order[b.state]).map(f=>person(f,(f.state=='off'?ago(f.seen):STATE[f.state])+' · UID '+f.uid,
    (room&&room.players.length<2&&!room.playing&&(f.state=='idle'||f.state=='room')?`<button class="btn go" data-inv="${f.uid}">邀请</button>`:'')+`<button class="btn chatb" data-dm="${f.uid}">聊天${f.unread?`<i>${f.unread}</i>`:''}</button>`)).join('')||'<p class="none">还没有好友。搜名字或 UID 添加，房间里也能直接加对手。</p>');
  const on=(k,f)=>$('net').querySelectorAll(`[data-${k}]`).forEach(b=>b.onclick=()=>{sfx('pick');f(b.dataset[k],b)});
  on('add',(uid,b)=>{send({t:'fadd',uid});b.disabled=true;b.textContent='已发送'});on('yes',uid=>send({t:'freply',uid,ok:true}));on('no',uid=>send({t:'freply',uid,ok:false}));
  on('inv',(uid,b)=>{send({t:'invite',uid});b.disabled=true;b.textContent='已邀请';setTimeout(drawFriends,10100)});on('dm',dmScreen)}
function dmScreen(uid){const f=friends.find(x=>x.uid==uid);if(!f)return friendScreen();talking=uid;history_=[];
  show('dm',`<div class="lb-head"><div class="lb-top"><button class="btn" id="back" aria-label="返回">←</button><h2 id="dm-name"></h2><button class="btn" id="del">删除好友</button></div></div><div id="dm-log"></div><form id="f" class="fr-search"><input id="in" maxlength="100" placeholder="发消息…" autocomplete="off"><button class="btn go">发送</button></form>`,'wide dm');
  dmTitle(f);click('back',friendScreen);
  $('del').onclick=()=>{const b=$('del');if(b.dataset.sure){send({t:'fdel',uid});friends=friends.filter(x=>x.uid!=uid);friendScreen()}else{b.dataset.sure=1;b.textContent='再点一次删除'}};
  submit('f',()=>{const text=$('in').value.trim();if(text&&send({t:'dm',uid,text}))$('in').value=''});send({t:'dmopen',uid});drawDm()}
function drawDm(){const el=$('dm-log');if(screen!='dm'||!el)return;el.textContent='';
  for(const m of history_){const p=document.createElement('p');if(m.from==user.uid)p.className='mine';const s=document.createElement('span'),t=document.createElement('small');s.textContent=m.text;t.textContent=clockText(m.at);p.append(s,t);el.append(p)}
  if(!history_.length)el.innerHTML='<p class="none">还没有聊过。说点什么吧。</p>';el.scrollTop=el.scrollHeight}
function popup(key,html,yes,no){$('reqs').querySelector(`[data-key="${key}"]`)?.remove();const d=document.createElement('div');d.className='req';d.dataset.key=key;d.innerHTML=`<p>${html}</p><button class="btn go">${yes[0]}</button><button class="btn">${no}</button>`;
  const[a,b]=d.querySelectorAll('button');a.onclick=()=>{sfx('pick');d.remove();yes[1]()};b.onclick=()=>d.remove();$('reqs').append(d);setTimeout(()=>d.remove(),30000)}
const inBattle=()=>!!G&&!G.result&&!screen;
function hint(name,text){const d=document.createElement('div'),b=document.createElement('b');d.className='bubble';b.textContent=name+'（好友）：';d.append(b,text);$('bubbles').style.top=(innerHeight>innerWidth?$('foe').getBoundingClientRect().bottom+6:8)+'px';$('bubbles').append(d);setTimeout(()=>d.remove(),4000)}
Object.assign(ON,{
  friends:m=>{friends=m.list;asks=m.asks;bindFriends();drawFriends();if(screen=='dm'){const f=friends.find(x=>x.uid==talking);f?dmTitle(f):friendScreen()}if(screen=='room'||screen=='end')addButtons()},
  found:m=>{found=m;drawFriends()},
  fask:m=>{if(inBattle())return hint(m.from.name,'想加你为好友');sfx('pick');popup('f'+m.from.uid,`${face(m.from,'mini')} <b>${esc(m.from.name)}</b> ${rankTag(m.from.pts)} 想加你为好友`,['同意',()=>send({t:'freply',uid:m.from.uid,ok:true})],'稍后')},
  history:m=>{if(m.uid==talking){history_=m.list;drawDm()}},
  dm:m=>{if(screen=='dm'&&m.uid==talking){history_.push(m.msg);drawDm();if(m.msg.from!=user.uid)send({t:'dmread',uid:m.uid});return}
    if(m.msg.from==user.uid)return;sfx('pick');inBattle()?hint(m.name,m.msg.text):toast(m.name+'：'+m.msg.text.slice(0,30))},
  invite:m=>{if(inBattle())return hint(m.from.name,'邀请你对战');sfx('pick');
    popup('i'+m.from.uid,`<b>${esc(m.from.name)}</b> 邀请你进入“${esc(m.room)}”（${m.ranked?'段位赛':'休闲'}）`,['接受',()=>{if(room){if(room.no==m.no)return;send({t:'leave'})}found=null;talking=null;if(['friends','dm','end'].includes(screen))screen='';send({t:'accept',no:m.no})}],'拒绝')}});
// ---- 个人资料：改名、头像 ----
function dmTitle(f){$('dm-name').innerHTML=`${face(f,'mini')}${esc(f.name)}<small>${f.state=='off'?ago(f.seen):STATE[f.state]}</small>`}
function profileScreen(){const wait=user.renameAt-Date.now();
  show('profile',`<h1 class="small">个人资料</h1>${face(user,'huge')}<p class="sub">UID ${user.uid}</p>
<div class="av-grid">${[0,1,2,3,4,5,6,7].map(i=>{const lock=i-1>rankOf(user.best),n=i?i-1:user.skin;return`<button data-i="${i}" class="${user.av==i?'on':''}${lock?' lock':''}" ${lock?'disabled':''}>${portrait(n)}<small>${i?lock?'🔒'+RANKS[n].n:RANKS[n].skin:'跟随皮肤'}</small></button>`}).join('')}</div>
<label class="btn big upload">上传照片<input type="file" id="file" accept="image/*" hidden></label>
<form id="f"><input id="in" maxlength="12" value="${esc(user.name)}" autocomplete="off" aria-label="名字"><button class="btn go big" ${wait>0?'disabled':''}>${wait>0?'改名冷却中（约 '+Math.ceil(wait/36e5)+' 小时）':'改名（一天一次）'}</button></form>
${String(user.uid)=='1'?'<button class="btn big" id="admin-btn">后台管理</button>':''}
<button class="btn big" id="back">返回</button>`);
  click('back',home);if($('admin-btn'))click('admin-btn',()=>window.open('/admin','_blank'));$('net').querySelectorAll('.av-grid button').forEach(b=>b.onclick=()=>{sfx('pick');send({t:'avatar',i:+b.dataset.i})});
  submit('f',()=>send({t:'rename',name:$('in').value}));
  $('file').onchange=async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;
    try{const url=URL.createObjectURL(file),img=new Image();img.src=url;await img.decode();URL.revokeObjectURL(url);
      // 居中裁成正方形，缩到 96 像素
      const cv=document.createElement('canvas'),n=Math.min(img.naturalWidth,img.naturalHeight);cv.width=cv.height=96;const g=cv.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,96,96);
      g.drawImage(img,(img.naturalWidth-n)/2,(img.naturalHeight-n)/2,n,n,0,0,96,96);
      let q=.88,data=cv.toDataURL('image/jpeg',q);while(data.length>30000&&q>.3)data=cv.toDataURL('image/jpeg',q-=.1);send({t:'avatar',data})}
    catch(err){toast('这张图片打不开，换一张')}}}
// 在线时间每分钟走一次
setInterval(()=>{if(screen=='friends')drawFriends()},60000);
connect();
