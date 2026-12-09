![image-20261120161219061](./i/image-20261120161219061.png)

```
res
├── layout
│   └── activity_main.xml   ← 界面文件
└── values
    └── strings.xml         ← 文字文件
```

大多数人平时写代码用的是 **Android 视图**，它也是 Android Studio 的默认视图。需要找某个真实文件的时候，才临时切到 **Project 视图**。

android视图会隐藏一下平时用不到的文件,project全展示出来

android视图会把文件按用途归好类（manifests、代码、资源、Gradle 配置）



**Project 视图**在这些时候用：

- 找打包出来的 APK（`app/build/outputs/apk/debug/`），Android 视图里看不到 `build` 文件夹，准备拿去逆向时切到 Project 视图

![image-20261120163319404](./i/image-20261120163319404.png)

快捷键切换是ctrl+shift+ →

ctrl+shift+ ←





![image-20261120163530856](./i/image-20261120163530856.png)



开发时候用分割左边代码右边视图设计

![image-20261120163610655](./i/image-20261120163610655.png)



下面是新建项目以后activity_main.xml文件默认文件



```
<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:id="@+id/main"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    tools:context=".MainActivity">

    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Hello World!"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toTopOf="parent" />

</androidx.constraintlayout.widget.ConstraintLayout>
```

```
<?xml version="1.0" encoding="utf-8"?> 
固定开头，声明这是一个 XML 文件，用 UTF-8 编码。所有布局文件都有，不用管。
```

```
<androidx.constraintlayout.widget.ConstraintLayout
ConstraintLayout（约束布局）
```



```
 app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toTopOf="parent
TextView里面parent 是父的意思
TextView 里那四行 app:layout_constraint... 就是约束，意思是上下左右都贴着父容器，所以 Hello World 显示在屏幕正中间。
```

这四个词代表控件的**四条边**：

| 单词       | 意思                                                     |
| ---------- | -------------------------------------------------------- |
| **Top**    | 上边                                                     |
| **Bottom** | 下边                                                     |
| **Start**  | 开始的那边，中文、英文这类从左往右写的语言里就是**左边** |
| **End**    | 结束的那边，从左往右写的语言里就是**右边**               |

为什么不直接写 Left / Right？因为阿拉伯语、希伯来语这类语言是从右往左写的。用 Start / End，系统会自动把界面左右翻转过来；写死 Left / Right 就不会翻转。

为什么start和end不用 left 和right左右来写

在flutter开发当中也会看到用阿拉巴语的时候，会从右到左排列，所以start和end不能写成左右





### 一行约束怎么读

格式是：`layout_constraint` + **我的哪条边** + `_to` + **对方的哪条边** + `Of` = 对方是谁

xml

```xml
app:layout_constraintTop_toTopOf="parent"
```

读作：**我的上边**，贴到 **parent（父容器）的上边**。

```
          ↑ Top 拉向屏幕顶部
          │
Start ←─ [Hello World] ─→ End
拉向左边  │               拉向右边
          ↓ Bottom 拉向屏幕底部
```

上下两根同时拉，力气一样大，控件就停在垂直方向的中间；左右两根同时拉，就停在水平方向的中间。所以四条全写，Hello World 就正好在屏幕正中央。



```
android:layout_marginEnd="40dp"
```

- **margin** = 外边距，也就是控件**外面**留出来的空白
- **End** = 右边（上一条讲过，从左往右写的语言里 End 就是右）
- **40dp** = 40 个 dp 单位

![image-20261120165640466](./i/image-20261120165640466.png)

安卓里也是这两个：**margin（外边距）** 和 **padding（内边距）**，概念和 Flutter 完全一样。

### Flutter 和 Android 写法对照

| Flutter                                | Android XML                                                  | 意思                 |
| -------------------------------------- | ------------------------------------------------------------ | -------------------- |
| `margin: EdgeInsets.all(16)`           | `android:layout_margin="16dp"`                               | 四周外边距           |
| `padding: EdgeInsets.all(16)`          | `android:padding="16dp"`                                     | 四周内边距           |
| `EdgeInsets.only(left: 16)`            | `android:layout_marginStart="16dp"` / `android:paddingStart="16dp"` | 只设左边             |
| `EdgeInsets.only(right: 16)`           | `layout_marginEnd` / `paddingEnd`                            | 只设右边             |
| `EdgeInsets.only(top: 16)`             | `layout_marginTop` / `paddingTop`                            | 只设上边             |
| `EdgeInsets.only(bottom: 16)`          | `layout_marginBottom` / `paddingBottom`                      | 只设下边             |
| `EdgeInsets.symmetric(horizontal: 16)` | `layout_marginHorizontal` / `paddingHorizontal`              | 左右同时设           |
| `EdgeInsets.symmetric(vertical: 16)`   | `layout_marginVertical` / `paddingVertical`                  | 上下同时设           |
| `Padding(padding: ..., child: ...)`    | 直接给控件写 `android:padding`                               | 安卓不需要额外包一层 |

![image-20261120171810467](./i/image-20261120171810467.png)
