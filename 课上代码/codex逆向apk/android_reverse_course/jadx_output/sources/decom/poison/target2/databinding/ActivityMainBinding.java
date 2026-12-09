package decom.poison.target2.databinding;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.TextView;
import androidx.constraintlayout.widget.ConstraintLayout;
import androidx.viewbinding.ViewBinding;
import androidx.viewbinding.ViewBindings;
import decom.poison.target2.R;

/* JADX INFO: loaded from: classes4.dex */
public final class ActivityMainBinding implements ViewBinding {
    public final Button btnBuy;
    public final Button btnPremium;
    public final Button btnSetPref;
    public final Button btnSetPref2;
    public final Button btnSetPref3;
    public final ConstraintLayout main;
    private final ConstraintLayout rootView;
    public final TextView tvVip;

    private ActivityMainBinding(ConstraintLayout rootView, Button btnBuy, Button btnPremium, Button btnSetPref, Button btnSetPref2, Button btnSetPref3, ConstraintLayout main, TextView tvVip) {
        this.rootView = rootView;
        this.btnBuy = btnBuy;
        this.btnPremium = btnPremium;
        this.btnSetPref = btnSetPref;
        this.btnSetPref2 = btnSetPref2;
        this.btnSetPref3 = btnSetPref3;
        this.main = main;
        this.tvVip = tvVip;
    }

    @Override // androidx.viewbinding.ViewBinding
    public ConstraintLayout getRoot() {
        return this.rootView;
    }

    public static ActivityMainBinding inflate(LayoutInflater inflater) {
        return inflate(inflater, null, false);
    }

    public static ActivityMainBinding inflate(LayoutInflater inflater, ViewGroup parent, boolean attachToParent) {
        View root = inflater.inflate(R.layout.activity_main, parent, false);
        if (attachToParent) {
            parent.addView(root);
        }
        return bind(root);
    }

    public static ActivityMainBinding bind(View rootView) {
        int id = R.id.btnBuy;
        Button btnBuy = (Button) ViewBindings.findChildViewById(rootView, id);
        if (btnBuy != null) {
            id = R.id.btnPremium;
            Button btnPremium = (Button) ViewBindings.findChildViewById(rootView, id);
            if (btnPremium != null) {
                id = R.id.btnSetPref;
                Button btnSetPref = (Button) ViewBindings.findChildViewById(rootView, id);
                if (btnSetPref != null) {
                    id = R.id.btnSetPref2;
                    Button btnSetPref2 = (Button) ViewBindings.findChildViewById(rootView, id);
                    if (btnSetPref2 != null) {
                        id = R.id.btnSetPref3;
                        Button btnSetPref3 = (Button) ViewBindings.findChildViewById(rootView, id);
                        if (btnSetPref3 != null) {
                            ConstraintLayout main = (ConstraintLayout) rootView;
                            id = R.id.tvVip;
                            TextView tvVip = (TextView) ViewBindings.findChildViewById(rootView, id);
                            if (tvVip != null) {
                                return new ActivityMainBinding((ConstraintLayout) rootView, btnBuy, btnPremium, btnSetPref, btnSetPref2, btnSetPref3, main, tvVip);
                            }
                        }
                    }
                }
            }
        }
        String missingId = rootView.getResources().getResourceName(id);
        throw new NullPointerException("Missing required view with ID: ".concat(missingId));
    }
}
