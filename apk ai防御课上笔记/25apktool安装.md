https://github.com/iBotPeaches/Apktool/releases

注意mac卡 apktool安装方法很多，下面推荐简单的homebrew方法，其他方法还要在终端输入点别的，如果brew install装不了，需要梯子

```
brew install apktool
```







Windows:

### 标准装法（官方）

1. 下 **Windows 包装脚本 `apktool.bat`**：到 https://apktool.org/docs/install/ →  **右键 → 链接另存为** → 文件名填 apktool.bat（直链一般是 `https://raw.githubusercontent.com/iBotPeaches/Apktool/master/scripts/windows/apktool.bat`）。
2. 下最新 jar **`apktool_3.0.3.jar`**（`https://github.com/iBotPeaches/Apktool/releases`），**重命名为 `apktool.jar`**。
3. 把 **`apktool.bat` 和 `apktool.jar` 放进同一个目录**。两种放法：
   - 放 **`C:\Windows`**（它本来就在 PATH 里，省事，但要管理员权限）—— 官方就是让你把 apktool.jar 和 apktool.bat 都移到 Windows 目录（通常 C:\Windows）。 [apktool](https://apktool.org/docs/install/)
   - 或放自建目录如 **`C:\tools\apktool`**，然后把这个目录**加进 PATH 环境变量**（你那份《Windows 配置 ADB 环境变量》里加 PATH 的操作一模一样）。
4. 开个新的 cmd，`apktool --version` 能出 `3.0.3` 就成。

### ![image-20261202012336269](./i/image-20261202012336269.png)

![image-20261202012428574](./i/image-20261202012428574.png)

![image-20261202012525092](./i/image-20261202012525092.png)

![image-20261202012555168](./i/image-20261202012555168.png)

**第 3 步 · jar 重命名为 `apktool.jar`**
 把 `apktool_3.0.3.jar` 改名成 **`apktool.jar`**（去掉版本号）。同样注意别变成 `apktool.jar.jar`。

![image-20261202012721368](./i/image-20261202012721368.png)

现在把这2个文件放到一个文件夹里，例如： `C:\tools\apktool` 里 apktool.bat apktool.jar。



**第 4 步 · 让系统能找到它（加 PATH）**

这个在windows添加path的系统环境变量，在前面演示windows安装android studio的时候给大家录制过视频，这里跟前面一样，就是把apktool.bat apktool.jar这2个文件所在目录添加到path的系统环境变量里，目的是让这个文件目录在 cmd命令行的任意目录下都能直接打apktool，如果不加系统环境变量就要在cmd里面 cd，进入这个apktool.bat apktool.jar 文件所在目录里，再用apktool命令才能被找到

 页面第 4 步说可以丢进 `C:\Windows`（省事但要管理员权限）；**更干净的是放自建目录 + 加 PATH**（页面第 5 步，也正是你《Windows 配置 ADB 环境变量》那节的操作）：

- Win 搜 **"环境变量"** → 编辑系统环境变量 → **环境变量** → 在 **系统变量** 的 **Path** 里 → 编辑 → 新建 → 填 **`C:\tools\apktool`** → 一路确定。

**第 5 步 · 验证**
 **重新开一个 cmd**（PATH 改了必须新开窗口才生效）→ 敲 `apktool --version` → 出 **`3.0.3`**





命令行输入命令验证结果

```
apktool --version
```

显示版本号
