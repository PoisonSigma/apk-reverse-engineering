jadx作用，把 APK 反编译成**近似 Java 代码**，给人看懂逻辑

先打包一个apk，**默认情况下这个出的就是 debug 包**（`app-debug.apk`）

![image-20261202004855562](./i/image-20261202004855562.png)

cmd+shift+F全局搜索app里面出现的判断不是vip的字符串：不是vip

![image-20261201230336717](./i/image-20261201230336717.png)

找到以后双击





jadx可以查看AndroidManifest.xml文件

![image-20261202011014046](./i/image-20261202011014046.png)

双击可以找到代码定义

![image-20261202011132296](./i/image-20261202011132296.png)

![image-20261202011211519](./i/image-20261202011211519.png)





注意jadx要复制方法名，需要先选中，否则直接右键会不让复制，但是可以copy成 代码块

![image-20261202015219491](./i/image-20261202015219491.png)



下面没选中直接右键，然后只能copy成代码块

![image-20261202015255175](./i/image-20261202015255175.png)

![image-20261202015303334](./i/image-20261202015303334.png)



注意MainActivity里面有一个 /* JADX INFO: loaded from: classes3.dex */

![image-20261202015630079](./i/image-20261202015630079.png)





那么后续我们用apktool 就要在smali_classes3 文件夹里找

![image-20261202015834676](./i/image-20261202015834676.png)

或者后续用命令也能找到：

```
find target2-src -name "MainActivity.smali"
```

find target2-src -name "MainActivity.smali"
target2-src/smali_classes3/decom/poison/target2/MainActivity.smali
