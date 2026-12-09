package decom.poison.target2.databinding;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;
import androidx.constraintlayout.widget.ConstraintLayout;
import androidx.viewbinding.ViewBinding;
import androidx.viewbinding.ViewBindings;
import decom.poison.target2.R;

/* JADX INFO: loaded from: classes4.dex */
public final class ActivityVipBinding implements ViewBinding {
    public final ConstraintLayout main;
    private final ConstraintLayout rootView;
    public final TextView textView3;

    private ActivityVipBinding(ConstraintLayout rootView, ConstraintLayout main, TextView textView3) {
        this.rootView = rootView;
        this.main = main;
        this.textView3 = textView3;
    }

    @Override // androidx.viewbinding.ViewBinding
    public ConstraintLayout getRoot() {
        return this.rootView;
    }

    public static ActivityVipBinding inflate(LayoutInflater inflater) {
        return inflate(inflater, null, false);
    }

    public static ActivityVipBinding inflate(LayoutInflater inflater, ViewGroup parent, boolean attachToParent) {
        View root = inflater.inflate(R.layout.activity_vip, parent, false);
        if (attachToParent) {
            parent.addView(root);
        }
        return bind(root);
    }

    public static ActivityVipBinding bind(View rootView) {
        ConstraintLayout main = (ConstraintLayout) rootView;
        int id = R.id.textView3;
        TextView textView3 = (TextView) ViewBindings.findChildViewById(rootView, id);
        if (textView3 != null) {
            return new ActivityVipBinding((ConstraintLayout) rootView, main, textView3);
        }
        String missingId = rootView.getResources().getResourceName(id);
        throw new NullPointerException("Missing required view with ID: ".concat(missingId));
    }
}
