跟我学过claude的同学知道claude的的跳过所有危险权限命令如下：

```
claude --dangerously-skip-permissions
```

对应的codex命令：

直译：codex 危险的绕过批准和沙盒

```
codex --dangerously-bypass-approvals-and-sandbox
```

同样功能缩写如下：

```
codex --yolo
```





启动以后告诉codex帮我创建目录如下：

```
android_reverse_course/
├── AGENTS.md
├── course_outline.md
├── apk/
│   └── app-debug.apk
├── jadx_output/
├── apktool_output/
├── frida_scripts/
├── notes/
└── output/
```

![image-20261208104628815](./i/image-20261208104628815.png)





claude里面有一个claude.md文件，对应的codex里面叫：AGENTS.md

| 功能           | Claude Code           | Codex CLI            |
| -------------- | --------------------- | -------------------- |
| 全局规则文件   | `~/.claude/CLAUDE.md` | `~/.codex/AGENTS.md` |
| 项目规则文件   | `CLAUDE.md`           | `AGENTS.md`          |
| 自动读取       | 支持                  | 支持                 |
| 项目背景描述   | 支持                  | 支持                 |
| 编程规范       | 支持                  | 支持                 |
| 自定义工作流程 | 支持                  | 支持                 |

**注意：Codex 使用的是** `AGENTS.md`**，全部大写，而且 AGENTS 有一个 S。**

## **一、创建全局 AGENTS.md**

你使用的是 Mac，在终端执行：

```
mkdir -p ~/.codex
nano ~/.codex/AGENTS.md
```