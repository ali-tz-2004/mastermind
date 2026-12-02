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
    private boolean requestInProgress;
    private String readyResponseId;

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
                preloadInterstitial();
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
        if (!initialized || readyResponseId == null) {
            Log.i(TAG, "No preloaded interstitial is ready; skipping this ad");
            call.resolve();
            return;
        }

        String responseId = readyResponseId;
        readyResponseId = null;
        TapsellPlus.showInterstitialAd(getActivity(), responseId, new AdShowListener() {
            @Override
            public void onOpened(TapsellPlusAdModel ad) {
                // Let the game continue its end-of-round action as soon as the ad opens.
                call.resolve();
            }

            @Override
            public void onClosed(TapsellPlusAdModel closedAd) {
                Log.i(TAG, "Interstitial closed");
                preloadInterstitial();
            }

            @Override
            public void onError(TapsellPlusErrorModel error) {
                Log.e(TAG, "Interstitial display failed: " + error);
                call.reject("Tapsell could not show the interstitial.");
                preloadInterstitial();
            }
        });
    }

    private void preloadInterstitial() {
        String zoneId = BuildConfig.TAPSELL_INTERSTITIAL_ZONE_ID.trim();
        if (!initialized || zoneId.isEmpty() || requestInProgress || readyResponseId != null) {
            return;
        }

        requestInProgress = true;
        TapsellPlus.requestInterstitialAd(getActivity(), zoneId, new AdRequestCallback() {
            @Override
            public void response(TapsellPlusAdModel ad) {
                requestInProgress = false;
                readyResponseId = ad.getResponseId();
                Log.i(TAG, "Interstitial preloaded");
            }

            @Override
            public void error(@NonNull String message) {
                requestInProgress = false;
                Log.e(TAG, "Interstitial preload failed: " + message);
            }
        });
    }
}
