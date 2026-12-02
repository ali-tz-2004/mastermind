package com.ali.tz.mastermind;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(android.os.Bundle savedInstanceState) {
        registerPlugin(TapsellAdsPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
