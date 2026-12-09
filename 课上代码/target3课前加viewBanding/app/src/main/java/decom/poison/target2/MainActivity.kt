package decom.poison.target2

import android.os.Bundle
import android.widget.Toast
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import decom.poison.target2.databinding.Test1Binding
import decom.poison.target2.databinding.ActivityMainBinding


class MainActivity : AppCompatActivity() {
//    私有成员 延迟初始化 变量名按规矩起名binding绑定，变量类型是ActivityMainBinding
//    var：它表示“可变变量”，
//    ActivityMainBinding 是 ViewBinding 根据 activity_main.xml 自动生成的绑定类
    private lateinit var binding: ActivityMainBinding
    private lateinit var test1Binding: Test1Binding
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
//        setContentView(R.layout.activity_main)

        binding = ActivityMainBinding.inflate(layoutInflater)
                test1Binding = Test1Binding.inflate(layoutInflater)
//        把 XML 变成视图树（此时还在内存里，屏幕上看不到）
//        layoutInflater直译：布局 填充器
//        调用 ViewBinding 生成类的静态工厂方法 inflate()，传入布局填充器，把 XML 布局实例化为视图树，并返回绑定对象，赋值给 binding 属性。
//        注意layoutInflater来自父类Activity
        setContentView(binding.root)
//        setContentView(test1Binding.root)
//        调用 Activity 的 setContentView 方法，将 ViewBinding 生成的视图树的根节点设置为页面的内容视图，挂载到窗口的内容区域进行显示。
//        binding.root绑定对象里的根视图
//        把视图树挂到页面窗口上，用户才看得到
//        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
        ViewCompat.setOnApplyWindowInsetsListener(binding.root) { v, insets ->
//        ViewCompat.setOnApplyWindowInsetsListener(test1Binding.root) { v, insets ->

            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }
        binding.btnBuyVip.setOnClickListener {
            Toast.makeText(this, "演示靶子，不接入支付", Toast.LENGTH_SHORT).show()
        }
    }
}