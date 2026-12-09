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
public final class ActivityTest2Binding implements ViewBinding {
    public final ConstraintLayout main;
    private final ConstraintLayout rootView;
    public final TextView textView;

    private ActivityTest2Binding(ConstraintLayout rootView, ConstraintLayout main, TextView textView) {
        this.rootView = rootView;
        this.main = main;
        this.textView = textView;
    }

    @Override // androidx.viewbinding.ViewBinding
    public ConstraintLayout getRoot() {
        return this.rootView;
    }

    public static ActivityTest2Binding inflate(LayoutInflater inflater) {
        return inflate(inflater, null, false);
    }

    public static ActivityTest2Binding inflate(LayoutInflater inflater, ViewGroup parent, boolean attachToParent) {
        View root = inflater.inflate(R.layout.activity_test2, parent, false);
        if (attachToParent) {
            parent.addView(root);
        }
        return bind(root);
    }

    public static ActivityTest2Binding bind(View rootView) {
        ConstraintLayout main = (ConstraintLayout) rootView;
        int id = R.id.textView;
        TextView textView = (TextView) ViewBindings.findChildViewById(rootView, id);
        if (textView != null) {
            return new ActivityTest2Binding((ConstraintLayout) rootView, main, textView);
        }
        String missingId = rootView.getResources().getResourceName(id);
        throw new NullPointerException("Missing required view with ID: ".concat(missingId));
    }
}
