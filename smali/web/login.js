'use strict';
if(localFile) $('site').textContent='账号服务器　'+new URL(apiBase).origin;
$('login').onsubmit=async event=>{
  event.preventDefault();
  const submit=event.target.querySelector('button');
  submit.disabled=true;$('warning').textContent='';
  try{
    const data={name:$('name').value.trim(),password:$('password').value};
    if(localFile){
      const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
      data.device=id;
      try{
        data.device=localStorage.getItem('smali-device')||id;
        localStorage.setItem('smali-device',data.device);
      }catch{}
    }
    const profile=await api('login',data);
    $('password').value='';
    if(localFile){
      bearer=profile.token;
      $('gate').hidden=true;$('workspace').hidden=false;
      watchLogin(profile);startLab();
    }else location.replace('/');
  }catch(e){$('warning').textContent=message(e);}
  finally{submit.disabled=false;}
};
