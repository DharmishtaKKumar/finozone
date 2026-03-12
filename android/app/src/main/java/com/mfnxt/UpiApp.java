package com.mfnxt;

public enum UpiApp {
    PAYTM("net.one97.paytm"),
    GOOGLE_PAY("com.google.android.apps.nbu.paisa.user"),
    PHONE_PE("com.phonepe.app"),
    AMAZON_PAY("in.amazon.mShop.android.shopping"),
    BHIM("in.org.npci.upiapp"),
    All_UPI_APPS(""); // For generic support fallback

    private final String packageName;

    UpiApp(String packageName) {
        this.packageName = packageName;
    }

    public String getPackageName() {
        return packageName;
    }
}
