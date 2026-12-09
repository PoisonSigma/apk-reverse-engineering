```
apktool b target2-src -o target2-cracked.apk
```

```
apktool b 文件夹名 -o apk名
```

b  = **build**（构建 / 打包）

 d（decode 反编译）的**反操作**。

- `d` 拆开：APK → smali
- `b` 装回：smali → APK



注意apktool打包是没有签名的，之前 反编译的时候就去掉签名了
