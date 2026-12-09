> 注：
>
> Android Studio 本身不负责打包，它只是一个"外壳"。真正生成 APK 的是它背后的三样东西：
>
> | 组件            | 作用                       | 装了 Android Studio 时 |
>| --------------- | -------------------------- | ---------------------- |
> | **JDK**         | 编译 Java/Kotlin           | 自带                   |
>| **Android SDK** | 安卓的编译工具和系统库     | 自带                   |
> | **Gradle**      | 构建工具，把代码打包成 APK | 工程里自带             |

## 0-2 Mac 从零安装 Android Studio 与工具链

这节在一台干净的 Mac 上装好全部工具：Homebrew → Android Studio（带 SDK 和 JDK）→ 命令行环境 → jadx / apktool → 模拟器。按 A–J 的顺序做，每步做完都有验证。Frida、Burp、Ghidra 留到用它们的模块再装。



| 查什么 | 在哪看 | 要求（官方） | 决定什么 |
| --- | --- | --- | --- |
| 芯片 | 「芯片」写 Apple M1/M2/M3/M4，或「处理器」写 Intel | Apple M1 或 6 代以后 Intel | 下载哪个安装包、模拟器选哪个镜像 |
| macOS 版本 | 同一窗口「macOS」一行 | 最低 macOS 12 | 太老先升级系统 |
|            |                                                    |                            |                                  |
|            |                                                    |                            |                                  |



###  下载 Android Studio

developer.android.com/studio

https://developer.android.com/studio?hl=zh-cn

1. 浏览器打开 `developer.android.com/studio`（国内打不开可以试 `developer.android.google.cn/studio`）【录屏】。
2. 点 Download Android Studio。弹出许可协议，滚到最底勾上 `I have read and agree with the above terms and conditions`。
3. 按 A 里查到的芯片选安装包：Apple 芯片选 **Mac with Apple chip**（文件名以 `mac_arm.dmg` 结尾），Intel 选 **Mac with Intel chip**（`mac.dmg`）。我写这份脚本时官网的稳定版是 Rabbit 2，文件叫 `android-studio-rabbit2-patch1-mac_arm.dmg`；你录课时版本名可能又变了，步骤一样。
4. 文件 1 GB 多，等下载完。

### D. 安装并第一次打开

1. 双击下载好的 dmg，弹出的窗口里把 Android Studio 图标**拖到右边的 Applications 文件夹**【录屏】。
2. 等拷贝完，在访达侧栏点 ⏏ 推出 dmg。
3. 打开「应用程序」，双击 Android Studio。macOS 会问「这是从互联网下载的 App，确定要打开吗」，点**打开**。
4. 问是否导入旧设置（Import Android Studio Settings）：第一次装选 **Do not import settings**，点 OK。
5. 如果问是否把使用数据发给 Google，随你选。

### E. 跑完 Setup Wizard（10–20 分钟，看网速）

Setup Wizard 会把开发要用的 SDK 组件一起下下来。版本不同，页面顺序可能略有差别，按页面标题对着做【录屏】：

1. **Welcome**：点 Next。
2. **Install Type**：选 **Standard**，Next。
3. 如果有选主题的页面，浅色深色随意。录课建议选浅色，压缩后更清楚。
4. **Verify Settings**：这页列出 SDK 装在哪（默认 `/Users/你的用户名/Library/Android/sdk`）和要下载的组件、总大小。拍个照或记下路径，点 Next。
5. **License Agreement**：左边会列出好几份许可（比如 `android-sdk-license`、`android-sdk-arm-dbt-license`）。**每一份都要点开，右下选 Accept**。只接受第一份的话 Finish 是灰的。
6. **Downloading Components**：等进度跑完，会下好几个 G。
7. 点 Finish，进入 **Welcome to Android Studio** 欢迎页，装好了。

### 



菜单 Android Studio → Settings…，快捷键 ⌘ + 逗号，再进 Languages & Frameworks → Android SDK。）

![image-20261117200112339](./i/image-20261117200112339.png)

1. **Preview/CANARY、带正式版本号**的才是稳定版

   ![image-20261117201820440](./i/image-20261117201820440.png)

2. ![image-20261117201842898](./i/image-20261117201842898.png)

3. ![image-20261117201856206](./i/image-20261117201856206.png)

4. ![image-20261117201909136](./i/image-20261117201909136.png)

5. ![image-20261117201916703](./i/image-20261117201916703.png)

6. 点一下 **Android SDK Platform-Tools** 前面的 ➖，也变成 **✅**；

7. **SDK Patch Applier v4** 是 SDK 管理器自己用的一个小工具：更新某个组件时，它不用重新下载整个包，只下载「差异补丁」打上去，更新更快。

8. ![image-20261117202203003](./i/image-20261117202203003.png)



- 
