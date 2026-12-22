'use strict';
const $=id=>document.getElementById(id);
const localFile=location.protocol==='file:';
const apiBase=localFile?document.querySelector('meta[name="login-server"]').content+'/client/':'/api/';
let bearer='',lastSuccess=Date.now();
async function api(route,data={}){
  const headers={'Content-Type':'application/json','X-Smali-Class':'1'};
  if(localFile && bearer) headers.Authorization='Bearer '+bearer;
  const res=await fetch(apiBase+route,{method:'POST',credentials:localFile?'omit':'same-origin',redirect:'error',cache:'no-store',headers,body:JSON.stringify(data),signal:AbortSignal.timeout(25000)});
  const output=await res.json();
  if(res.status===401 && route!=='login') { if(localFile) location.reload(); else location.replace('/'); }
  if(!res.ok) throw Error(output.error||'请求失败。');
  lastSuccess=Date.now();
  return output;
}
function watchLogin(profile){
  if($('user')) $('user').textContent=profile.name;
  if($('manage')) $('manage').hidden=localFile||profile.role!=='admin';
  async function heartbeat(){
    if(document.hidden) return;
    try{
      const now=await api('ping');
      if(now.name!==profile.name || now.role!==profile.role) location.reload();
    }catch{
      if(Date.now()-lastSuccess>120000) location.reload();
    }
  }
  setInterval(heartbeat,45000);
  document.addEventListener('visibilitychange',heartbeat);
  window.addEventListener('pageshow',event=>{if(event.persisted) location.reload();});
  $('logout').onclick=async()=>{
    try{await api('logout');bearer='';if(localFile) location.reload(); else location.replace('/');}
    catch{alert('无法连接登录服务器，请重试。');}
  };
}
function message(err){return err instanceof TypeError?'连接失败，请检查网络和登录服务器。':err.message;}
