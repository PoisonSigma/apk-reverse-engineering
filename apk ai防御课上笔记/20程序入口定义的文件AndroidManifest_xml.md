打开文件AndroidManifest.xml

![image-20261130235506653](./i/image-20261130235506653.png)

下面是他的物理文件夹目录：

![image-20261130235635165](./i/image-20261130235635165.png)

android:exported="true">                                       允许被系统/桌面启动

<action android:name="android.intent.action.MAIN" />       这是程序入口

<category android:name="android.intent.category.LAUNCHER" /> 在桌面/应用列表显示图标



用户点这个 App 的图标 → 打开的就是这个 Activity"。所以找入口，就是找同时带这两行的那个 activity。

`android:name=".MainActivity"` 开头那个**点**是简写，表示"包名 + MainActivity"，补全就是 `decom.poison.target2.MainActivity`。

`android:exported="true"`  exported直译：出口，是说"允许 App 外部系统桌面来启动它"。当图标入口的 Activity 必须是 `true`，否则桌面点不开；而且 Android 12 以后，凡是带 `intent-filter` 的组件都**强制**要显式写 `exported`，不写编译都过不了。





