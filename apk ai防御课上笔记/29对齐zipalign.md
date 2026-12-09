首先看看自己android sdk里面是否帮我们在path里面添加了build-tools 目录



zipalign 命令是对齐到 4 字节，省内存、加载更快。这是打包的一个标准优化步骤

```
which zipalign
```

如果有可以直接用，没有的话就在path里面添加。

或者下面我用变量的方式给大家组合到一起用：

如果which找到了，就可以直接用

```
zipalign -p -f 4 target2-cracked.apk target2-aligned.apk
```

```
zipalign  -p  -f  4  target2-cracked.apk  target2-aligned.apk
          └┬┘ └┬┘ │  └────────┬────────┘  └────────┬────────┘
          标志 标志 对齐值    输入文件            输出文件
```



首先打开build-tools 目录里的工具

~/Library/Android/sdk/build-tools/

![image-20261202031753401](./i/image-20261202031753401.png)





记住这个版本的路径，因为会有多个版本，所以自己选一个

进入终端把这个路径存到变量BT里，buildtools的缩写，注意 = 两边不要有空格，否则报错

```
bt=/Users/poison/Library/Android/sdk/build-tools/35.0.0
```

错误

```
bt = /Users/poison/Library/Android/sdk/build-tools/35.0.0/
zsh: command not found: bt
```

打印出来，变量前面加$

```
echo $bt
/Users/poison/Library/Android/sdk/build-tools/35.0.0
```

![image-20261202032744003](./i/image-20261202032744003.png)

```
"$bt/zipalign" 
```

双音好会把变量和右边字符串组合成一个整体

```
tools="$bt/zipalign"
```

```
echo $tools
/Users/poison/Library/Android/sdk/build-tools/35.0.0/zipalign
```

```
tools -p -f 4 target2-cracked.apk target2-aligned.apk
```









