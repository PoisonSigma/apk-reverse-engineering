1.本方法可以在android studio里面停用模拟器，或者把usb 链接的真机拔usb线

2.![image-20261126193433515](./i/image-20261126193433515.png)



指定让模拟器root

```
adb -e root
```

真机没有root情况会提示如下

```
adb root
```

adbd cannot run as root in production builds



```
adb -d 前缀是真机
```



```
adb -d shell
```



现在以app 包自己的身份开运行，格式：

```
run-as 包名 sh
```

例如：

```
run-as decom.poison.target2 sh
```

安卓系统自带这个run-as程序，例如下面以shell身份登录以后运行which查找，会看到在/system/bin目录下

```
adb shell
RE5489:/ $ which run-as
/system/bin/run-as
```

会自动进入这个包下的目录，并且是以这个包就是这个app自己的身份运行,run-as是

但是在没有root手机上无法知道包名,列出包名命令：



下面是列出所有包

```
pm list packages
```



列出第三方自己装的 包

```
pm list packages -3
```



使用run-as decom.poison.target2 sh 之后 ,用ls能看到shared_prefs 文件夹，然后cd shared_prefs 之后能看到xml文件

```
run-as decom.poison.target2 sh
cd shared_prefs
```

使用手机上自带的命令sed 去修改xml文件

```
sed  -i  's/旧内容/新内容/'  文件名
```

例如下面，把内容name="IS_VIP_TAG" value="false" 替换成 name="IS_VIP_TAG" value="true"

```
sed -i 's/name="IS_VIP_TAG" value="false"/name="IS_VIP_TAG" value="true"/' VIP_FILE_NAME.xml 
```

如意，这个外层是单引号，里面是双引号，如果要改的内容也是单引号，那么外层用双引号，另外安卓xml文件里，一般都是双引号，所以外层用单引号

- `sed`：手机自带的文本替换工具

- `-i`：直接改文件本身。不加的话，只把改好的结果显示在屏幕上，文件不变

- `s/旧/新/`：s 是替换（substitute），把"旧内容"换成"新内容"

  
