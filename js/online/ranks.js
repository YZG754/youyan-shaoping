// 段位与皮肤（服务器和网页共用）：升段解锁对应皮肤，掉段不收回
const RANKS=[
{n:'学徒',pts:0,skin:'守盐人',c:'#c8bfae'},
{n:'助手',pts:100,skin:'锈甲卫士',c:'#d89060'},
{n:'研究员',pts:250,skin:'瘟疫炼金师',c:'#8fd880'},
{n:'炼金师',pts:450,skin:'铝面祭司',c:'#9fd0f0'},
{n:'大师',pts:700,skin:'双面沙漏',c:'#c9a0ff'},
{n:'宗师',pts:1000,skin:'幽焰之主',c:'#ffd36a'},
{n:'降临者',pts:1500,skin:'降临者',c:'#7dffc8'}];
const rankOf=p=>RANKS.reduce((r,x,i)=>p>=x.pts?i:r,0);
// 快捷聊天用语
const QUICK=['你好！','请多指教','打得好','手下留情','这波厉害','我失误了','快出牌呀','哈哈哈','再来一局','谢谢，下次见'];
if(typeof module!='undefined')module.exports={RANKS,rankOf,QUICK};
