# Smali Playground

Poison 老师的安卓 APK 安全课程练习程序。学生在 Windows 或 macOS 的浏览器里写 Smali，解释器、语法检查、寄存器和 DEX 指令编码全在本地运行。无需安装 PySmali、Android SDK 或 Java。独立实现，无第三方运行库。

![本地寄存器与 DEX 字节对照](preview.png)

## 老师先在本机试课

教师电脑或 Linux 服务端使用 Node.js 24 LTS 或更新的受支持版本，需带 node:sqlite。无需 npm install。Mac 双击「本机演示.command」，Windows 双击「demo.cmd」，也可在仓库根目录运行以下命令。

```sh
node demo.mjs
```

保持终端开启，访问 [本机课堂](http://127.0.0.1:18788)。终端分别显示管理员和学员的随机演示密码，每次重启都会更换。用教师账号登录后点「学员管理」。还可以用学员账号打开 `.local-demo/Smali-Playground.html`，该文件仅连接同一台电脑的演示服务。按 Ctrl+C 停止。正式课程使用独立的生产数据目录，勿把演示账号发给学员。

## 一分钟讲清 return

1. 「布尔返回」沿用 isVip()Z 的教学简化版。把 0x1 改成 0x0，观察 true 变成 false。这里省略实际 App 的偏好设置读取。
2. 「寄存器编号」给 v0 写入 1，给 v1 写入 7。先请同学预测 return v1 返回什么，再换成 return v0。
3. 「纠错练习」输入 return 0x01。DEX 的 0F 后面只有一个 8 位寄存器编号，0F 01 已经表示 return v1，无法表达“返回常量 1”。点击「应用修正」即可试跑。
4. 「直接返回参数」让同学发现 .locals 0 也可以直接 return p0。只要值已经在寄存器里，就无须先复制。立即数可以直接写进 const/4 或 add-int/lit8，因为它们各自的格式留了立即数字段。

点击代码或 DEX 行看语法与设计原因。关掉「实时运行」后可用 F8 单步、后退、回到入口，Ctrl / Command + Enter 运行到底。编辑器保留本次页面中各例题的修改。按「保存」下载当前方法文本。刷新、退出或凭据失效会丢失未保存内容。

### 范围与误差

支持 7 个案例、56 条指令，包括整型算术与位运算、条件跳转、goto、move、const、return。支持单个方法或指令片段，裸片段默认 4 个局部槽位。支持 I、Z 参数，I、Z、V 返回类型。本工具把 Z 限为 0/1，展示的是小端 DEX 指令字节，不生成完整 DEX 文件。最多 32 个寄存器、400 行、16000 字符和 5000 步。轨迹表显示最近 100 步。

课堂版不包含完整汇编器、ART 数据流校验、Android API、对象、宽类型或 invoke 指令。语法通过只表示通过本子集检查，未执行到的路径仍可能有错。规范可查 [Dalvik 字节码](https://source.android.com/docs/core/runtime/dalvik-bytecode?hl=zh-cn) 与 [DEX 指令格式](https://source.android.com/docs/core/runtime/instruction-formats?hl=zh-cn)。

## 正式使用

按 [Linux 部署说明](deploy/README.md) 配置账号服务器。管理员手动核实付费并创建学员，账号有到期日或长期授权。没有公开注册或支付平台接口。只有管理员能查看记录、停用、重置密码、续期或强制下线。

- 浏览器版直接访问自己的 HTTPS 域名，登录后取得前端资源。
- 双击版用 `node build.mjs https://class.example.com` 生成 `Smali-Playground.html`，换成已部署的真实域名。只把生成的文件发给学员。该文件运行时无需 Node，仍需联网登录和维持会话。浏览器限制本地文件联网时用浏览器版。
- 两种方式均不上传练习代码或寄存器结果。账号服务器只处理身份、权限和会话记录。私有 GitHub 仓库能控制源码获取，交到学生手上的客户端仍可能被复制或修改。对访问控制要求较高时，优先使用登录后才发放静态文件的浏览器版。

## 测试

```sh
node --test test/*.test.mjs
```

测试自动建立临时数据库，覆盖示例、DEX 字节、错误定位、登录权限、两个 IP 并发、到期日设置、停用和密码重置。学生端无需安装测试工具。
