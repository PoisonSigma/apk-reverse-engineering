import {issue} from './accounts.mjs';
const [cmd,name]=process.argv.slice(2);
if(!['create','reset'].includes(cmd)||!name){
  console.error('用法：node admin.mjs create 或 reset，后接管理员用户名');
  process.exitCode=1;
}else{
  try{
    const account=await issue(name,'admin',cmd);
    console.log('管理员 '+account.name+'，随机密码仅显示一次，请立即保存。');
    console.log(account.password);
  }catch(err){console.error(err.message);process.exitCode=1;}
}
