package com.ali.tz.mastermind;

import androidx.annotation.NonNull;
import android.util.Log;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import ir.tapsell.plus.AdRequestCallback;
import ir.tapsell.plus.AdShowListener;
import ir.tapsell.plus.TapsellPlus;
import ir.tapsell.plus.TapsellPlusInitListener;
import ir.tapsell.plus.model.AdNetworkError;
import ir.tapsell.plus.model.AdNetworks;
import ir.tapsell.plus.model.TapsellPlusAdModel;
import ir.tapsell.plus.model.TapsellPlusErrorModel;

@CapacitorPlugin(name = "TapsellAds")
public class TapsellAdsPlugin extends Plugin {
    private static final String TAG = "TapsellAdsPlugin";
    private boolean initialized;

    @Override
    public void load() {
        String appKey = BuildConfig.TAPSELL_APP_KEY.trim();
        if (appKey.isEmpty()) {
            return;
        }

        TapsellPlus.initialize(getActivity(), appKey, new TapsellPlusInitListener() {
            @Override
            public void onInitializeSuccess(AdNetworks adNetworks) {
                initialized = true;
                Log.i(TAG, "Tapsell initialized");
            }

            @Override
            public void onInitializeFailed(AdNetworks adNetworks, AdNetworkError error) {
                initialized = false;
                Log.e(TAG, "Tapsell initialization failed: " + error.getErrorMessage());
            }
        });
    }

    @PluginMethod
    public void showInterstitial(PluginCall call) {
        String zoneId = BuildConfig.TAPSELL_INTERSTITIAL_ZONE_ID.trim();
        if (!initialized) {
            call.reject("Tapsell is not configured or has not initialized.");
            return;
        }
        if (zoneId.isEmpty()) {
            call.reject("Tapsell interstitial zone ID is missing.");
            return;
        }

        TapsellPlus.requestInterstitialAd(getActivity(), zoneId, new AdRequestCallback() {
            @Override
            public void response(TapsellPlusAdModel ad) {
                TapsellPlus.showInterstitialAd(getActivity(), ad.getResponseId(), new AdShowListener() {
                    @Override
                    public void onClosed(TapsellPlusAdModel closedAd) {
                        Log.i(TAG, "Interstitial closed");
                        call.resolve();
                    }

                    @Override
                    public void onError(TapsellPlusErrorModel error) {
                        Log.e(TAG, "Interstitial display failed: " + error);
                        call.reject("Tapsell could not show the interstitial.");
                    }
                });
            }

            @Override
            public void error(@NonNull String message) {
                Log.e(TAG, "Interstitial request failed: " + message);
                call.reject("Tapsell could not load an interstitial.");
            }
        });
    }
}
