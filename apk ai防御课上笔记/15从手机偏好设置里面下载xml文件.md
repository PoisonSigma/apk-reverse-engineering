adb shell

进入手机shell模式查看偏好设置文件夹，并且找到下面的文件例如：

adb shell

```
cd /data/data/decom.poison.target2/shared_prefs/

```

查看文件：

```
cat VIP_FILE_NAME.xml
```

下载到本地电脑上修改，适合懒人修改，文件多，内容多的，不用命令替换

```bash
# 在 Mac 终端里执行
adb pull /data/data/decom.poison.target2/shared_prefs/VIP_FILE_NAME.xml ~/Desktop/
```

```
adb pull /data/data/decom.poison.target2/shared_prefs/VIP_FILE_NAME.xml .
```

上传到手机上

```
adb push ~/Desktop/VIP_FILE_NAME.xml /data/data/decom.poison.target2/shared_prefs/
```

