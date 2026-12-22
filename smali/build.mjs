// 打包仅含学生界面和本地解释器的单文件客户端。
import {readFileSync,writeFileSync} from 'node:fs';
const address=process.argv[2]||process.env.PUBLIC_ORIGIN;
if(!address || new URL(address).origin!==address || !/^https:\/\/[A-Za-z0-9.-]+(:\d+)?$|^http:\/\/127\.0\.0\.1:\d+$/.test(address)) throw Error('用法：node build.mjs https://你的登录域名（不要加末尾斜线）');
const read=name=>readFileSync(new URL('./web/'+name,import.meta.url),'utf8');
const login=read('login.html').split('<body>')[1].split('<script')[0];
const scripts=['common.js','engine.js','lab.js','login.js'].map(f=>'<script>'+read(f)+'</script>').join('\n');
const html=read('index.html').split('<script')[0]
  .replace('<link rel="stylesheet" href="/style.css">',()=>'<meta name="login-server" content="'+address+'"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; connect-src '+address+'; form-action \'none\'; base-uri \'none\'"><style>'+read('style.css')+'</style>')
  .replace('<body>',()=>'<body>'+login+'<div id="workspace" hidden>')+'</div>'+scripts+'</body></html>';
writeFileSync('Smali-Playground.html',html);
console.log('已生成 Smali-Playground.html，登录服务器为 '+address);
