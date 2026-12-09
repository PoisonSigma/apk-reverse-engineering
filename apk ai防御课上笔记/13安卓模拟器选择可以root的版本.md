1![image-20261124202223080](./i/image-20261124202223080.png)

Tools - device manager

![image-20261124202245360](./i/image-20261124202245360.png)

![image-20261124202302809](./i/image-20261124202302809.png)

![image-20261124202315251](./i/image-20261124202315251.png)

![image-20261124202400231](./i/image-20261124202400231.png)

**有 ▷ 图标**的机型（Pixel 7/8/9/10、Medium Phone 等）对应带 Google Play 的系统镜像。这种镜像是正式版（user build），`adb root` 会被拒绝，没法 root

**没有图标**的机型（Pixel 6、Pixel 6 Pro、Pixel 5、Pixel 4a）可以装不带 Play 的镜像，`adb root` 一条命令就能拿到 root。

![image-20261124202519862](./i/image-20261124202519862.png)

![image-20261124202728770](./i/image-20261124202728770.png)

点 **API** 下拉框，改成 **API 34 "UpsideDownCake"; Android 14.0**。如果列表里没有 34，选 **API 33（Android 13）**。

![image-20261124203010328](./i/image-20261124203010328.png)

![image-20261124203148588](./i/image-20261124203148588.png) 



输入

```
adb devices 
```

会显示模拟器链接上

`emulator-5554` 是设备编号。`emulator` 表示这是模拟器，`5554` 是它占用的端口号。第一台模拟器一般是 5554，第二台是 5556。真机的话这里会显示一串序列号。

adb devices
List of devices attached
emulator-5554	device





## `adb root`：把 adb 切换成 root 身份

```
adb root
```

会显示用root重启adb 

restarting adbd as root

手机里有个后台服务叫 **adbd**（adb daemon），专门接收电脑发来的命令。

输入： 

```
adb shell whoami
```

`adb shell` 表示在手机上执行后面的命令。

`whoami` 是 Linux 命令，意思是"我是谁"，会返回当前用户名

显示root. 

- 平时它以普通用户 `shell` 的身份运行，权限有限。这行输出的意思是"正在以 root 身份重启 adbd"。
- 只有 **Google APIs 这类调试版镜像**才允许这样做。如果当初选了 Play Store 镜像，这里会报 `adbd cannot run as root in production builds`。前面专门选 Google APIs，就是为了这一步。





注意adb shell是一次性命令，执行完就退出，

所以输入下面cd进入目录的命令，进入结束后又退出，无法停留在手机的 /data/data 目录下

```
adb shell cd /data/data
```

直接查看包名

```
adb shell ls /data/data
```

`adb shell 命令` 这种写法是**一次性**的：

1. 在手机上临时开一个命令行
2. 执行 `cd data`，切换到 data 目录
3. 命令行马上关闭，你回到了 Mac 的终端





# adb unroot 退出root身份

```
adb unroot
```

adb shell whoami
shell

下面退出root以后无法查看文件夹/data/data

adb shell ls /data/data
ls: /data/data: Permission denied



app 的私有数据在普通手机上相对安全，而 root 之后就能被读写





如果像我一样安装有删除，空间很大，设置空间4G的命令：

```
sed -i '' 's/disk.dataPartition.size=10G/disk.dataPartition.size=4G/' ~/.android/avd/Pixel_6.avd/config.ini
```

