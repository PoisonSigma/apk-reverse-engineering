import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {isIP} from 'node:net';
import {run,get,all,token,digest,active,user,issue,validate,transaction,problem,check,onlineWindow,activity,cleanup,idle,lifetime} from './accounts.mjs';


const port=Number(process.env.PORT||8787);
const origin=process.env.PUBLIC_ORIGIN||('http://127.0.0.1:'+port);
const secure=origin.startsWith('https://');
if(new URL(origin).origin!==origin || (!secure && origin!=='http://127.0.0.1:'+port)) throw Error('PUBLIC_ORIGIN 请使用 HTTPS 域名，不带路径和末尾斜线。');
const cookieName=(secure?'__Host-':'')+'smali_sid';
const deviceName=(secure?'__Host-':'')+'smali_device';
const attr='; Path=/; HttpOnly; SameSite=Strict'+(secure?'; Secure':'');
const assets=new Map(['index.html','admin.html','login.html','style.css','lab.js','engine.js','common.js','admin.js','login.js'].map(f=>['/'+f,readFileSync(new URL('./web/'+f,import.meta.url))]));
const limits=new Map();
function allow(id,count,period){
  const now=Date.now();
  let bucket=limits.get(id);
  if(!bucket||bucket.end<=now){bucket={end:now+period,n:0};limits.set(id,bucket);}
  if(++bucket.n>count) problem('操作过于频繁，请稍后再试。',429);
}
function sweep(){
  cleanup();
  for(const [k,v] of limits) if(v.end<=Date.now()) limits.delete(k);
}
sweep();
setInterval(sweep,60000).unref();
function cookie(req,key){
  const entry=String(req.headers.cookie||'').split(/;\s*/).find(s=>s.startsWith(key+'='));
  const raw=entry?.slice(key.length+1)||'';
  return /^[a-zA-Z0-9_-]{43}$/.test(raw)?raw:'';
}
async function body(req){
  if((!req.local && req.headers.origin!==origin) || req.headers['x-smali-class']!=='1') problem('请求来源不匹配。',403);
  if(req.headers['content-type']?.split(';')[0]!=='application/json') problem('仅接受 JSON。',415);
  const pieces=[];
  let bytes=0;
  for await (const chunk of req) {
    if((bytes+=chunk.length)>65536) problem('请求过大。',413);
    pieces.push(chunk);
  }
  let data;
  try{data=JSON.parse(Buffer.concat(pieces).toString());}catch{problem('无效请求。');}
  if(!data || typeof data!=='object'||Array.isArray(data)) problem('无效请求。');
  return data;
}
function sessionInfo(req){
  const addr=secure?req.headers['x-real-ip']:req.socket.remoteAddress;
  if(!isIP(addr||'')) problem('请检查反向代理的 X-Real-IP 设置。',503);
  return {ip:addr,browser:String(req.headers['user-agent']||'未知浏览器').slice(0,240)};
}
function session(req,info){
  const raw=req.local ? (req.headers.authorization||'').match(/^Bearer ([A-Za-z0-9_-]{43})$/)?.[1] : cookie(req,cookieName);
  if(!raw) return null;
  const row=get('SELECT * FROM sessions WHERE sid=?',digest(raw));
  if(!row) return null;
  const u=user(row.name);
  const now=Date.now();
  if(req.local && u?.role!=='student') return null;
  if(!active(u)||row.start<now-lifetime||row.seen<now-idle){
    run('DELETE FROM sessions WHERE sid=?',row.sid);
    return null;
  }
  const moved=info.ip!==row.ip;
  const resumed=now-row.seen>onlineWindow;
  if(moved||resumed||now-row.seen>5000){
    run('UPDATE sessions SET seen=?,ip=? WHERE sid=?',now,info.ip,row.sid);
    if(moved||resumed) activity(row.name,moved?'切换 IP':'恢复在线',{...row,...info});
  }
  return {sid:row.sid,name:row.name,role:u.role};
}
async function login(req,res,data,info){
  const {name,password}=data;
  if(typeof name!=='string'||typeof password!=='string'||name.length>64||password.length>256||!password) problem('请输入用户名和密码。');
  allow('login:'+info.ip,120,5*60000);
  allow('attempt:'+info.ip+':'+name,8,5*60000);
  allow('account:'+name,30,5*60000);
  const u=user(name);
  const valid=await check(u,password);
  const latest=user(name);
  if(!valid||!active(latest)||u.key!==latest.key) problem('用户名或密码错误，或账号未开通、已停用或到期。',401);
  if(req.local && latest.role!=='student') problem('管理员请使用网站登录。',403);
  const device=req.local?(typeof data.device==='string' && /^[a-f0-9]{32}$/.test(data.device)?data.device:token()):cookie(req,deviceName)||token();
  const raw=token(),tag=digest(device).slice(0,16);
  const now=Date.now();
  transaction(()=>{
    run('DELETE FROM sessions WHERE sid=? OR (name=? AND device=?)',digest(cookie(req,cookieName)),name,tag);
    run('INSERT INTO sessions VALUES(?,?,?,?,?,?,?)',digest(raw),name,now,now,info.ip,info.browser,tag);
    activity(name,'登录',{...info,device:tag});
  });
  if(req.local) return {token:raw,name,role:'student'};
  res.setHeader('Set-Cookie',[cookieName+'='+raw+attr+'; Max-Age=43200',deviceName+'='+device+attr+'; Max-Age=2592000']);
  return {ok:true};
}
function snapshot(data){
  const search=String(data.filter||'').slice(0,48);
  const people=all("SELECT name,enabled,until_date FROM accounts WHERE role='student' ORDER BY name");
  const live=all("SELECT s.name,s.ip,s.browser,s.device,s.seen FROM sessions s JOIN accounts a ON s.name=a.name WHERE a.role='student' AND s.seen>=? ORDER BY s.seen DESC",Date.now()-onlineWindow);
  const events=all("SELECT e.* FROM events e JOIN accounts a ON e.name=a.name WHERE a.role='student' AND (?='' OR e.name=?) ORDER BY e.id DESC LIMIT 250",search,search);
  return {people,live:live.filter(r=>active(user(r.name))),events};
}
async function manage(data,admin){
  const {action,name,date}=data;
  if(action==='list') return snapshot(data);
  validate(name);
  if(action==='create'||action==='reset'){
    allow('issue:'+admin.name,100,5*60000);
    return await issue(name,'student',action,date);
  }
  if(user(name)?.role!=='student') problem('学员不存在。',404);
  transaction(()=>{
    if(action==='renew'){
      validate(name,date);
      if(typeof date!=='string') problem('需要提供日期。');
      run('UPDATE accounts SET until_date=?,enabled=1 WHERE name=?',date,name);
    }else if(action==='disable') run('UPDATE accounts SET enabled=0 WHERE name=?',name);
    else if(action!=='revoke') problem('未知操作。');
    run('DELETE FROM sessions WHERE name=?',name);
  });
  return {ok:true};
}
function json(res,value,code=200){
  res.writeHead(code,{'Content-Type':'application/json; charset=utf-8'});
  res.end(JSON.stringify(value));
}
async function handle(req,res){
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'self'; script-src 'self'; connect-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'self'; frame-ancestors 'none'");
  let path=req.url.split('?')[0];
  const info=sessionInfo(req);
  // Local file clients never use ambient cookies or the admin API.
  if(['/client/login','/client/ping','/client/logout'].includes(path)){
    if(req.headers.origin!=='null'||req.headers.cookie) problem('此接口仅用于本地学员客户端。',403);
    req.local=true;
    res.setHeader('Access-Control-Allow-Origin','*');
    res.setHeader('Access-Control-Allow-Headers','Content-Type,Authorization,X-Smali-Class');
    res.setHeader('Access-Control-Allow-Methods','POST');
    if(req.method==='OPTIONS'){res.writeHead(204);return res.end();}
    if(req.method!=='POST') problem('仅允许 POST。',405);
    path=path.replace('/client/','/api/');
  }
  if(req.method==='POST' && !['/api/login','/api/ping','/api/logout','/api/admin'].includes(path)) problem('接口不存在。',404);
  const data=req.method==='POST'?await body(req):null;
  const auth=session(req,info);
  if(req.method==='GET'){
    if(path==='/admin' && auth?.role!=='admin') {res.writeHead(303,{Location:'/'});return res.end();}
    const file=path==='/'?(auth?'/index.html':'/login.html'):path==='/admin'?'/admin.html':path;
    const publicFile=['/style.css','/common.js','/login.js','/login.html'].includes(file);
    if(!assets.has(file)||(!auth&&!publicFile)||(file.startsWith('/admin')&&auth?.role!=='admin')) problem('页面不存在。',404);
    const type=file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html';
    res.setHeader('Content-Type',type+'; charset=utf-8');
    return res.end(assets.get(file));
  }
  if(!data) problem('请求方法不支持。',405);
  if(path==='/api/login') return json(res,await login(req,res,data,info));
  if(!auth) problem('请重新登录。',401);
  if(path==='/api/logout'){
    run('DELETE FROM sessions WHERE sid=?',auth.sid);
    if(!req.local) res.setHeader('Set-Cookie',cookieName+'='+attr+'; Max-Age=0');
    return json(res,{ok:true});
  }
  if(path==='/api/ping') return json(res,{name:auth.name,role:auth.role});

  if(path==='/api/admin'){
    if(auth.role!=='admin') problem('仅限管理员。',403);
    return json(res,await manage(data,auth));
  }
  problem('接口不存在。',404);
}

const server=createServer({requestTimeout:15000,headersTimeout:10000},(req,res)=>{
  handle(req,res).catch(err=>{
    if(!err.status) console.error('请求出错',err.code||err.name);
    if(!res.headersSent) json(res,{error:err.status?err.message:'服务暂时不可用。'},err.status||500);
  });
});
server.listen(port,'127.0.0.1',()=>console.log('Smali Playground '+origin));
