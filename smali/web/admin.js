'use strict';
const when=t=>new Date(t).toLocaleString('zh-CN',{hour12:false});
const today=()=>new Date().toISOString().slice(0,10);
$('until').min=today();
function row(id,values){
  const tr=$(id).insertRow();
  for(const v of values) tr.insertCell().textContent=v;
  return tr;
}
function control(td,label,action,name){
  const b=document.createElement('button');b.textContent=label;
  b.onclick=async()=>{
    const req={action,name};
    if(action==='renew'){
      const date=prompt('设置有效期（UTC，YYYY-MM-DD，留空长期）。确认后启用该账号并让现有会话退出。');
      if(date===null)return;
      req.date=date.trim();
    }else if(!confirm('为 '+name+' 执行「'+label+'」？这个账号的现有会话将退出。'))return;
    await update(req,b);
  };
  td.append(b);
}
function summary(sessions,ips,devices){
  return sessions? sessions+' 会话 · '+ips+' IP · '+devices+' 设备':'离线';
}
function browser(ua){
  const os=/Windows/.test(ua)?'Windows':/Android/.test(ua)?'Android':/iPhone|iPad/.test(ua)?'iOS':/Macintosh/.test(ua)?'macOS':/Linux/.test(ua)?'Linux':'未知系统';
  const app=/Edg\//.test(ua)?'Edge':/Chrome\//.test(ua)?'Chrome':/Firefox\//.test(ua)?'Firefox':/Safari\//.test(ua)?'Safari':'其他';
  return os+' / '+app;
}
let version=0;
async function refresh(){
  const filter=$('filter').value;
  const number=++version;
  try{
    const {people,live,events}=await api('admin',{action:'list',filter});
    if(number!==version)return;
    for(const id of ['people','live','events'])$(id).replaceChildren();
    $('filter').replaceChildren(new Option('所有学员',''));
    for(const item of people){
      const {name,enabled,until_date:date}=item;
      const state=!enabled?'已停用':date&&date<today()?'已到期':'可登录';
      const sessions=live.filter(v=>v.name===name);
      const ips=new Set(sessions.map(v=>v.ip)).size;
      const devices=new Set(sessions.map(v=>v.device)).size;
      const tr=row('people',[name,state,date||'长期',summary(sessions.length,ips,devices)]);
      if(ips>1||devices>1)tr.cells[3].className='flag';
      const td=tr.insertCell();
      control(td,'续期 / 启用','renew',name);
      if(enabled) control(td,'停用','disable',name);
      control(td,'重置密码','reset',name);
      control(td,'全部下线','revoke',name);
      $('filter').append(new Option(name,name,false,name===filter));
    }
    for(const item of live){
      row('live',[item.name,when(item.seen),item.ip,item.device,browser(item.browser)]).cells[4].title=item.browser;
    }
    for(const item of events){
      const tr=row('events',[item.name,when(item.time),item.kind,summary(item.sessions,item.ips,item.devices),item.ip,item.device,browser(item.browser)]);
      tr.cells[6].title=item.browser;
      if(item.ips>1||item.devices>1)tr.cells[3].className='flag';
    }
    for(const id of ['people','live','events'])if(!$(id).rows.length)row(id,['暂无记录']).cells[0].colSpan=7;
  }catch(e){$('notice').textContent=message(e);}
}
async function update(req,b){
  b.disabled=true;
  try{
    const result=await api('admin',req);
    $('notice').textContent='已更新 '+req.name;
    if(result.password){
      $('who').textContent=result.name+' 的登录密码';
      $('generated').textContent=result.password;
      $('secret').showModal();
    }
    if(req.action==='create')$('create').reset();
    await refresh();
  }catch(e){$('notice').textContent=message(e);}finally{b.disabled=false;}
}
$('done').onclick=()=>$('secret').close();
$('secret').onclose=()=>{$('generated').textContent='';};
$('create').onsubmit=e=>{
  e.preventDefault();
  update({action:'create',name:$('student').value.trim(),date:$('until').value},e.target.querySelector('button'));
};
$('filter').onchange=refresh;$('refresh').onclick=refresh;
api('ping').then(p=>{watchLogin(p);refresh();}).catch(e=>{$('notice').textContent=message(e);});
setInterval(()=>{if(!document.hidden)refresh();},30000);