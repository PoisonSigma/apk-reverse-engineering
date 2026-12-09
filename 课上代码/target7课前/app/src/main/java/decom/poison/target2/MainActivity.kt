package decom.poison.target2

import android.os.Bundle
import android.util.Log
import android.widget.Button
import android.widget.TextView
import android.widget.Toast
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import decom.poison.target2.databinding.ActivityMainBinding
import androidx.core.content.edit

private val VIP_FILE = "VIP_FILE"
private val IS_VIP_TAG = "IS_VIP_TAG"
class MainActivity : AppCompatActivity() {
    //    私有成员 延迟初始化 变量名按规矩起名binding绑定，变量类型是ActivityMainBinding
//    var：它表示“可变变量”，
//    ActivityMainBinding 是 ViewBinding 根据 activity_main.xml 自动生成的绑定类
    private lateinit var binding:ActivityMainBinding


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
        binding.btnRunFindViewById.setOnClickListener {
            onClickFindViewById()
        }
        binding.btnSetPref.setOnClickListener {
            onClickBtnSetPref()
        }
        isVip()//判断是否是vip
    }

    private fun onClickFindViewById() {
        findViewById<TextView>(R.id.tvVip).text = "手动改一下textView"
        var btn1 = findViewById<Button>(R.id.btnPremium)
        btn1.text = "改了一下按钮标题1"
        findViewById<Button>(R.id.btnRunFindViewById).text = "改了一下按钮标题2"
        findViewById<Button>(R.id.btnRunFindViewById).text = "123"
    }

    private fun onClickBtnPremium() {
        Toast.makeText(this, "进入vip专区按钮点击", Toast.LENGTH_SHORT).show()
    }

    private fun onClickBtnBuy() {
        
        Toast.makeText(this, "演示靶子1", Toast.LENGTH_LONG).show()
    }
    private fun onClickBtnSetPref(){
        val prefs = getSharedPreferences(VIP_FILE,MODE_PRIVATE)

        prefs.edit {                      // 1. 打开编辑器
//            putBoolean(IS_VIP_TAG, true)    // 2. 放入数据：key = is_vip，value = 传进来的 true/false
            putString(IS_VIP_TAG,"是vip会员")
        }                      // 3. 保存
        isVip()
    }


//    如果private在类外面，那就是当前文件能用，别的文件不能用
//    类里面的private私有的，只在本来能使用，之类继承当前类也不能用
    private fun isVip(): Boolean{
    val prefs = getSharedPreferences(VIP_FILE,MODE_PRIVATE)//参数一，读取哪个文件名，vip.xml文件，自动加上.xml文件，
    // 具体位置：/data/data/包名/shared_prefs/文件名.xml
    // /data/data/decom.poison.target2/shared_prefs/vip_prefs.xml
    Log.d("prefs=",  "$prefs")
//        Kotlin 的字符串模板。在双引号里，$ 后面的名字会被当作变量，替换成它的值。

//    var result =  prefs.getBoolean(VIP_FILE, true)
//    var result =  prefs.getString(IS_VIP_TAG,"没找到")
    var result =  prefs.getString("abc","没找到")
    Log.d("result", "$result")
//        从prefs 里，读取名字叫 is_vip 的布尔值，存到变量 result 里；如果读不到，就用 false。
    Log.d("result=", "$result")
    binding.tvVip.text =result
//    if (result == true){
//        binding.tvVip.text = "是vip"
//    }
//    else{
//        binding.tvVip.text = "普通用户"
//    }
//    return result
    return  true
    }
}
