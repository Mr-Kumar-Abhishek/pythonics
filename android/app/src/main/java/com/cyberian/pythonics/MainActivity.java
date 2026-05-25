package com.cyberian.pythonics;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        registerPlugin(PtyPlugin.class);
        
        // Initialize the Ubuntu Rootfs environment via Play Asset Delivery
        BootstrapManager.setupRootfs(this, null);
    }
}
