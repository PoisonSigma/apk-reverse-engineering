.class public final Ldecom/poison/target2/MainActivityKt;
.super Ljava/lang/Object;
.source "MainActivity.kt"


# annotations
.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u0000\n\n\u0000\n\u0002\u0010\u000e\n\u0002\u0008\u0002\"\u000e\u0010\u0000\u001a\u00020\u0001X\u0082D\u00a2\u0006\u0002\n\u0000\"\u000e\u0010\u0002\u001a\u00020\u0001X\u0082D\u00a2\u0006\u0002\n\u0000\u00a8\u0006\u0003"
    }
    d2 = {
        "IS_VIP_TAG",
        "",
        "VIP_FILE_NAME",
        "app"
    }
    k = 0x2
    mv = {
        0x2,
        0x2,
        0x0
    }
    xi = 0x30
.end annotation


# static fields
.field private static final IS_VIP_TAG:Ljava/lang/String;

.field private static final VIP_FILE_NAME:Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 15
    const-string v0, "IS_VIP_TAG"

    sput-object v0, Ldecom/poison/target2/MainActivityKt;->IS_VIP_TAG:Ljava/lang/String;

    .line 16
    const-string v0, "VIP_FILE_NAME"

    sput-object v0, Ldecom/poison/target2/MainActivityKt;->VIP_FILE_NAME:Ljava/lang/String;

    return-void
.end method

.method public static final synthetic access$getIS_VIP_TAG$p()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Ldecom/poison/target2/MainActivityKt;->IS_VIP_TAG:Ljava/lang/String;

    return-object v0
.end method

.method public static final synthetic access$getVIP_FILE_NAME$p()Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Ldecom/poison/target2/MainActivityKt;->VIP_FILE_NAME:Ljava/lang/String;

    return-object v0
.end method
