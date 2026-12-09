```
apktool d app-debug.apk -o target2-src
```

`-o` 是 output（输出）

d 是 **decode** 解码 / 反编译的简写

把 app-debug.apk 解码，结果放进 target2-src 文件夹





输出文件夹如下：

![image-20261202014237086](./i/image-20261202014237086.png)



前面我们在jadx里面的isVIP方法所在的class MainActivity 定义看到一行注释：/* JADX INFO: loaded from: classes3.dex */

按照规律，MainActivity应该在smali_classes3 文件夹里 ![image-20261202020653329](./i/image-20261202020653329.png)所在文件

![image-20261202020637637](./i/image-20261202020637637.png)

![image-20261202020829869](./i/image-20261202020829869.png)

所以我们把target2-src/smali_classes3/decom/poison/target2/MainActivity.smali  这个文件拖拽到android studio或者 文本编辑里，或者任意编辑器都行
