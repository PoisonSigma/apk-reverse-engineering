package decom.poison.target2

import android.os.Bundle
import android.view.View
import android.widget.Toast
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import decom.poison.target2.databinding.ActivityMainBinding



class MainActivity : AppCompatActivity() {
    //    私有成员 延迟初始化 变量名按规矩起名binding绑定，变量类型是ActivityMainBinding
//    var：它表示“可变变量”，
//    ActivityMainBinding 是 ViewBinding 根据 activity_main.xml 自动生成的绑定类
    private lateinit var binding:ActivityMainBinding
//    private lateinit var binding:Test1Binding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
//        setContentView(R.layout.activity_main)
//        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
//    注意在project视图下app下的build.gradle.kts       里的29行compileOptions {}后加入3行
// ↓↓↓ 新加的 3 行：打开 ViewBinding
//    buildFeatures {
//        viewBinding = true
//    }
        binding = ActivityMainBinding.inflate(layoutInflater)

        setContentView(binding.root)
        //        把 XML 变成视图树（此时还在内存里，屏幕上看不到）
//        layoutInflater直译：布局 填充器
//        调用 ViewBinding 生成类的静态工厂方法 inflate()，传入布局填充器，把 XML 布局实例化为视图树，并返回绑定对象，赋值给 binding 属性。
//        注意layoutInflater来自父类Activity
        ViewCompat.setOnApplyWindowInsetsListener(binding.root) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }
//        系统告诉根布局状态栏占了顶部 X 像素，导航栏占了底部 Y 像素时，根布局就给自己加上相同大小的内边距，让内容避开这些区域。
//        WindowInsets 直译是"窗口嵌入物"，意思是系统占掉的屏幕边缘区域，比如状态栏多高、导航栏多高。
//        setOnApplyWindowInsetsListener：给某个 View 设置一个监听器，系统把"边缘被占了多少"告诉这个 View 时，就执行花括号里的代码。
//        binding.root：布局的根视图，也就是 XML 里 id="@+id/main" 的那个 ConstraintLayout。
//        注释掉的第 24 行用的是 findViewById(R.id.main)，拿到的是同一个 View，这里换成了 ViewBinding 的写法。
        //setOnClickListener定义在祖宗类的View里面
//        btnBuy定义在ActivityMainBinding里
        binding.btnBuy.setOnClickListener {
//        binding.textView.setOnClickListener {
            onClickBtnBuy()
        }
        binding.btnPremium.setOnClickListener{onClickBtnPremium()}
    }

    private fun onClickBtnPremium() {
//        注意当前MainActivity 可以当上下文用，继承祖宗类里面有
//        MainActivity
//        → AppCompatActivity
//        → ... → Activity
//        → ContextThemeWrapper
//        → ContextWrapper
//        → Context
        Toast.makeText(this, "点击进入vip", Toast.LENGTH_SHORT).show()
        isVip()
    }
    private fun isVip(): Boolean{
        val sharedPreferences = getSharedPreferences("vip_prefs", MODE_PRIVATE)
        print("sharedPreferences=$sharedPreferences")
        return true
    }
    private fun onClickBtnBuy() {
        Toast.makeText(this, "演示靶子1", Toast.LENGTH_LONG).show()
    }

    private fun onClickBuy(){
        
    }
}