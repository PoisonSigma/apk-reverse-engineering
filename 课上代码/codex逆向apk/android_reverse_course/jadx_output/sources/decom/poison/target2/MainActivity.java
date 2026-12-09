package decom.poison.target2;

import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.widget.Button;
import android.widget.Toast;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.constraintlayout.widget.ConstraintLayout;
import androidx.core.graphics.Insets;
import androidx.core.view.OnApplyWindowInsetsListener;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import decom.poison.target2.databinding.ActivityMainBinding;
import kotlin.Metadata;
import kotlin.jvm.internal.Intrinsics;

/* JADX INFO: compiled from: MainActivity.kt */
/* JADX INFO: loaded from: classes3.dex */
@Metadata(d1 = {"\u0000(\n\u0002\u0018\u0002\n\u0002\u0018\u0002\n\u0002\b\u0003\n\u0002\u0018\u0002\n\u0000\n\u0002\u0010\u0002\n\u0000\n\u0002\u0018\u0002\n\u0002\b\u0004\n\u0002\u0010\u000b\n\u0002\b\u0003\u0018\u00002\u00020\u0001B\u0007¢\u0006\u0004\b\u0002\u0010\u0003J\u0012\u0010\u0006\u001a\u00020\u00072\b\u0010\b\u001a\u0004\u0018\u00010\tH\u0014J\b\u0010\n\u001a\u00020\u0007H\u0002J\b\u0010\u000b\u001a\u00020\u0007H\u0002J\b\u0010\f\u001a\u00020\u0007H\u0002J\b\u0010\r\u001a\u00020\u000eH\u0002J\b\u0010\u000f\u001a\u00020\u0007H\u0002J\b\u0010\u0010\u001a\u00020\u0007H\u0002R\u000e\u0010\u0004\u001a\u00020\u0005X\u0082.¢\u0006\u0002\n\u0000¨\u0006\u0011"}, d2 = {"Ldecom/poison/target2/MainActivity;", "Landroidx/appcompat/app/AppCompatActivity;", "<init>", "()V", "binding", "Ldecom/poison/target2/databinding/ActivityMainBinding;", "onCreate", "", "savedInstanceState", "Landroid/os/Bundle;", "onClickSetPref", "onClickSetPref2", "onClickSetPref3", "isVip", "", "onClickBtnPremium", "onClickBtnBuy", "app"}, k = 1, mv = {2, 2, 0}, xi = ConstraintLayout.LayoutParams.Table.LAYOUT_CONSTRAINT_VERTICAL_CHAINSTYLE)
public final class MainActivity extends AppCompatActivity {
    private ActivityMainBinding binding;

    @Override // androidx.fragment.app.FragmentActivity, androidx.activity.ComponentActivity, androidx.core.app.ComponentActivity, android.app.Activity
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        ActivityMainBinding activityMainBinding = null;
        EdgeToEdge.enable$default(this, null, null, 3, null);
        ActivityMainBinding activityMainBindingInflate = ActivityMainBinding.inflate(getLayoutInflater());
        Intrinsics.checkNotNullExpressionValue(activityMainBindingInflate, "inflate(...)");
        this.binding = activityMainBindingInflate;
        ActivityMainBinding activityMainBinding2 = this.binding;
        if (activityMainBinding2 == null) {
            Intrinsics.throwUninitializedPropertyAccessException("binding");
            activityMainBinding2 = null;
        }
        setContentView(activityMainBinding2.getRoot());
        ActivityMainBinding activityMainBinding3 = this.binding;
        if (activityMainBinding3 == null) {
            Intrinsics.throwUninitializedPropertyAccessException("binding");
            activityMainBinding3 = null;
        }
        ViewCompat.setOnApplyWindowInsetsListener(activityMainBinding3.getRoot(), new OnApplyWindowInsetsListener() { // from class: decom.poison.target2.MainActivity$$ExternalSyntheticLambda0
            @Override // androidx.core.view.OnApplyWindowInsetsListener
            public final WindowInsetsCompat onApplyWindowInsets(View view, WindowInsetsCompat windowInsetsCompat) {
                return MainActivity.onCreate$lambda$0(view, windowInsetsCompat);
            }
        });
        ActivityMainBinding activityMainBinding4 = this.binding;
        if (activityMainBinding4 == null) {
            Intrinsics.throwUninitializedPropertyAccessException("binding");
            activityMainBinding4 = null;
        }
        activityMainBinding4.btnBuy.setOnClickListener(new View.OnClickListener() { // from class: decom.poison.target2.MainActivity$$ExternalSyntheticLambda1
            @Override // android.view.View.OnClickListener
            public final void onClick(View view) {
                this.f$0.onClickBtnBuy();
            }
        });
        ActivityMainBinding activityMainBinding5 = this.binding;
        if (activityMainBinding5 == null) {
            Intrinsics.throwUninitializedPropertyAccessException("binding");
            activityMainBinding5 = null;
        }
        activityMainBinding5.btnPremium.setOnClickListener(new View.OnClickListener() { // from class: decom.poison.target2.MainActivity$$ExternalSyntheticLambda2
            @Override // android.view.View.OnClickListener
            public final void onClick(View view) {
                this.f$0.onClickBtnPremium();
            }
        });
        Button btn1 = (Button) findViewById(R.id.btnSetPref);
        btn1.setOnClickListener(new View.OnClickListener() { // from class: decom.poison.target2.MainActivity$$ExternalSyntheticLambda3
            @Override // android.view.View.OnClickListener
            public final void onClick(View view) {
                this.f$0.onClickSetPref();
            }
        });
        ActivityMainBinding activityMainBinding6 = this.binding;
        if (activityMainBinding6 == null) {
            Intrinsics.throwUninitializedPropertyAccessException("binding");
            activityMainBinding6 = null;
        }
        activityMainBinding6.btnSetPref2.setOnClickListener(new View.OnClickListener() { // from class: decom.poison.target2.MainActivity$$ExternalSyntheticLambda4
            @Override // android.view.View.OnClickListener
            public final void onClick(View view) {
                this.f$0.onClickSetPref2();
            }
        });
        ActivityMainBinding activityMainBinding7 = this.binding;
        if (activityMainBinding7 == null) {
            Intrinsics.throwUninitializedPropertyAccessException("binding");
        } else {
            activityMainBinding = activityMainBinding7;
        }
        activityMainBinding.btnSetPref3.setOnClickListener(new View.OnClickListener() { // from class: decom.poison.target2.MainActivity$$ExternalSyntheticLambda5
            @Override // android.view.View.OnClickListener
            public final void onClick(View view) {
                this.f$0.onClickSetPref3();
            }
        });
        isVip();
    }

    static final WindowInsetsCompat onCreate$lambda$0(View v, WindowInsetsCompat insets) {
        Intrinsics.checkNotNullParameter(v, "v");
        Intrinsics.checkNotNullParameter(insets, "insets");
        Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
        Intrinsics.checkNotNullExpressionValue(systemBars, "getInsets(...)");
        v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom);
        return insets;
    }

    /* JADX INFO: Access modifiers changed from: private */
    public final void onClickSetPref() {
        SharedPreferences sharedPreferences = getSharedPreferences(MainActivityKt.VIP_FILE_NAME, 0);
        Intrinsics.checkNotNull(sharedPreferences);
        SharedPreferences.Editor editorEdit = sharedPreferences.edit();
        Intrinsics.checkNotNull(editorEdit);
        editorEdit.putBoolean(MainActivityKt.IS_VIP_TAG, true);
        editorEdit.apply();
    }

    /* JADX INFO: Access modifiers changed from: private */
    public final void onClickSetPref2() {
        SharedPreferences sharedPreferences = getSharedPreferences(MainActivityKt.VIP_FILE_NAME, 0);
        Intrinsics.checkNotNull(sharedPreferences);
        SharedPreferences.Editor editorEdit = sharedPreferences.edit();
        Intrinsics.checkNotNull(editorEdit);
        editorEdit.putBoolean("临时1", true);
        editorEdit.apply();
    }

    /* JADX INFO: Access modifiers changed from: private */
    public final void onClickSetPref3() {
        SharedPreferences sharedPreferences = getSharedPreferences(MainActivityKt.VIP_FILE_NAME, 4);
        Intrinsics.checkNotNull(sharedPreferences);
        SharedPreferences.Editor editorEdit = sharedPreferences.edit();
        Intrinsics.checkNotNull(editorEdit);
        editorEdit.putBoolean("临时2", true);
        editorEdit.apply();
    }

    private final boolean isVip() {
        SharedPreferences sharedPreferences = getSharedPreferences(MainActivityKt.VIP_FILE_NAME, 0);
        Log.d("sharedPreferences", String.valueOf(sharedPreferences));
        boolean result = sharedPreferences.getBoolean(MainActivityKt.IS_VIP_TAG, false);
        Log.d("result", String.valueOf(result));
        return result;
    }

    /* JADX INFO: Access modifiers changed from: private */
    public final void onClickBtnPremium() {
        String msg = isVip() ? "是vip" : "不是vip";
        Log.d("TAG", msg);
        Toast.makeText(this, msg, 0).show();
        if (isVip()) {
            startActivity(new Intent(this, (Class<?>) VIP.class));
        }
    }

    /* JADX INFO: Access modifiers changed from: private */
    public final void onClickBtnBuy() {
        Toast.makeText(this, "演示靶子1", 1).show();
    }
}
