```bash
apksigner sign \
  --ks ~/.android/debug.keystore \
  --ks-pass pass:android --key-pass pass:android \
  --ks-key-alias androiddebugkey \
  --out target2-signed.apk \
  target2-aligned.apk
```

| 参数                             | 意思                                                         |
| -------------------------------- | ------------------------------------------------------------ |
| `sign`                           | 子命令：给 APK 签名                                          |
| `--ks ~/.android/debug.keystore` | 用哪个**钥匙库（keystore）**签。这个是 Android Studio 自动建的调试签名库 |
| `--ks-pass pass:android`         | 钥匙库的**密码**，debug 库固定是 `android`（`pass:` 表示密码直接写在后面） |
| `--key-pass pass:android`        | 钥匙本身的密码，debug 也是 `android`                         |
| `--ks-key-alias androiddebugkey` | 库里**哪把钥匙**（别名），debug 固定叫 `androiddebugkey`     |
| `--out target2-signed.apk`       | 输出：签名后的 apk                                           |
| `target2-aligned.apk`            | 输入：刚对齐好的那个 apk                                     |





验证签名是否成功，可选

```
apksigner verify target2-signed.apk
```

运行没有任何输出说明没报错



uninstall 卸载之前的 

```bash
adb uninstall decom.poison.target2
```

install重装

```
adb install target2-signed.apk
```

