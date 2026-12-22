import { DatabaseSync } from 'node:sqlite';
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { promisify } from 'node:util';
import { homedir } from 'node:os';

process.umask(0o077);
const dir=resolve(process.env.DATA_DIR || resolve(homedir(),'.smali-playground'));
mkdirSync(dir,{recursive:true,mode:0o700});
export const db=new DatabaseSync(resolve(dir,'class.db'));
db.exec('PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON');
db.exec('CREATE TABLE IF NOT EXISTS accounts (name TEXT PRIMARY KEY, role TEXT NOT NULL, key TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 1, until_date TEXT NOT NULL DEFAULT \'\')');
db.exec('CREATE TABLE IF NOT EXISTS sessions (sid TEXT PRIMARY KEY, name TEXT REFERENCES accounts(name), start INTEGER, seen INTEGER, ip TEXT, browser TEXT, device TEXT)');
db.exec('CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY, name TEXT, time INTEGER, kind TEXT, ip TEXT, browser TEXT, device TEXT, sessions INTEGER, ips INTEGER, devices INTEGER)');
db.exec('CREATE INDEX IF NOT EXISTS sessions_user ON sessions(name,seen); CREATE INDEX IF NOT EXISTS events_user ON events(name,time)');
export const get=(q,...p)=>db.prepare(q).get(...p);
export const all=(q,...p)=>db.prepare(q).all(...p);
export const run=(q,...p)=>db.prepare(q).run(...p);
export const token=(len=32)=>randomBytes(len).toString('base64url');
export const digest=s=>createHash('sha256').update(s).digest('hex');
export const user=name=>get('SELECT * FROM accounts WHERE name=?',name);
export const today=()=>new Date().toISOString().slice(0,10);
export const active=u=>!!u && u.enabled && (!u.until_date || u.until_date>=today());
export function problem(message,status=400){ throw Object.assign(new Error(message),{status}); }
const derive=promisify(scrypt);
const pendingLimit=2;
let pending=0;
const queue=[];
export async function keyFor(password,salt=token(16)){
  if(queue.length>=60) problem('登录请求较多，请稍后再试。',429);
  if(pending>=pendingLimit) await new Promise(resolve=>queue.push(resolve));
  else pending++;
  try{
    const key=await derive(password,salt,32,{N:131072,r:8,p:1,maxmem:192*1024*1024});
    return salt+':'+key.toString('hex');
  }finally{if(queue.length) queue.shift()(); else pending--;}
}
export async function check(u,pass){
  const key=await keyFor(pass,u?u.key.split(':')[0]:undefined);
  return !!u && timingSafeEqual(Buffer.from(u.key),Buffer.from(key));
}
export function validate(name,date=''){
  if(typeof name!=='string'||!/^[\p{L}\p{N}._@-]{2,48}$/u.test(name)) problem('用户名限 2 到 48 个文字、数字或 . _ @ -');
  if(typeof date!=='string'||(date && (!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||date<today()))) problem('请输入今天或之后的有效日期。');
}
export function transaction(fn){
  db.exec('BEGIN IMMEDIATE');
  try{const v=fn();db.exec('COMMIT');return v;}catch(err){db.exec('ROLLBACK');throw err;}
}
export async function issue(name,role,mode,date=''){
  validate(name,date);
  const password=token(16);
  const key=await keyFor(password);
  transaction(()=>{
    const old=user(name);
    if(mode==='create'){
      if(old) problem('用户名已存在。',409);
      run('INSERT INTO accounts(name,role,key,until_date) VALUES(?,?,?,?)',name,role,key,date);
    }else{
      if(!old||old.role!==role) problem('找不到此账号。',404);
      run('UPDATE accounts SET key=? WHERE name=?',key,name);
      run('DELETE FROM sessions WHERE name=?',name);
    }
  });
  return {name,password};
}
export const onlineWindow=120000;
export function activity(name,kind,session){
  const {sessions,ips,devices}=get('SELECT COUNT(*) AS sessions,COUNT(DISTINCT ip) AS ips,COUNT(DISTINCT device) AS devices FROM sessions WHERE name=? AND seen>=?',name,Date.now()-onlineWindow);
  run('INSERT INTO events(name,time,kind,ip,browser,device,sessions,ips,devices) VALUES(?,?,?,?,?,?,?,?,?)',name,Date.now(),kind,session.ip,session.browser,session.device,sessions,ips,devices);
}
export const idle=30*60*1000, lifetime=12*60*60*1000;
export function cleanup(){
  run('DELETE FROM sessions WHERE start<? OR seen<?',Date.now()-lifetime,Date.now()-idle);
  run('DELETE FROM events WHERE time<?',Date.now()-30*86400000);
}
