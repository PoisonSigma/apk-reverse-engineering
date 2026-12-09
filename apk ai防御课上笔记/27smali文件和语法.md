smali 类型，

注意例子里面是函数返回值的类型，Z到哪儿都表示 boolean，不限于返回值——字段、参数、局部变量、数组，凡是需要写"类型"的地方都用它。

| 缩写          | 类型                          |
| ------------- | ----------------------------- |
| `Z`           | boolean                       |
| `I`           | int                           |
| `V`           | void（无返回）                |
| `J`           | long                          |
| `F` / `D`     | float / double                |
| `L包名/类名;` | 对象，如 `Ljava/lang/String;` |



![image-20261202025733002](./i/image-20261202025733002.png)

![image-20261202025841228](./i/image-20261202025841228.png)

注意jadx里面的行数对应smali里面你的.line行数



`.locals N` 的作用：**声明这个方法要用几个"局部寄存器"。**

**先说寄存器是什么：** smali 不用变量名，用 **`v0`、`v1`、`v2`…** 这些带编号的"临时槽"来存值

- 只用 v0 → `.locals 1`
- 用了 v0、v1 → `.locals 2`
- 原来的 isVip 用了 v0、v1、v2、v3 → 所以是 `.locals 4`

isVip()里面改成return true就行了，但是smali里没有return true，



布尔在底层就是整数

所以要先把1存进寄存器，再返回寄存器

```smali
.locals 1          #要用一个局部寄存器
const/4 v0, 0x1    # 把 1（=true）放进 v0，const = "把常量装进寄存器 ，/4 用 4 位（bit） 来存这个常量 → 所以只能装很小数
return v0          # 返回 v0 寄存器，里面装的值是1
```



`const` 系列都是"往寄存器里塞一个常量"，后缀 `/4`、`/16`、`-string`、`-class` 是区分塞的是多大的数或什么类型。

**`return false` 就是把 1 换成 0：**

smali

```smali
const/4 v0, 0x0    # 0 = false
return v0
```

`.end method` = **方法定义结束**，它和开头的 `.method` 一对一配对





#### Smali可以加注释

#### 不用缩进，汇编器是按**指令和关键字**本身来解析的，根本不看你前面空了几格。

#### 必须对的是这几条

指令、寄存器名写对（`const/4`、`v0`…）

`.method` / `.end method` 成对

`.locals` 数量够用（用了 v0 → 至少 1）
