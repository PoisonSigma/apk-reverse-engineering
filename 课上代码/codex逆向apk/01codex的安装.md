mac下安装codex

推荐开梯子，然后用homebrew安装



```
brew install --cask codex
```

验证安装：

```
codex --version
```





## **二、通过 npm 安装（备选）**

如果你已经安装了 Node.js，也可以执行：

```
npm install -g @openai/codex
```





windows：

```
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"
```



安装好以后：登录

```
codex login
```

之后再网页弹出登录codex,之后再邮箱里面接受验证码然后填写就可以了。

执行后会自动打开浏览器，登录你的 ChatGPT Plus 账号即可，不需要另外购买 API 额度。

检查登录状态：

```
codex login status
```

## **启动 Codex**

进入你的项目目录：

```
cd "/你的项目路径"
```

## 

Homebrew 安装的版本：

```
brew update
brew upgrade --cask codex
```

如果希望像 Claude Code 一样跳过权限确认，完全自动执行：

```
codex --dangerously-bypass-approvals-and-sandbox
```

## **五、更新 Codex 到最新版本**

## **常用命令**

| 命令                 | 功能               |
| -------------------- | ------------------ |
| `codex`              | 启动 Codex         |
| `codex --version`    | 查看版本           |
| `codex login`        | 登录账号           |
| `codex login status` | 查看登录状态       |
| `codex logout`       | 退出账号           |
| `codex resume`       | 恢复历史会话       |
| `/status`            | 查看当前状态及额度 |
| `/model`             | 切换模型           |
| `/init`              | 初始化 AGENTS.md   |
| `/permissions`       | 设置执行权限       |