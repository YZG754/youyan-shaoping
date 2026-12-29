// 音频：真实采样音效（CC0，见 README 映射表）+ BGM 三首轮播（Kevin MacLeod，CC BY 4.0，见 README）
// 加载策略：首屏零音频请求；首次交互后并行预载小音效（合计约 250KB），
// 音乐 preload=none 流式播放不预载全曲。file:// 双击可用（普通 Audio 相对路径）。
let sfxOn=true,musicOn=true,vibOn=true,quality=1.5;
try{const q=JSON.parse(localStorage.getItem('hx-set')||'{}');
if(q.sfxOn!=null)sfxOn=q.sfxOn;if(q.musicOn!=null)musicOn=q.musicOn;if(q.vibOn!=null)vibOn=q.vibOn;if(q.quality)quality=q.quality;
if(localStorage.getItem('mute')=='1'&&q.sfxOn==null){sfxOn=false;musicOn=false}}catch(e){}
function saveSettings(){try{localStorage.setItem('hx-set',JSON.stringify({sfxOn,musicOn,vibOn,quality}))}catch(e){}}
function applyAudioSettings(){saveSettings();
if(music){if(musicOn&&!bossActive)music.play().catch(()=>{});else music.pause()}
if(bossMusic){if(musicOn&&bossActive)bossMusic.play().catch(()=>{});else bossMusic.pause()}
if(amb){if(musicOn)amb.play().catch(()=>{});else amb.pause()}}
const SFX_VOL = { pick:.7, throw:.8, boom:1, fire:.9, water:.9, bubble:.9, flash:.9, gas:.8,
  crystal:.9, hurt:.95, heal:.9, shield:.9, win:.95, lose:.9, thunder:.9, heartbeat:.8 };
const pool = {};           // name -> [Audio...] 轮换播放，允许同音重叠
let audioReady = false, music = null, amb = null;
function makeAudio(src, vol, loop) {
  const a = new Audio(src); a.preload = 'none'; a.volume = vol; a.loop = !!loop; return a;
}
function preloadSfx() {
  for (const n in SFX_VOL) {
    pool[n] = [0, 1, 2].map(() => { const a = makeAudio('assets/sfx/' + n + '.mp3', SFX_VOL[n]); a.preload = 'auto'; return a; });
  }
}
function startAudio() {
  if (audioReady) { if (musicOn && !bossActive && music && music.paused) music.play().catch(()=>{}); if(musicOn&&bossActive&&bossMusic&&bossMusic.paused)bossMusic.play().catch(()=>{}); return; }
  audioReady = true;
  preloadSfx();
  // BGM 三首轮播：随机起播、播完切下一首，各首音量按响度对齐不盖音效
  const tracks=[['goblin-king',.5],['oppressive-gloom',.28],['mystery-bazaar',.4]];
  let ti=Math.random()*tracks.length|0;
  const playTrack=()=>{music=makeAudio('assets/music/'+tracks[ti][0]+'.mp3',tracks[ti][1],false);
    music.onended=()=>{ti=(ti+1)%tracks.length;playTrack()};
    if(musicOn&&!bossActive)music.play().catch(()=>{})};
  playTrack();
  amb = makeAudio('assets/sfx/ambience.mp3', 0.10, true);    // 实验室环境底噪，极低
  if (musicOn) { amb.play().catch(()=>{}); }
}
addEventListener('pointerdown', startAudio);
function sfx(n) {
  if (!sfxOn || !pool[n]) return;
  const list = pool[n], a = list.find(x => x.paused || x.ended) || list[0];
  a.currentTime = 0;
  a.playbackRate = 0.96 + Math.random() * 0.08;   // 轻微变调，避免机械重复
  a.volume = SFX_VOL[n];
  a.play().catch(()=>{});
}
function thunder() { sfx('thunder'); }
// 低血量心跳（真实落地采样低通降调，见 heartbeat.mp3）
setInterval(() => {
  if (!sfxOn || document.hidden || typeof me == 'undefined' || !me) return;
  if (me.hp <= 20 && me.hp > 0) { sfx('heartbeat'); setTimeout(() => sfx('heartbeat'), 240); }
}, 1000);
// 设置面板在 game.js 里接线，这里只提供 applyAudioSettings/saveSettings

let bossMusic=null,bossActive=false;
function setBossMusic(on){bossActive=on;
  if(on){if(music)music.pause();
    if(!bossMusic){bossMusic=makeAudio('assets/music/nightmare.mp3',.55,true);bossMusic.preload='auto'}
    if(musicOn)bossMusic.play().catch(()=>{})}
  else{if(bossMusic)bossMusic.pause();if(music&&musicOn)music.play().catch(()=>{})}}
