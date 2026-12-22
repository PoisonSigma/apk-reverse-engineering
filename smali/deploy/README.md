# Linux 账号服务

假设已准备好独立 HTTPS 域名、有效证书、Nginx 和支持 node:sqlite 的 Node.js 24 LTS。示例采用 Debian / Ubuntu 与 systemd，应用只监听 127.0.0.1。代码目录与 SQLite 数据目录分开。先确认 `node --version`、`command -v node` 和 `node -e "require('node:sqlite')"`。按实际路径修改 service 文件中的 Node 路径。

## 部署

在私有仓库根目录执行以下首次部署命令。首次创建系统用户后，升级时可跳过 useradd。将 class.example.com 换成你的专用域名。

```sh
sudo useradd --system --user-group --home-dir /var/lib/smali-playground --shell /usr/sbin/nologin smaliclass
sudo install -d -m 755 /opt/smali-playground
sudo install -d -o smaliclass -g smaliclass -m 700 /var/lib/smali-playground
sudo cp -R web server.mjs accounts.mjs admin.mjs build.mjs /opt/smali-playground/
sudo install -m 644 deploy/smali-playground.service /etc/systemd/system/smali-playground.service
sudoedit /etc/systemd/system/smali-playground.service
```

将 PUBLIC_ORIGIN 设置为实际完整 HTTPS 源（不带末尾斜杠）。首次运行下面的 create 命令，管理员密码仅输出一次。请保存在密码管理器中。遗失时把 create 换成 reset 并对同一账号执行。不要把凭据、数据库或日志提交到 GitHub。

```sh
sudo -u smaliclass env DATA_DIR=/var/lib/smali-playground /usr/bin/node /opt/smali-playground/admin.mjs create teacher
sudo systemctl daemon-reload
sudo systemctl enable --now smali-playground
sudo systemctl status smali-playground --no-pager
```

将 [nginx.conf](nginx.conf) 内的 location 块放进专用域名现有的 HTTPS server 块，避免重复 location。HTTP 端口跳转 HTTPS。不要将整个仓库设成静态网站目录。执行 `sudo nginx -t && sudo systemctl reload nginx`。应用仅在 HTTPS 模式下读取代理覆盖的 X-Real-IP。若前置 CDN 或负载均衡器，须先在 Nginx 对可信代理正确还原客户端 IP，否则记录的是代理地址。[Nginx 代理配置](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)

## 开课与验收

1. 使用两个浏览器配置或两台电脑。教师访问网站，登录后打开「学员管理」，为已付费学生建立账号。到期日按 UTC 当天结束计算，留空即长期。通过私密渠道交付随机密码。
2. 验证同一学员在两个环境登录后出现两条会话，点击刷新。正常登录会记录 IP、浏览器、随机设备标识和当时的并发数。切网与恢复在线也会留下事件。设备标识只对应浏览器存储环境，同一机器不同浏览器、隐私窗口或清除存储都会产生新标识。共用出口 IP 也很常见。没有自动封号。
3. 点击「全部下线」会撤销现有会话。「停用」同时禁止再次登录。重置密码、续期或启用也会让会话退出。页面在下次校验时响应，已下载的代码无法远程收回。
4. 生成学生单文件时，在可写的仓库根目录运行 `node build.mjs https://class.example.com`。客户端内只有登录地址和前端代码，不含账号密码。HTTPS 服务地址更换后须重新打包。无需把仓库或数据库交给学生。

## 安全与维护

- 使用随机盐和 scrypt 保存密码校验值。Web 会话使用 HttpOnly、SameSite=Strict 的 Cookie，生产模式加 Secure。单文件客户端独立使用不携带 Cookie 的登录接口，学生会话令牌只保存在内存中。管理接口仅同源访问。后端未提供上传、校验或执行 Smali 的接口。
- 前台页面每 45 秒校验会话。120 秒内有活动算在线。会话空闲 30 分钟或累计 12 小时后失效。连续断网后客户端会要求重登，课中请及时保存。登录失败过多或请求量过大会限流。
- 登录事件滚动保留 30 天，后台按学员筛选显示最近 250 条。账号资料与原始数据库请限制访问，向学员说明记录内容和用途。Nginx 日志和备份需另行设置保留期，日志不要记录密码、请求正文或令牌。
- 单进程部署。升级时备份 SQLite 数据库，并将 web 目录与服务端文件一起更新，随后 `sudo systemctl restart smali-playground`。使用 SQLite 在线备份或先停止服务再备份整个数据目录，包括 WAL 文件。
- 可参考 [OWASP 密码存储指南](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) 与 [会话管理指南](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)。
