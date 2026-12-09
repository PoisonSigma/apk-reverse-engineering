package decom.poison.target2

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
//    注意所有sharedPreferences.edit 都会把内存缓存中的值写入到xml中，所以我们要在xml改之前最好先关闭app，防止他的缓存写入到xml文件里
    private fun onClickSetPref2() {
        val sharedPreferences = getSharedPreferences(VIP_FILE_NAME, MODE_PRIVATE)
        sharedPreferences.edit {
            //                putString("is_vip", "是1234")
            putBoolean("临时", true) //注意我在这里点击临时的时候，新加了一个，但是在这之前我用命令sed -i 's/true/false/' VIP_FILE_NAME.xml   ,改过里面的值，但是因为app进程开着，所以这里app再次修改xml，会把内存缓存中，一开始都到的值写入到xml文件中
        }
    }
    private fun onClickSetPref3() {
        val sharedPreferences = getSharedPreferences(VIP_FILE_NAME, MODE_MULTI_PROCESS)
        sharedPreferences.edit {
            //                putString("is_vip", "是1234")
            putBoolean("弃用", true) //注意我在这里点击临时的时候，新加了一个，但是在这之前我用命令sed -i 's/true/false/' VIP_FILE_NAME.xml   ,改过里面的值，但是因为app进程开着，所以这里app再次修改xml，会把内存缓存中，一开始都到的值写入到xml文件中
        }
    }
//    Kotlin	强	静态	编译时，程序根本编不过，python也是强类型但是要运行到某一处才报错。
//    下面是kotlin函数语法格式,像python，但是python的函数返回类型是给人看的注解，如果运行的时候return的返回类型不是写的类型，不会报错，但是他的判定像swift,swift格式返回值冒号右边->，他的返回类型不是在最左边
//    fun 函数名(参数): 返回类型 {
//        函数体
//    }
    private fun isVip() : Boolean{
//        注意getSharedPreferences 读到的永远是内存缓存，直接改物理文件不会直接生效，要先杀进程，如果app在中途修改过xml文件，他里面还是之前的内容，这次改了他修改以后还是保持之前的数值
        val sharedPreferences = getSharedPreferences(VIP_FILE_NAME, MODE_PRIVATE)
        Log.d("sharedPreferences", "$sharedPreferences")
        var result = sharedPreferences.getBoolean(IS_VIP_TAG,false)
        Log.d("result", "$result")
        return result
    }

    private fun onClickBtnPremium() {
//        Toast.makeText(this, "进入vip专区按钮点击", Toast.LENGTH_SHORT).show()
//        val sharedPreferences = getSharedPreferences(VIP_FILE_NAME, MODE_PRIVATE)
//        val result = sharedPreferences.getBoolean(IS_VIP_TAG, false)
//        if (result ){
//            Toast.makeText(this, "是vip", Toast.LENGTH_SHORT).show()
//        }else{
//            Toast.makeText(this, "不是vip", Toast.LENGTH_SHORT).show()
//        }
        if(isVip()){
            Toast.makeText(this, "是vip", Toast.LENGTH_SHORT).show()
        }else{
            Toast.makeText(this, "不是vip", Toast.LENGTH_SHORT).show()
        }
    }

    private fun onClickBtnBuy() {

        Toast.makeText(this, "演示靶子1", Toast.LENGTH_LONG).show()
    }


}
