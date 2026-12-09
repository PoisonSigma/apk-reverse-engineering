![image-20261201000728433](/Users/poison/Library/Application Support/typora-user-images/image-20261201000728433.png)





![image-20261201001331684](/Users/poison/Library/Application Support/typora-user-images/image-20261201001331684.png)

注意如果是启动的activity会多出来下面的intent-filter

```
<intent-filter>
    <action android:name="android.intent.action.MAIN" />

    <category android:name="android.intent.category.LAUNCHER" />
</intent-filter>
```

|               | test2（勾了）                          | test3（没勾）                |
| ------------- | -------------------------------------- | ---------------------------- |
| intent-filter | 有 `MAIN`+`LAUNCHER` 这一段            | 完全没有                     |
| exported      | `true`                                 | `false`                      |
| 标签写法      | `<activity ...> … </activity>`（成对） | `<activity ... />`（自闭合） |

- test2 要被**外部**（系统桌面的 Launcher）启动，凡是带对外 intent-filter 的组件，就必须 `exported="true"`，否则桌面点不开。
- test3 不对外，只给自己 App 内部用，所以设成 `false`——更安全，默认就把门关上。

- **安全角度**：`exported` 这个属性在真实 App的问题， "true"` 意味着别的 App 也能把这个页面拉起来，不只是桌面。如果某个本该内部用的 Activity（比如一个已登录才该进的页面）被误设成 `true`，别的 App 就能直接拉起它、绕过前面的登录/校验——这是真实项目里常见的"组件暴露"漏洞。
- **逆向角度**：Manifest 里有**两个** `MAIN`+`LAUNCHER`（MainActivity 和 test2），说明这个 App 有两个桌面入口。所以逆向时"找入口"不能只看一个，要把整份 Manifest 的 intent-filter 都扫一遍





给新的test2加一个启动图标

```
<activity
    android:name=".test2"
    android:icon="@android:drawable/star_big_off"
```

运行以后会发现桌面有个🌟 直接启动test2

![image-20261201002629208](./i/image-20261201002629208.png)
