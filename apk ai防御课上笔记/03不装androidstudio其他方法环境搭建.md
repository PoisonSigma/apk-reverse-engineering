> Android Studio 本身不负责打包，它只是一个"外壳"。真正生成 APK 的是它背后的三样东西：
>
> | 组件            | 作用                       | 装了 Android Studio 时 |
> | --------------- | -------------------------- | ---------------------- |
> | **JDK**         | 编译 Java/Kotlin           | 自带                   |
> | **Android SDK** | 安卓的编译工具和系统库     | 自带                   |
> | **Gradle**      | 构建工具，把代码打包成 APK | 工程里自带             |
>
> 这三样单独装上，用 VS Code 写代码、用命令行打包，效果完全一样。
>
> ### 逐个回答你的问题
>
> - **不装 Android Studio 能生成 APK 吗？** 能，在命令行执行 `gradlew assembleDebug` 就行。
> - **能写原生代码吗？** 能。Kotlin/Java 代码就是普通文本文件，任何编辑器都能写。
> - **能做出想要的 APK 吗？** 能，功能上没有任何限制。Android Studio 只是写起来更方便（有代码提示、布局预览、调试器）。
> - **VS Code / Claude Code 能生成 APK 吗？** 能。Claude Code 可以从零写出整个工程，然后自己跑打包命令。
> - **能生成靶子 App 吗？** 能。你的项目里那个 apk-target-builder 生成的就是一个标准 Gradle 工程，在哪里打包都可以。
>
> ### 不装 Android Studio 的环境搭建（Windows）
>
> **1. 装 JDK 17**
>
> 下载 Eclipse Temurin JDK 17（adoptium.net），安装时勾选"设置 JAVA_HOME"。
>
> **2. 装 Android SDK 命令行工具**
>
> 去 developer.android.com/studio，页面拉到最底部，找到 **“Command line tools only”**，下载 Windows 版。
>
> 解压后的目录结构必须是这样（`latest` 这一层要自己建）：
>
> ```
> C:\Android\sdk\cmdline-tools\latest\bin\sdkmanager.bat
> ```
>
> **3. 设置环境变量**
>
> ```
> ANDROID_HOME = C:\Android\sdk
> Path 里追加:  C:\Android\sdk\cmdline-tools\latest\bin
>               C:\Android\sdk\platform-tools
> ```
>
> **4. 用 sdkmanager 装编译所需组件**
>
> bash
>
> ```bash
> sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0"
> sdkmanager --licenses      # 一路输入 y 同意协议
> ```
>
> **5. 打包**
>
> 进入工程目录：
>
> bash
>
> ```bash
> gradlew assembleDebug
> ```
>
> 生成的 APK 在 `app\build\outputs\apk\debug\app-debug.apk`。
>
> **6. 装到手机**
>
> bash
>
> ```bash
> adb install app-debug.apk
> ```
>
> ### 用 Claude Code 生成靶子的流程
>
> 环境搭好后，在 Claude Code 里说一句话就够了：
>
> ```
> 帮我生成一个安卓靶子 App，Kotlin 写，带一个序列号校验界面，
> 正确序列号是 VIP-2026-ABCD，然后打包成 debug APK
> ```
>
> Claude Code 会自动完成：建工程目录 → 写 `build.gradle.kts` → 写 `MainActivity.kt` 和布局 → 执行 `gradlew assembleDebug` → 告诉你 APK 在哪。打包报错的话，它会读错误信息并自己修。
>
> 有一个常见的坑：Gradle 工程需要 `gradle-wrapper.jar` 这个二进制文件，AI 没法凭空"写"出来。解决办法任选一个：
>
> - 本机装一个 Gradle（`scoop install gradle` 或官网下载），在工程里执行一次 `gradle wrapper` 生成
> - 或者从任意一个现成的安卓工程里，把 `gradle/wrapper/` 文件夹和 `gradlew`、`gradlew.bat` 复制过来
>
> ### 给课程的建议
>
> |          | Android Studio 路线      | VS Code + Claude Code 路线                           |
> | -------- | ------------------------ | ---------------------------------------------------- |
> | 环境搭建 | 一个安装包搞定           | 要手动配 4~5 步                                      |
> | 模拟器   | 自带，点一下就能用       | 要用 `avdmanager` 命令行建，比较麻烦，建议直接用真机 |
> | 写代码   | 代码提示、布局预览很完善 | 依赖 AI 生成，自己改代码时提示较弱                   |
> | 适合谁   | 零基础学员               | 已经会 Claude Code、想快速批量生成靶子的人           |
>
> 可以两条路都放进课程：
>
> - **模块 0~1** 用 Android Studio，学员入门门槛最低，不会卡在环境配置上
> - **加一节选修课**：《用 Claude Code 一句话生成靶子 APK》，演示命令行路线。这节课本身就是卖点，跟你"学 Claude 技术"的主线也契合
>
> 需要的话，我可以把这套"无 Android Studio 环境搭建 + Claude Code 生成靶子"的步骤整理成一份课程文档，存到你的项目里。
