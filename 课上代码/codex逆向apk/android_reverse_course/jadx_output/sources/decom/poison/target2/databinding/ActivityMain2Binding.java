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
public final class ActivityMain2Binding implements ViewBinding {
    public final ConstraintLayout main;
    private final ConstraintLayout rootView;
    public final TextView textView2;

    private ActivityMain2Binding(ConstraintLayout rootView, ConstraintLayout main, TextView textView2) {
        this.rootView = rootView;
        this.main = main;
        this.textView2 = textView2;
    }

    @Override // androidx.viewbinding.ViewBinding
    public ConstraintLayout getRoot() {
        return this.rootView;
    }

    public static ActivityMain2Binding inflate(LayoutInflater inflater) {
        return inflate(inflater, null, false);
    }

    public static ActivityMain2Binding inflate(LayoutInflater inflater, ViewGroup parent, boolean attachToParent) {
        View root = inflater.inflate(R.layout.activity_main2, parent, false);
        if (attachToParent) {
            parent.addView(root);
        }
        return bind(root);
    }

    public static ActivityMain2Binding bind(View rootView) {
        ConstraintLayout main = (ConstraintLayout) rootView;
        int id = R.id.textView2;
        TextView textView2 = (TextView) ViewBindings.findChildViewById(rootView, id);
        if (textView2 != null) {
            return new ActivityMain2Binding((ConstraintLayout) rootView, main, textView2);
        }
        String missingId = rootView.getResources().getResourceName(id);
        throw new NullPointerException("Missing required view with ID: ".concat(missingId));
    }
}
