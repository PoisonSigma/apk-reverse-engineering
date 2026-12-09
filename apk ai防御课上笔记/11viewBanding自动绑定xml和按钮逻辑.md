project视图下app下的build.gradle.kts

![image-20261124170151187](./i/image-20261124170151187.png)

找到android 下的compileOptions {}后面的，加上

```
// ↓↓↓ 新加的 3 行：打开 ViewBinding
    buildFeatures {
        viewBinding = true
    }
```

![image-20261123185311289](./i/image-20261123185311289.png)

| 代码里的东西             | 比喻                                              |
| ------------------------ | ------------------------------------------------- |
| `activity_main.xml` 布局 | **装修图纸**：画着哪里放文字、哪里放按钮          |
| `MainActivity.kt`        | 负责“按了哪个按钮做什么事”                        |
| `binding`                | 让xml每个视图布局，对应连线到哪个kt文件代码逻辑里 |

```kotlin
import android.widget.Toast
import decom.poison.target2.databinding.ActivityMainBinding
```

Toast 是引入要弹出对话框的文件，很多框架都用flutter和ios也有这个





#**定义一个页面，叫 MainActivity。** 冒号后面继承 `AppCompatActivity` 表示“它是一个标准的安卓页面”，自带页面该有的所有功能

| 位置                            | 冒号的意思 |
| ------------------------------- | ---------- |
| `class 类名 : 父类()`           | **继承**   |
| `变量名: 类型` / `参数名: 类型` | 声明类型   |

1.



冒号加类名是继承 class A:B，A继承B，继承B所有功能，如果A自己有新功能，可以额外添加

```
class MainActivity : AppCompatActivity() { 类的继承
```



### 2.变量名后面的冒号是声明类型

冒号变量类型，声明变量

```
val name: String = "张三"  
```

| 代码                    | 专业术语（中 / 英）                                          | 讲解                                                         |
| ----------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| 整行                    | **属性**（Property），也叫**成员变量**（Member Variable）    | 写在类里面、函数外面的变量，属于整个类，类里任何函数都能使用 |
| `private`               | **可见性修饰符**（Visibility Modifier）                      | 限定访问范围。`private` 表示只有本类内部能访问，其他类看不到 |
| `lateinit`              | **延迟初始化修饰符**（Late-initialized）注意，这个要手动赋值 | 声明时先不赋值，承诺在使用之前一定会赋值                     |
| `var`                   | **可变变量**（Mutable），与 `val` 相对                       | `var` 赋值后还能再改；`val` 只能赋值一次（只读）             |
| `binding`               | **标识符 / 属性名**（Identifier）                            | 变量的名字，按惯例叫 binding                                 |
| `: ActivityMainBinding` | **类型声明**（Type Annotation）                              | 规定这个属性只能存放 ActivityMainBinding 类型的对象          |

|                  | `lateinit` 延迟初始化                        | `by lazy` 懒加载                   |
| ---------------- | -------------------------------------------- | ---------------------------------- |
| 谁来初始化       | **你自己**手动赋值                           | **系统自动**，第一次访问时执行     |
| 忘了初始化会怎样 | 崩溃：`UninitializedPropertyAccessException` | 不存在“忘了”，用到时自动创建       |
| 搭配             | 只能用 `var`（可变）                         | 只能用 `val`（只读）               |
| 初始化次数       | 可以多次重新赋值                             | 只执行一次，之后一直返回同一个对象 |

- 

![image-20261123170510245](./i/image-20261123170510245.png)



![image-20261123170446577](./i/image-20261123170446577.png)





把这个activity_main.xml文件自动生成ActivityMainBinding.java文件

![image-20261123172025927](./i/image-20261123172025927.png)

在新建一个xml的时候

![image-20261123172414704](./i/image-20261123172414704.png)

![image-20261123172443457](./i/image-20261123172443457.png)

![image-20261123172458763](./i/image-20261123172458763.png)

根据test1自动生成java文件
