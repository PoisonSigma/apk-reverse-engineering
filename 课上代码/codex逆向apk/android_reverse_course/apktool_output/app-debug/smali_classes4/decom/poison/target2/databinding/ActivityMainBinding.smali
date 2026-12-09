.class public final Ldecom/poison/target2/databinding/ActivityMainBinding;
.super Ljava/lang/Object;
.source "ActivityMainBinding.java"

# interfaces
.implements Landroidx/viewbinding/ViewBinding;


# instance fields
.field public final btnBuy:Landroid/widget/Button;

.field public final btnPremium:Landroid/widget/Button;

.field public final btnSetPref:Landroid/widget/Button;

.field public final btnSetPref2:Landroid/widget/Button;

.field public final btnSetPref3:Landroid/widget/Button;

.field public final main:Landroidx/constraintlayout/widget/ConstraintLayout;

.field private final rootView:Landroidx/constraintlayout/widget/ConstraintLayout;

.field public final tvVip:Landroid/widget/TextView;


# direct methods
.method private constructor <init>(Landroidx/constraintlayout/widget/ConstraintLayout;Landroid/widget/Button;Landroid/widget/Button;Landroid/widget/Button;Landroid/widget/Button;Landroid/widget/Button;Landroidx/constraintlayout/widget/ConstraintLayout;Landroid/widget/TextView;)V
    .locals 0
    .param p1, "rootView"    # Landroidx/constraintlayout/widget/ConstraintLayout;
    .param p2, "btnBuy"    # Landroid/widget/Button;
    .param p3, "btnPremium"    # Landroid/widget/Button;
    .param p4, "btnSetPref"    # Landroid/widget/Button;
    .param p5, "btnSetPref2"    # Landroid/widget/Button;
    .param p6, "btnSetPref3"    # Landroid/widget/Button;
    .param p7, "main"    # Landroidx/constraintlayout/widget/ConstraintLayout;
    .param p8, "tvVip"    # Landroid/widget/TextView;

    .line 46
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 47
    iput-object p1, p0, Ldecom/poison/target2/databinding/ActivityMainBinding;->rootView:Landroidx/constraintlayout/widget/ConstraintLayout;

    .line 48
    iput-object p2, p0, Ldecom/poison/target2/databinding/ActivityMainBinding;->btnBuy:Landroid/widget/Button;

    .line 49
    iput-object p3, p0, Ldecom/poison/target2/databinding/ActivityMainBinding;->btnPremium:Landroid/widget/Button;

    .line 50
    iput-object p4, p0, Ldecom/poison/target2/databinding/ActivityMainBinding;->btnSetPref:Landroid/widget/Button;

    .line 51
    iput-object p5, p0, Ldecom/poison/target2/databinding/ActivityMainBinding;->btnSetPref2:Landroid/widget/Button;

    .line 52
    iput-object p6, p0, Ldecom/poison/target2/databinding/ActivityMainBinding;->btnSetPref3:Landroid/widget/Button;

    .line 53
    iput-object p7, p0, Ldecom/poison/target2/databinding/ActivityMainBinding;->main:Landroidx/constraintlayout/widget/ConstraintLayout;

    .line 54
    iput-object p8, p0, Ldecom/poison/target2/databinding/ActivityMainBinding;->tvVip:Landroid/widget/TextView;

    .line 55
    return-void
.end method

.method public static bind(Landroid/view/View;)Ldecom/poison/target2/databinding/ActivityMainBinding;
    .locals 11
    .param p0, "rootView"    # Landroid/view/View;

    .line 84
    sget v0, Ldecom/poison/target2/R$id;->btnBuy:I

    .line 85
    .local v0, "id":I
    invoke-static {p0, v0}, Landroidx/viewbinding/ViewBindings;->findChildViewById(Landroid/view/View;I)Landroid/view/View;

    move-result-object v1

    move-object v4, v1

    check-cast v4, Landroid/widget/Button;

    .line 86
    .local v4, "btnBuy":Landroid/widget/Button;
    if-eqz v4, :cond_5

    .line 90
    sget v0, Ldecom/poison/target2/R$id;->btnPremium:I

    .line 91
    invoke-static {p0, v0}, Landroidx/viewbinding/ViewBindings;->findChildViewById(Landroid/view/View;I)Landroid/view/View;

    move-result-object v1

    move-object v5, v1

    check-cast v5, Landroid/widget/Button;

    .line 92
    .local v5, "btnPremium":Landroid/widget/Button;
    if-eqz v5, :cond_4

    .line 96
    sget v0, Ldecom/poison/target2/R$id;->btnSetPref:I

    .line 97
    invoke-static {p0, v0}, Landroidx/viewbinding/ViewBindings;->findChildViewById(Landroid/view/View;I)Landroid/view/View;

    move-result-object v1

    move-object v6, v1

    check-cast v6, Landroid/widget/Button;

    .line 98
    .local v6, "btnSetPref":Landroid/widget/Button;
    if-eqz v6, :cond_3

    .line 102
    sget v0, Ldecom/poison/target2/R$id;->btnSetPref2:I

    .line 103
    invoke-static {p0, v0}, Landroidx/viewbinding/ViewBindings;->findChildViewById(Landroid/view/View;I)Landroid/view/View;

    move-result-object v1

    move-object v7, v1

    check-cast v7, Landroid/widget/Button;

    .line 104
    .local v7, "btnSetPref2":Landroid/widget/Button;
    if-eqz v7, :cond_2

    .line 108
    sget v0, Ldecom/poison/target2/R$id;->btnSetPref3:I

    .line 109
    invoke-static {p0, v0}, Landroidx/viewbinding/ViewBindings;->findChildViewById(Landroid/view/View;I)Landroid/view/View;

    move-result-object v1

    move-object v8, v1

    check-cast v8, Landroid/widget/Button;

    .line 110
    .local v8, "btnSetPref3":Landroid/widget/Button;
    if-eqz v8, :cond_1

    .line 114
    move-object v9, p0

    check-cast v9, Landroidx/constraintlayout/widget/ConstraintLayout;

    .line 116
    .local v9, "main":Landroidx/constraintlayout/widget/ConstraintLayout;
    sget v0, Ldecom/poison/target2/R$id;->tvVip:I

    .line 117
    invoke-static {p0, v0}, Landroidx/viewbinding/ViewBindings;->findChildViewById(Landroid/view/View;I)Landroid/view/View;

    move-result-object v1

    move-object v10, v1

    check-cast v10, Landroid/widget/TextView;

    .line 118
    .local v10, "tvVip":Landroid/widget/TextView;
    if-eqz v10, :cond_0

    .line 122
    new-instance v2, Ldecom/poison/target2/databinding/ActivityMainBinding;

    move-object v3, p0

    check-cast v3, Landroidx/constraintlayout/widget/ConstraintLayout;

    invoke-direct/range {v2 .. v10}, Ldecom/poison/target2/databinding/ActivityMainBinding;-><init>(Landroidx/constraintlayout/widget/ConstraintLayout;Landroid/widget/Button;Landroid/widget/Button;Landroid/widget/Button;Landroid/widget/Button;Landroid/widget/Button;Landroidx/constraintlayout/widget/ConstraintLayout;Landroid/widget/TextView;)V

    return-object v2

    .line 119
    :cond_0
    goto :goto_0

    .line 111
    .end local v9    # "main":Landroidx/constraintlayout/widget/ConstraintLayout;
    .end local v10    # "tvVip":Landroid/widget/TextView;
    :cond_1
    goto :goto_0

    .line 105
    .end local v8    # "btnSetPref3":Landroid/widget/Button;
    :cond_2
    goto :goto_0

    .line 99
    .end local v7    # "btnSetPref2":Landroid/widget/Button;
    :cond_3
    goto :goto_0

    .line 93
    .end local v6    # "btnSetPref":Landroid/widget/Button;
    :cond_4
    goto :goto_0

    .line 87
    .end local v5    # "btnPremium":Landroid/widget/Button;
    :cond_5
    nop

    .line 125
    .end local v4    # "btnBuy":Landroid/widget/Button;
    :goto_0
    invoke-virtual {p0}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    move-result-object v1

    invoke-virtual {v1, v0}, Landroid/content/res/Resources;->getResourceName(I)Ljava/lang/String;

    move-result-object v1

    .line 126
    .local v1, "missingId":Ljava/lang/String;
    new-instance v2, Ljava/lang/NullPointerException;

    const-string v3, "Missing required view with ID: "

    invoke-virtual {v3, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    invoke-direct {v2, v3}, Ljava/lang/NullPointerException;-><init>(Ljava/lang/String;)V

    throw v2
.end method

.method public static inflate(Landroid/view/LayoutInflater;)Ldecom/poison/target2/databinding/ActivityMainBinding;
    .locals 2
    .param p0, "inflater"    # Landroid/view/LayoutInflater;

    .line 65
    const/4 v0, 0x0

    const/4 v1, 0x0

    invoke-static {p0, v0, v1}, Ldecom/poison/target2/databinding/ActivityMainBinding;->inflate(Landroid/view/LayoutInflater;Landroid/view/ViewGroup;Z)Ldecom/poison/target2/databinding/ActivityMainBinding;

    move-result-object v0

    return-object v0
.end method

.method public static inflate(Landroid/view/LayoutInflater;Landroid/view/ViewGroup;Z)Ldecom/poison/target2/databinding/ActivityMainBinding;
    .locals 2
    .param p0, "inflater"    # Landroid/view/LayoutInflater;
    .param p1, "parent"    # Landroid/view/ViewGroup;
    .param p2, "attachToParent"    # Z

    .line 71
    sget v0, Ldecom/poison/target2/R$layout;->activity_main:I

    const/4 v1, 0x0

    invoke-virtual {p0, v0, p1, v1}, Landroid/view/LayoutInflater;->inflate(ILandroid/view/ViewGroup;Z)Landroid/view/View;

    move-result-object v0

    .line 72
    .local v0, "root":Landroid/view/View;
    if-eqz p2, :cond_0

    .line 73
    invoke-virtual {p1, v0}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 75
    :cond_0
    invoke-static {v0}, Ldecom/poison/target2/databinding/ActivityMainBinding;->bind(Landroid/view/View;)Ldecom/poison/target2/databinding/ActivityMainBinding;

    move-result-object v1

    return-object v1
.end method


# virtual methods
.method public bridge synthetic getRoot()Landroid/view/View;
    .locals 1

    .line 19
    invoke-virtual {p0}, Ldecom/poison/target2/databinding/ActivityMainBinding;->getRoot()Landroidx/constraintlayout/widget/ConstraintLayout;

    move-result-object v0

    return-object v0
.end method

.method public getRoot()Landroidx/constraintlayout/widget/ConstraintLayout;
    .locals 1

    .line 60
    iget-object v0, p0, Ldecom/poison/target2/databinding/ActivityMainBinding;->rootView:Landroidx/constraintlayout/widget/ConstraintLayout;

    return-object v0
.end method
