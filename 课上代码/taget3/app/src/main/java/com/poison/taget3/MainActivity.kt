package com.poison.taget3

import android.content.ComponentName
import android.content.Intent
import android.os.Bundle
import android.widget.Toast
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import com.poison.taget3.databinding.ActivityMainBinding

class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)
        ViewCompat.setOnApplyWindowInsetsListener(binding.root) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }
        binding.btnJumpTest2.setOnClickListener {
            onClickJumpTest2()
        }
    }

    fun onClickJumpTest2() {
//        安卓11之后当前app要加：AndroidManifest.xml 里
//
//位置是：<manifest> 里面、<application> 外面，和 <application> 平级（是兄弟关系，不能放进 application 里）。习惯上写在 <application> 前面：
//        <queries>
//        <package android:name="decom.poison.target2" />
//        </queries>
//        Intent() 调用 Intent 类的无参构造函数，实例化一个 Intent 对象。Intent 是 Android 组件间通信的消息对象，用于描述一次操作请求（启动 Activity、
//        // Intent（）先造一个空的启动单.apply { ... } —— 这是 Kotlin 的作用域函数。它的作用是：对刚造出来的这个 Intent 做一串配置，配置完返回这个对象本身，赋值给 i
//        .apply { ... } 是 Kotlin 标准库的作用域函数，签名为 inline fun <T> T.apply(block: T.() -> Unit): T。它以调用它的对象作为接收者（receiver），在 lambda 内把 this 绑定为该对象，执行完 block 后返回接收者本身（返回值是该对象，不是 block 的计算结果）。因此 lambda 内的 component = ... 等价于 this.component = ...，作用于这个 Intent 实例；apply 返回配置后的同一个实例，赋给 i。
        var i = Intent().apply {
            component = ComponentName(
                "decom.poison.target2",            // 目标 App 的包名
                "decom.poison.target2.test2"       // 目标 Activity 的完整类名
            )
        }
        startActivity(i)//启动activity
    }

}