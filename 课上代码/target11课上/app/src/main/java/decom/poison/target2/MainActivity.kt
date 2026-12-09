package decom.poison.target2

import android.content.Intent
import android.os.Bundle
import android.util.Log
import android.widget.Button
import android.widget.Toast
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.edit
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import decom.poison.target2.databinding.ActivityMainBinding

private val IS_VIP_TAG = "IS_VIP_TAG"
private val VIP_FILE_NAME = "VIP_FILE_NAME"
class MainActivity : AppCompatActivity() {
    //    私有成员 延迟初始化 变量名按规矩起名binding绑定，变量类型是ActivityMainBinding
//    var：它表示“可变变量”，
//    ActivityMainBinding 是 ViewBinding 根据 activity_main.xml 自动生成的绑定类
    private lateinit var binding: ActivityMainBinding


    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
//        setContentView(R.layout.activity_main)
//        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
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
//        统告诉根布局状态栏占了顶部 X 像素，导航栏占了底部 Y 像素时，根布局就给自己加上相同大小的内边距，让内容避开这些区域。
//        WindowInsets 直译是"窗口嵌入物"，意思是系统占掉的屏幕边缘区域，比如状态栏多高、导航栏多高。
//        setOnApplyWindowInsetsListener：给某个 View 设置一个监听器，系统把"边缘被占了多少"告诉这个 View 时，就执行花括号里的代码。
//        binding.root：布局的根视图，也就是 XML 里 id="@+id/main" 的那个 ConstraintLayout。
//        注释掉的第 24 行用的是 findViewById(R.id.main)，拿到的是同一个 View，这里换成了 ViewBinding 的写法。
        //setOnClickListener定义在祖宗类的View里面

        //setOnClickListener定义在祖宗类的View里面
//        btnBuy定义在ActivityMainBinding里
        binding.btnBuy.setOnClickListener {
            onClickBtnBuy()
        }
        binding.btnPremium.setOnClickListener {
            //        注意当前MainActivity 可以当上下文用，继承祖宗类里面有
//        MainActivity
//        → AppCompatActivity
//        → ... → Activity
//        → ContextThemeWrapper
//        → ContextWrapper
//        → Context

            onClickBtnPremium()
        }
//        binding.btnSetPref.setOnClickListener {
//        }
        var btn1 = findViewById<Button>(R.id.btnSetPref)
//        btn1.text = "123"
        btn1.setOnClickListener {
            onClickSetPref()
        }
        binding.btnSetPref2.setOnClickListener {
            onClickSetPref2()
        }
        binding.btnSetPref3.setOnClickListener {
            onClickSetPref3()
        }
        isVip()
    }

    private fun onClickSetPref() {
        val sharedPreferences = getSharedPreferences(VIP_FILE_NAME, MODE_PRIVATE)
        sharedPreferences.edit {
    //                putString("is_vip", "是1234")
            putBoolean(IS_VIP_TAG, true)
        }
    }
    private fun onClickSetPref2() {
        val sharedPreferences = getSharedPreferences(VIP_FILE_NAME, MODE_PRIVATE)
        sharedPreferences.edit {
            //                putString("is_vip", "是1234")
            putBoolean("临时1", true)
        }
    }
    private fun onClickSetPref3() {
        val sharedPreferences = getSharedPreferences(VIP_FILE_NAME, MODE_MULTI_PROCESS)
        sharedPreferences.edit {
            //                putString("is_vip", "是1234")
            putBoolean("临时2", true)
        }
    }
    //    Kotlin	强	静态	编译时，程序根本编不过，python也是强类型但是要运行到某一处才报错。
//    下面是kotlin函数语法格式,像python，但是python的函数返回类型是给人看的注解，如果运行的时候return的返回类型不是写的类型，不会报错，但是他的判定像swift,swift格式返回值冒号右边->，他的返回类型不是在最左边
//    fun 函数名(参数): 返回类型 {
//        函数体
//    }
    private fun isVip() : Boolean{
//
        val sharedPreferences = getSharedPreferences(VIP_FILE_NAME, MODE_PRIVATE)
        sharedPreferences
        Log.d("sharedPreferences", "$sharedPreferences")
        var result = sharedPreferences.getBoolean(IS_VIP_TAG,false)
        Log.d("result", "$result")
        return result
//        smali
//        "smah-lee"（斯马利），重音在前。
//        （冷知识回顾：它是冰岛语，smali = 汇编器、baksmali = 反汇编器，作者是冰岛人起的名。）
//        没有官方统一读法，念"斯马利"就行。
//        .method private final isVip()Z
//                .locals 1          #要用一个局部寄存器
//        const/4 v0, 0x1    # 把 1（=true）放进 v0，const = "把常量装进寄存器 ，/4 用 4 位（bit） 来存这个常量 → 所以只能装很小数
//        return v0          # 返回 v0 寄存器，里面装的值是1
//        .end method
//        return true
    }

    private fun onClickBtnPremium() {
        var msg = if (isVip()) "是vip" else "不是vip"
        Log.d("TAG", msg)
        Toast.makeText(this, msg, Toast.LENGTH_SHORT).show()
//        var result = isVip()
//        result = true
        if (isVip()){
            //startActivity把要显示的activity给
            //VIP::class.java 对应的是 VIP.kt 文件里定义的那个 class VIP
            startActivity(Intent(this, VIP::class.java))
//            Flutter 跳转：Navigator.push(context, MaterialPageRoute(builder: (_) => VipPage())) —— 你自己 new 一个 widget 实例传进去。
//            安卓跳转：你不 new 页面，只把"VIP 这个类"交给系统（VIP::class.java），系统自己去创建这个 Activity、管它的生命周期。
//Intent 是安卓的老 Java API，它要的是 Java 的 java.lang.Class；而 Kotlin 的 VIP::class 给的是 Kotlin 自己的 KClass，类型对不上，所以用 .java 转一下。
        }
    }

    private fun onClickBtnBuy() {

        Toast.makeText(this, "演示靶子1", Toast.LENGTH_LONG).show()
    }


}
