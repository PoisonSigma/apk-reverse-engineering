android sdk位置：**File → Settings → Languages & Frameworks → Android SDK**，最上面的 **Android SDK Location** 就是。一般是：

```
C:\Users\你的用户名\AppData\Local\Android\Sdk
```



如果安装了android studio里面会自动装adb目录如下：

```
C:\Users\你的用户名\AppData\Local\Android\Sdk\platform-tools
```



ADB 在 Google 官方的 **SDK Platform-Tools** 工具包里，没有单独的下载页：

**官方页面**：https://developer.android.com/tools/releases/platform-tools

页面上点 **Download SDK Platform-Tools for Windows**，勾选同意协议后下载。

**Windows 版直接下载链接**（官方地址，始终是最新版）：

```
https://dl.google.com/android/repository/platform-tools-latest-windows.zip
```

adb查看连接真机命令：

```
adb devices
```





```
adb install -r -t "apk路径"
```

```
adb install -r -t app\build\outputs\apk\debug\app-debug.apk
```







### android studio打包apk

android studio中右边栏能看到真机链接的型号

![1795023258247_image](./i/1795023258247_image.png)

![1795024166299_image](./i/1795024166299_image.png)



生成apk默认位置：

![1795024311465_image](./i/1795024311465_image.png)





安卓手机调试权限：

**第 1 步：开发者选项里改几个开关**

**设置 → 系统设置 → 开发者选项**（不同版本可能在「其他设置」里），找到下面这些：

| 开关                                      | 改成   |
| ----------------------------------------- | ------ |
| USB 调试                                  | 开     |
| **禁止权限监控**                          | **开** |
| **通过 USB 验证应用** / 监控 ADB 安装应用 | **关** |
| USB 安装（有就开）                        | 开     |
