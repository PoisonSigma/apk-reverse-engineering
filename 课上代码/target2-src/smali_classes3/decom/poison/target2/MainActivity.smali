.class public final Ldecom/poison/target2/MainActivity;
.super Landroidx/appcompat/app/AppCompatActivity;
.source "MainActivity.kt"


# annotations
.annotation system Ldalvik/annotation/SourceDebugExtension;
    value = "SMAP\nMainActivity.kt\nKotlin\n*S Kotlin\n*F\n+ 1 MainActivity.kt\ndecom/poison/target2/MainActivity\n+ 2 SharedPreferences.kt\nandroidx/core/content/SharedPreferencesKt\n*L\n1#1,138:1\n44#2,12:139\n44#2,12:151\n44#2,12:163\n*S KotlinDebug\n*F\n+ 1 MainActivity.kt\ndecom/poison/target2/MainActivity\n*L\n81#1:139,12\n88#1:151,12\n95#1:163,12\n*E\n"
.end annotation

.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u0000(\n\u0002\u0018\u0002\n\u0002\u0018\u0002\n\u0002\u0008\u0003\n\u0002\u0018\u0002\n\u0000\n\u0002\u0010\u0002\n\u0000\n\u0002\u0018\u0002\n\u0002\u0008\u0004\n\u0002\u0010\u000b\n\u0002\u0008\u0003\u0018\u00002\u00020\u0001B\u0007\u00a2\u0006\u0004\u0008\u0002\u0010\u0003J\u0012\u0010\u0006\u001a\u00020\u00072\u0008\u0010\u0008\u001a\u0004\u0018\u00010\tH\u0014J\u0008\u0010\n\u001a\u00020\u0007H\u0002J\u0008\u0010\u000b\u001a\u00020\u0007H\u0002J\u0008\u0010\u000c\u001a\u00020\u0007H\u0002J\u0008\u0010\r\u001a\u00020\u000eH\u0002J\u0008\u0010\u000f\u001a\u00020\u0007H\u0002J\u0008\u0010\u0010\u001a\u00020\u0007H\u0002R\u000e\u0010\u0004\u001a\u00020\u0005X\u0082.\u00a2\u0006\u0002\n\u0000\u00a8\u0006\u0011"
    }
    d2 = {
        "Ldecom/poison/target2/MainActivity;",
        "Landroidx/appcompat/app/AppCompatActivity;",
        "<init>",
        "()V",
        "binding",
        "Ldecom/poison/target2/databinding/ActivityMainBinding;",
        "onCreate",
        "",
        "savedInstanceState",
        "Landroid/os/Bundle;",
        "onClickSetPref",
        "onClickSetPref2",
        "onClickSetPref3",
        "isVip",
        "",
        "onClickBtnPremium",
        "onClickBtnBuy",
        "app"
    }
    k = 0x1
    mv = {
        0x2,
        0x2,
        0x0
    }
    xi = 0x30
.end annotation


# instance fields
.field private binding:Ldecom/poison/target2/databinding/ActivityMainBinding;


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 17
    invoke-direct {p0}, Landroidx/appcompat/app/AppCompatActivity;-><init>()V

    return-void
.end method

.method private final isVip()Z
.locals 1          #要用一个局部寄存器
    const/4 v0, 0x1    # 把 1（=true）放进 v0，const = "把常量装进寄存器 ，/4 用 4 位（bit） 来存这个常量 → 所以只能装很小数
    return v0          # 返回 v0 寄存器，里面装的值是1
.end method

.method private final onClickBtnBuy()V
    .locals 3

    .line 133
    move-object v0, p0

    check-cast v0, Landroid/content/Context;

    const-string v1, "\u6f14\u793a\u9776\u5b501"

    check-cast v1, Ljava/lang/CharSequence;

    const/4 v2, 0x1

    invoke-static {v0, v1, v2}, Landroid/widget/Toast;->makeText(Landroid/content/Context;Ljava/lang/CharSequence;I)Landroid/widget/Toast;

    move-result-object v0

    invoke-virtual {v0}, Landroid/widget/Toast;->show()V

    .line 134
    return-void
.end method

.method private final onClickBtnPremium()V
    .locals 4

    .line 115
    invoke-direct {p0}, Ldecom/poison/target2/MainActivity;->isVip()Z

    move-result v0

    if-eqz v0, :cond_0

    const-string v0, "\u662fvip"

    goto :goto_0

    :cond_0
    const-string v0, "\u4e0d\u662fvip"

    .line 116
    .local v0, "msg":Ljava/lang/String;
    :goto_0
    const-string v1, "TAG"

    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 118
    move-object v1, p0

    check-cast v1, Landroid/content/Context;

    move-object v2, v0

    check-cast v2, Ljava/lang/CharSequence;

    const/4 v3, 0x0

    invoke-static {v1, v2, v3}, Landroid/widget/Toast;->makeText(Landroid/content/Context;Ljava/lang/CharSequence;I)Landroid/widget/Toast;

    move-result-object v1

    invoke-virtual {v1}, Landroid/widget/Toast;->show()V

    .line 121
    invoke-direct {p0}, Ldecom/poison/target2/MainActivity;->isVip()Z

    move-result v1

    if-eqz v1, :cond_1

    .line 124
    new-instance v1, Landroid/content/Intent;

    move-object v2, p0

    check-cast v2, Landroid/content/Context;

    const-class v3, Ldecom/poison/target2/VIP;

    invoke-direct {v1, v2, v3}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    invoke-virtual {p0, v1}, Ldecom/poison/target2/MainActivity;->startActivity(Landroid/content/Intent;)V

    .line 129
    :cond_1
    return-void
.end method

.method private final onClickSetPref()V
    .locals 9

    .line 80
    invoke-static {}, Ldecom/poison/target2/MainActivityKt;->access$getVIP_FILE_NAME$p()Ljava/lang/String;

    move-result-object v0

    const/4 v1, 0x0

    invoke-virtual {p0, v0, v1}, Ldecom/poison/target2/MainActivity;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v0

    .line 81
    .local v0, "sharedPreferences":Landroid/content/SharedPreferences;
    invoke-static {v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNull(Ljava/lang/Object;)V

    move-object v1, v0

    .line 139
    .local v1, "$this$edit_u24default\\1":Landroid/content/SharedPreferences;
    nop

    .line 140
    const/4 v2, 0x0

    .line 139
    .local v2, "commit\\1":Z
    const/4 v3, 0x0

    .line 143
    .local v3, "$i$f$edit\\1\\81":I
    invoke-interface {v1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v4

    .line 144
    .local v4, "editor\\1":Landroid/content/SharedPreferences$Editor;
    invoke-static {v4}, Lkotlin/jvm/internal/Intrinsics;->checkNotNull(Ljava/lang/Object;)V

    move-object v5, v4

    .local v5, "$this$onClickSetPref_u24lambda_u246\\2":Landroid/content/SharedPreferences$Editor;
    const/4 v6, 0x0

    .line 83
    .local v6, "$i$a$-edit$default-MainActivity$onClickSetPref$1\\2\\144\\0":I
    invoke-static {}, Ldecom/poison/target2/MainActivityKt;->access$getIS_VIP_TAG$p()Ljava/lang/String;

    move-result-object v7

    const/4 v8, 0x1

    invoke-interface {v5, v7, v8}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    .line 84
    nop

    .line 144
    .end local v5    # "$this$onClickSetPref_u24lambda_u246\\2":Landroid/content/SharedPreferences$Editor;
    .end local v6    # "$i$a$-edit$default-MainActivity$onClickSetPref$1\\2\\144\\0":I
    nop

    .line 145
    nop

    .line 148
    invoke-interface {v4}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 150
    nop

    .line 85
    .end local v1    # "$this$edit_u24default\\1":Landroid/content/SharedPreferences;
    .end local v2    # "commit\\1":Z
    .end local v3    # "$i$f$edit\\1\\81":I
    .end local v4    # "editor\\1":Landroid/content/SharedPreferences$Editor;
    return-void
.end method

.method private final onClickSetPref2()V
    .locals 9

    .line 87
    invoke-static {}, Ldecom/poison/target2/MainActivityKt;->access$getVIP_FILE_NAME$p()Ljava/lang/String;

    move-result-object v0

    const/4 v1, 0x0

    invoke-virtual {p0, v0, v1}, Ldecom/poison/target2/MainActivity;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v0

    .line 88
    .local v0, "sharedPreferences":Landroid/content/SharedPreferences;
    invoke-static {v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNull(Ljava/lang/Object;)V

    move-object v1, v0

    .line 151
    .local v1, "$this$edit_u24default\\1":Landroid/content/SharedPreferences;
    nop

    .line 152
    const/4 v2, 0x0

    .line 151
    .local v2, "commit\\1":Z
    const/4 v3, 0x0

    .line 155
    .local v3, "$i$f$edit\\1\\88":I
    invoke-interface {v1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v4

    .line 156
    .local v4, "editor\\1":Landroid/content/SharedPreferences$Editor;
    invoke-static {v4}, Lkotlin/jvm/internal/Intrinsics;->checkNotNull(Ljava/lang/Object;)V

    move-object v5, v4

    .local v5, "$this$onClickSetPref2_u24lambda_u247\\2":Landroid/content/SharedPreferences$Editor;
    const/4 v6, 0x0

    .line 90
    .local v6, "$i$a$-edit$default-MainActivity$onClickSetPref2$1\\2\\156\\0":I
    const-string v7, "\u4e34\u65f61"

    const/4 v8, 0x1

    invoke-interface {v5, v7, v8}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    .line 91
    nop

    .line 156
    .end local v5    # "$this$onClickSetPref2_u24lambda_u247\\2":Landroid/content/SharedPreferences$Editor;
    .end local v6    # "$i$a$-edit$default-MainActivity$onClickSetPref2$1\\2\\156\\0":I
    nop

    .line 157
    nop

    .line 160
    invoke-interface {v4}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 162
    nop

    .line 92
    .end local v1    # "$this$edit_u24default\\1":Landroid/content/SharedPreferences;
    .end local v2    # "commit\\1":Z
    .end local v3    # "$i$f$edit\\1\\88":I
    .end local v4    # "editor\\1":Landroid/content/SharedPreferences$Editor;
    return-void
.end method

.method private final onClickSetPref3()V
    .locals 9

    .line 94
    invoke-static {}, Ldecom/poison/target2/MainActivityKt;->access$getVIP_FILE_NAME$p()Ljava/lang/String;

    move-result-object v0

    const/4 v1, 0x4

    invoke-virtual {p0, v0, v1}, Ldecom/poison/target2/MainActivity;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v0

    .line 95
    .local v0, "sharedPreferences":Landroid/content/SharedPreferences;
    invoke-static {v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNull(Ljava/lang/Object;)V

    move-object v1, v0

    .line 163
    .local v1, "$this$edit_u24default\\1":Landroid/content/SharedPreferences;
    nop

    .line 164
    const/4 v2, 0x0

    .line 163
    .local v2, "commit\\1":Z
    const/4 v3, 0x0

    .line 167
    .local v3, "$i$f$edit\\1\\95":I
    invoke-interface {v1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v4

    .line 168
    .local v4, "editor\\1":Landroid/content/SharedPreferences$Editor;
    invoke-static {v4}, Lkotlin/jvm/internal/Intrinsics;->checkNotNull(Ljava/lang/Object;)V

    move-object v5, v4

    .local v5, "$this$onClickSetPref3_u24lambda_u248\\2":Landroid/content/SharedPreferences$Editor;
    const/4 v6, 0x0

    .line 97
    .local v6, "$i$a$-edit$default-MainActivity$onClickSetPref3$1\\2\\168\\0":I
    const-string v7, "\u4e34\u65f62"

    const/4 v8, 0x1

    invoke-interface {v5, v7, v8}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    .line 98
    nop

    .line 168
    .end local v5    # "$this$onClickSetPref3_u24lambda_u248\\2":Landroid/content/SharedPreferences$Editor;
    .end local v6    # "$i$a$-edit$default-MainActivity$onClickSetPref3$1\\2\\168\\0":I
    nop

    .line 169
    nop

    .line 172
    invoke-interface {v4}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 174
    nop

    .line 99
    .end local v1    # "$this$edit_u24default\\1":Landroid/content/SharedPreferences;
    .end local v2    # "commit\\1":Z
    .end local v3    # "$i$f$edit\\1\\95":I
    .end local v4    # "editor\\1":Landroid/content/SharedPreferences$Editor;
    return-void
.end method

.method static final onCreate$lambda$0(Landroid/view/View;Landroidx/core/view/WindowInsetsCompat;)Landroidx/core/view/WindowInsetsCompat;
    .locals 5
    .param p0, "v"    # Landroid/view/View;
    .param p1, "insets"    # Landroidx/core/view/WindowInsetsCompat;

    const-string v0, "v"

    invoke-static {p0, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "insets"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 36
    invoke-static {}, Landroidx/core/view/WindowInsetsCompat$Type;->systemBars()I

    move-result v0

    invoke-virtual {p1, v0}, Landroidx/core/view/WindowInsetsCompat;->getInsets(I)Landroidx/core/graphics/Insets;

    move-result-object v0

    const-string v1, "getInsets(...)"

    invoke-static {v0, v1}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullExpressionValue(Ljava/lang/Object;Ljava/lang/String;)V

    .line 37
    .local v0, "systemBars":Landroidx/core/graphics/Insets;
    iget v1, v0, Landroidx/core/graphics/Insets;->left:I

    iget v2, v0, Landroidx/core/graphics/Insets;->top:I

    iget v3, v0, Landroidx/core/graphics/Insets;->right:I

    iget v4, v0, Landroidx/core/graphics/Insets;->bottom:I

    invoke-virtual {p0, v1, v2, v3, v4}, Landroid/view/View;->setPadding(IIII)V

    .line 38
    return-object p1
.end method

.method static final onCreate$lambda$1(Ldecom/poison/target2/MainActivity;Landroid/view/View;)V
    .locals 0
    .param p0, "this$0"    # Ldecom/poison/target2/MainActivity;
    .param p1, "it"    # Landroid/view/View;

    .line 50
    invoke-direct {p0}, Ldecom/poison/target2/MainActivity;->onClickBtnBuy()V

    .line 51
    return-void
.end method

.method static final onCreate$lambda$2(Ldecom/poison/target2/MainActivity;Landroid/view/View;)V
    .locals 0
    .param p0, "this$0"    # Ldecom/poison/target2/MainActivity;
    .param p1, "it"    # Landroid/view/View;

    .line 61
    invoke-direct {p0}, Ldecom/poison/target2/MainActivity;->onClickBtnPremium()V

    .line 62
    return-void
.end method

.method static final onCreate$lambda$3(Ldecom/poison/target2/MainActivity;Landroid/view/View;)V
    .locals 0
    .param p0, "this$0"    # Ldecom/poison/target2/MainActivity;
    .param p1, "it"    # Landroid/view/View;

    .line 68
    invoke-direct {p0}, Ldecom/poison/target2/MainActivity;->onClickSetPref()V

    .line 69
    return-void
.end method

.method static final onCreate$lambda$4(Ldecom/poison/target2/MainActivity;Landroid/view/View;)V
    .locals 0
    .param p0, "this$0"    # Ldecom/poison/target2/MainActivity;
    .param p1, "it"    # Landroid/view/View;

    .line 71
    invoke-direct {p0}, Ldecom/poison/target2/MainActivity;->onClickSetPref2()V

    .line 72
    return-void
.end method

.method static final onCreate$lambda$5(Ldecom/poison/target2/MainActivity;Landroid/view/View;)V
    .locals 0
    .param p0, "this$0"    # Ldecom/poison/target2/MainActivity;
    .param p1, "it"    # Landroid/view/View;

    .line 74
    invoke-direct {p0}, Ldecom/poison/target2/MainActivity;->onClickSetPref3()V

    .line 75
    return-void
.end method


# virtual methods
.method protected onCreate(Landroid/os/Bundle;)V
    .locals 5
    .param p1, "savedInstanceState"    # Landroid/os/Bundle;

    .line 25
    invoke-super {p0, p1}, Landroidx/appcompat/app/AppCompatActivity;->onCreate(Landroid/os/Bundle;)V

    .line 26
    move-object v0, p0

    check-cast v0, Landroidx/activity/ComponentActivity;

    const/4 v1, 0x3

    const/4 v2, 0x0

    invoke-static {v0, v2, v2, v1, v2}, Landroidx/activity/EdgeToEdge;->enable$default(Landroidx/activity/ComponentActivity;Landroidx/activity/SystemBarStyle;Landroidx/activity/SystemBarStyle;ILjava/lang/Object;)V

    .line 29
    invoke-virtual {p0}, Ldecom/poison/target2/MainActivity;->getLayoutInflater()Landroid/view/LayoutInflater;

    move-result-object v0

    invoke-static {v0}, Ldecom/poison/target2/databinding/ActivityMainBinding;->inflate(Landroid/view/LayoutInflater;)Ldecom/poison/target2/databinding/ActivityMainBinding;

    move-result-object v0

    const-string v1, "inflate(...)"

    invoke-static {v0, v1}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullExpressionValue(Ljava/lang/Object;Ljava/lang/String;)V

    iput-object v0, p0, Ldecom/poison/target2/MainActivity;->binding:Ldecom/poison/target2/databinding/ActivityMainBinding;

    .line 30
    iget-object v0, p0, Ldecom/poison/target2/MainActivity;->binding:Ldecom/poison/target2/databinding/ActivityMainBinding;

    const-string v1, "binding"

    if-nez v0, :cond_0

    invoke-static {v1}, Lkotlin/jvm/internal/Intrinsics;->throwUninitializedPropertyAccessException(Ljava/lang/String;)V

    move-object v0, v2

    :cond_0
    invoke-virtual {v0}, Ldecom/poison/target2/databinding/ActivityMainBinding;->getRoot()Landroidx/constraintlayout/widget/ConstraintLayout;

    move-result-object v0

    check-cast v0, Landroid/view/View;

    invoke-virtual {p0, v0}, Ldecom/poison/target2/MainActivity;->setContentView(Landroid/view/View;)V

    .line 35
    iget-object v0, p0, Ldecom/poison/target2/MainActivity;->binding:Ldecom/poison/target2/databinding/ActivityMainBinding;

    if-nez v0, :cond_1

    invoke-static {v1}, Lkotlin/jvm/internal/Intrinsics;->throwUninitializedPropertyAccessException(Ljava/lang/String;)V

    move-object v0, v2

    :cond_1
    invoke-virtual {v0}, Ldecom/poison/target2/databinding/ActivityMainBinding;->getRoot()Landroidx/constraintlayout/widget/ConstraintLayout;

    move-result-object v0

    check-cast v0, Landroid/view/View;

    new-instance v3, Ldecom/poison/target2/MainActivity$$ExternalSyntheticLambda0;

    invoke-direct {v3}, Ldecom/poison/target2/MainActivity$$ExternalSyntheticLambda0;-><init>()V

    invoke-static {v0, v3}, Landroidx/core/view/ViewCompat;->setOnApplyWindowInsetsListener(Landroid/view/View;Landroidx/core/view/OnApplyWindowInsetsListener;)V

    .line 49
    iget-object v0, p0, Ldecom/poison/target2/MainActivity;->binding:Ldecom/poison/target2/databinding/ActivityMainBinding;

    if-nez v0, :cond_2

    invoke-static {v1}, Lkotlin/jvm/internal/Intrinsics;->throwUninitializedPropertyAccessException(Ljava/lang/String;)V

    move-object v0, v2

    :cond_2
    iget-object v0, v0, Ldecom/poison/target2/databinding/ActivityMainBinding;->btnBuy:Landroid/widget/Button;

    new-instance v3, Ldecom/poison/target2/MainActivity$$ExternalSyntheticLambda1;

    invoke-direct {v3, p0}, Ldecom/poison/target2/MainActivity$$ExternalSyntheticLambda1;-><init>(Ldecom/poison/target2/MainActivity;)V

    invoke-virtual {v0, v3}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 52
    iget-object v0, p0, Ldecom/poison/target2/MainActivity;->binding:Ldecom/poison/target2/databinding/ActivityMainBinding;

    if-nez v0, :cond_3

    invoke-static {v1}, Lkotlin/jvm/internal/Intrinsics;->throwUninitializedPropertyAccessException(Ljava/lang/String;)V

    move-object v0, v2

    :cond_3
    iget-object v0, v0, Ldecom/poison/target2/databinding/ActivityMainBinding;->btnPremium:Landroid/widget/Button;

    new-instance v3, Ldecom/poison/target2/MainActivity$$ExternalSyntheticLambda2;

    invoke-direct {v3, p0}, Ldecom/poison/target2/MainActivity$$ExternalSyntheticLambda2;-><init>(Ldecom/poison/target2/MainActivity;)V

    invoke-virtual {v0, v3}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 65
    sget v0, Ldecom/poison/target2/R$id;->btnSetPref:I

    invoke-virtual {p0, v0}, Ldecom/poison/target2/MainActivity;->findViewById(I)Landroid/view/View;

    move-result-object v0

    check-cast v0, Landroid/widget/Button;

    .line 67
    .local v0, "btn1":Landroid/widget/Button;
    new-instance v3, Ldecom/poison/target2/MainActivity$$ExternalSyntheticLambda3;

    invoke-direct {v3, p0}, Ldecom/poison/target2/MainActivity$$ExternalSyntheticLambda3;-><init>(Ldecom/poison/target2/MainActivity;)V

    invoke-virtual {v0, v3}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 70
    iget-object v3, p0, Ldecom/poison/target2/MainActivity;->binding:Ldecom/poison/target2/databinding/ActivityMainBinding;

    if-nez v3, :cond_4

    invoke-static {v1}, Lkotlin/jvm/internal/Intrinsics;->throwUninitializedPropertyAccessException(Ljava/lang/String;)V

    move-object v3, v2

    :cond_4
    iget-object v3, v3, Ldecom/poison/target2/databinding/ActivityMainBinding;->btnSetPref2:Landroid/widget/Button;

    new-instance v4, Ldecom/poison/target2/MainActivity$$ExternalSyntheticLambda4;

    invoke-direct {v4, p0}, Ldecom/poison/target2/MainActivity$$ExternalSyntheticLambda4;-><init>(Ldecom/poison/target2/MainActivity;)V

    invoke-virtual {v3, v4}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 73
    iget-object v3, p0, Ldecom/poison/target2/MainActivity;->binding:Ldecom/poison/target2/databinding/ActivityMainBinding;

    if-nez v3, :cond_5

    invoke-static {v1}, Lkotlin/jvm/internal/Intrinsics;->throwUninitializedPropertyAccessException(Ljava/lang/String;)V

    goto :goto_0

    :cond_5
    move-object v2, v3

    :goto_0
    iget-object v1, v2, Ldecom/poison/target2/databinding/ActivityMainBinding;->btnSetPref3:Landroid/widget/Button;

    new-instance v2, Ldecom/poison/target2/MainActivity$$ExternalSyntheticLambda5;

    invoke-direct {v2, p0}, Ldecom/poison/target2/MainActivity$$ExternalSyntheticLambda5;-><init>(Ldecom/poison/target2/MainActivity;)V

    invoke-virtual {v1, v2}, Landroid/widget/Button;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 76
    invoke-direct {p0}, Ldecom/poison/target2/MainActivity;->isVip()Z

    .line 77
    return-void
.end method
