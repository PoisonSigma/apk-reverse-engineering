import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn,execFileSync} from 'node:child_process';
import {once} from 'node:events';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createServer} from 'node:net';

test('鉴权、并发检测、续期、停用、重置与强制下线',async t=>{
  const dir=mkdtempSync(join(tmpdir(),'sp-test-'));
  const sock=createServer().listen(0,'127.0.0.1');await once(sock,'listening');
  const port=sock.address().port;
  sock.close();await once(sock,'close');
  const origin='https://course.example.test';
  const env={...process.env,PORT:String(port),PUBLIC_ORIGIN:origin,DATA_DIR:dir};
  const password=execFileSync(process.execPath,['admin.mjs','create','instructor'],{encoding:'utf8',env}).trim().split('\n').at(-1);
  const child=spawn(process.execPath,['server.mjs'],{env,stdio:['ignore','pipe','inherit']});
  t.after(async()=>{
    if(child.exitCode===null){const done=once(child,'exit');child.kill();await done;}
    rmSync(dir,{recursive:true,force:true});
  });
  await once(child.stdout,'data');
  async function post(path,data={},headers={},status=200){
    const response=await fetch('http://127.0.0.1:'+port+path,{method:'POST',headers:{
      'Content-Type':'application/json','X-Smali-Class':'1','Origin':origin,'X-Real-IP':'192.0.2.1',...headers
    },body:JSON.stringify(data)});
    assert.equal(response.status,status,path+' HTTP status');
    const json=await response.json();
    return {...json,cookie:response.headers.get('set-cookie')};
  }
  const api=(route,data,h,status)=>post('/api/'+route,data,h,status);
  await api('ping',{}, {},401);
  await api('login',{}, {Origin:'https://other.example.test'},403);
  const root=await api('login',{name:'instructor',password});
  assert.match(root.cookie,/HttpOnly; SameSite=Strict; Secure/);
  const admin={Cookie:root.cookie.split(';')[0]};
  const name='learner';
  const manage=(action,extra={})=>api('admin',{action,name,...extra},admin);
  const pass=(await manage('create')).password;
  const data={name,password:pass};
  const local={Origin:'null','X-Real-IP':'192.0.2.2'};
  const login=await post('/client/login',data,local);
  assert.equal(login.cookie,null);
  const file={...local,Authorization:'Bearer '+login.token};
  const auth={Cookie:(await api('login',data)).cookie.split(';')[0]};
  const snapshot=await manage('list');
  assert.equal(snapshot.live.length,2);
  assert.equal(snapshot.events[0].ips,2);
  assert.equal(snapshot.events[0].devices,2);
  await post('/client/ping',{}, {...file,'X-Real-IP':'192.0.2.3'});
  assert.equal((await manage('list')).events[0].kind,'切换 IP');
  await api('admin',{action:'list'},auth,403);
  await api('run',{},auth,404);
  await post('/client/ping',{}, {...file,...admin},403);
  await manage('revoke');
  await post('/client/ping',{},file,401);
  await api('ping',{},auth,401);
  await manage('disable');
  await api('login',data,{},401);
  await manage('renew',{date:'2099-12-31'});
  const active={Cookie:(await api('login',data)).cookie.split(';')[0]};
  await manage('reset');
  await api('ping',{},active,401);
  await api('login',data,{},401);
  await api('logout',{},admin);
  await api('ping',{},admin,401);
});