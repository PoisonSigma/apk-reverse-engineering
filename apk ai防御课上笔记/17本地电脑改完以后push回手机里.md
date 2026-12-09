加入本地电脑改完要push回去

例如这个文件：VIP_FILE_NAME_NAME.xml

把电脑上改好的文件推到手机的临时目录

```bash
adb push 文件名.xml /data/local/tmp/
```

例如：

```
adb push VIP_FILE_NAME.xml /data/local/tmp/
```





然后使用cp复制



 借 App 身份，把临时目录里的文件复制进 shared_prefs

```
adb shell run-as decom.poison.target2 cp /data/local/tmp/VIP_FILE_NAME.xml shared_prefs/VIP_FILE_NAME.xml
```

adb shell run-as decom.poison.target2 cp /data/local/tmp/文件名.xml shared_prefs/文件名.xml

cp -i /data/local/tmp/文件名.xml shared_prefs/文件名.xml

