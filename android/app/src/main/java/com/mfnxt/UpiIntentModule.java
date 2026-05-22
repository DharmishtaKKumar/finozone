package com.mfnxt;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.facebook.react.bridge.*;

import org.json.JSONArray;

public class UpiIntentModule extends ReactContextBaseJavaModule implements ActivityEventListener {

    private static final int UPI_PAYMENT_REQUEST = 12345;
    private Promise mPromise;

    public UpiIntentModule(ReactApplicationContext reactContext) {
        super(reactContext);
        reactContext.addActivityEventListener(this);
    }

    @NonNull
    @Override
    public String getName() {
        return "UpiIntent";
    }

    @ReactMethod
    public void launchUpi(String uri, Promise promise) {
        Activity currentActivity = getCurrentActivity();
        if (currentActivity == null) {
            promise.reject("ACTIVITY_NULL", "Current activity is null");
            return;
        }

        try {
            mPromise = promise;

            Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(uri));
            intent.setPackage(null); // Don't lock to any specific app
            Intent chooser = Intent.createChooser(intent, "Pay with");

            currentActivity.startActivityForResult(chooser, UPI_PAYMENT_REQUEST);

        } catch (Exception e) {
            mPromise = null;
            promise.reject("UPI_INTENT_FAILED", e.getMessage());
        }
    }


    @ReactMethod
    public void launchApp(String uri, @Nullable String packageName, Promise promise) {
        Activity currentActivity = getCurrentActivity();
        if (currentActivity == null) {
            promise.reject("ACTIVITY_NULL", "Current activity is null");
            return;
        }

        try {
            mPromise = promise;

            Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(uri));
            boolean hasPackage = packageName != null
                    && !packageName.equals("other")
                    && !packageName.isEmpty();

            if (hasPackage) {
                // User picked a specific UPI app — launch it directly. Wrapping a
                // setPackage'd intent in createChooser is unreliable on Android 11+
                // and on some OEMs renders an empty chooser.
                intent.setPackage(packageName);
                currentActivity.startActivityForResult(intent, UPI_PAYMENT_REQUEST);
            } else {
                Intent chooser = Intent.createChooser(intent, "Pay with");
                currentActivity.startActivityForResult(chooser, UPI_PAYMENT_REQUEST);
            }

        } catch (ActivityNotFoundException e) {
            mPromise = null;
            promise.reject("UPI_APP_NOT_FOUND", "No UPI app available to handle this payment");
        } catch (Exception e) {
            mPromise = null;
            promise.reject("UPI_INTENT_FAILED", e.getMessage());
        }
    }

    @Override
    public void onActivityResult(Activity activity, int requestCode, int resultCode, @Nullable Intent data) {
        if (requestCode == UPI_PAYMENT_REQUEST && mPromise != null) {
            String response = "no_response";

            if (data != null && data.getStringExtra("response") != null) {
                response = data.getStringExtra("response");
            }

            mPromise.resolve(response);
            mPromise = null;
        }
    }

    @Override
    public void onNewIntent(Intent intent) {}

    @ReactMethod
    public void getInstalledUpiApps(Promise promise) {
        try {
            JSONArray installedApps = new JSONArray();

            for (UpiApp upiApp : UpiApp.values()) {
                String packageName = upiApp.getPackageName();
                if (!packageName.isEmpty() && isAppInstalled(packageName)) {
                    installedApps.put(packageName);
                }
            }

            promise.resolve(installedApps.toString());

        } catch (Exception e) {
            System.out.println("App not installed: " + e);
            promise.reject("UPI_APPS_ERROR", e.getMessage());
        }
    }

    private boolean isAppInstalled(String packageName) {
        PackageManager pm = getReactApplicationContext().getPackageManager();
        try {
            PackageInfo info = pm.getPackageInfo(packageName, PackageManager.GET_ACTIVITIES);
            return true;
        } catch (PackageManager.NameNotFoundException e) {
            return false;
        }
    }
}
