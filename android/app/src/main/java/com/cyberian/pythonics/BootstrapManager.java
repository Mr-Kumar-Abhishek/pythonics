package com.cyberian.pythonics;

import android.content.Context;
import android.util.Log;

import com.google.android.play.core.assetpacks.AssetPackManager;
import com.google.android.play.core.assetpacks.AssetPackManagerFactory;
import com.google.android.play.core.assetpacks.AssetPackState;
import com.google.android.play.core.assetpacks.AssetPackStateUpdateListener;
import com.google.android.play.core.assetpacks.model.AssetPackStatus;

import org.apache.commons.compress.archivers.tar.TarArchiveEntry;
import org.apache.commons.compress.archivers.tar.TarArchiveInputStream;
import org.apache.commons.compress.compressors.gzip.GzipCompressorInputStream;

import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Collections;

public class BootstrapManager {
    private static final String TAG = "BootstrapManager";
    private static final String ROOTFS_PACK_NAME = "rootfs_pack";
    private static final String ROOTFS_FILENAME = "ubuntu-base.tar.gz";
    private static final String PROOT_URL = "https://github.com/proot-me/proot/releases/download/v5.4.0/proot-v5.4.0-aarch64-static";

    public static void setupRootfs(Context context, Runnable onComplete) {
        File rootfsDir = new File(context.getFilesDir(), "rootfs");
        if (rootfsDir.exists() && rootfsDir.list() != null && rootfsDir.list().length > 0) {
            Log.i(TAG, "Rootfs already installed.");
            if (onComplete != null) onComplete.run();
            return;
        }

        rootfsDir.mkdirs();

        // Download proot binary
        new Thread(() -> {
            try {
                File prootFile = new File(context.getFilesDir(), "proot");
                if (!prootFile.exists()) {
                    Log.i(TAG, "Downloading proot static binary...");
                    URL prootUrl = new URL(PROOT_URL);
                    HttpURLConnection prootConn = (HttpURLConnection) prootUrl.openConnection();
                    prootConn.connect();
                    InputStream prootIn = new BufferedInputStream(prootConn.getInputStream());
                    FileOutputStream prootOut = new FileOutputStream(prootFile);
                    byte[] buf = new byte[8192];
                    int len;
                    while ((len = prootIn.read(buf)) != -1) {
                        prootOut.write(buf, 0, len);
                    }
                    prootOut.close();
                    prootIn.close();
                    prootFile.setExecutable(true, false);
                }
            } catch (Exception e) {
                Log.e(TAG, "Failed to download proot", e);
            }
        }).start();

        Log.i(TAG, "Requesting rootfs asset pack...");
        AssetPackManager assetPackManager = AssetPackManagerFactory.getInstance(context);
        
        assetPackManager.registerListener(new AssetPackStateUpdateListener() {
            @Override
            public void onStateUpdate(AssetPackState state) {
                if (state.name().equals(ROOTFS_PACK_NAME)) {
                    if (state.status() == AssetPackStatus.COMPLETED) {
                        String packPath = assetPackManager.getPackLocation(ROOTFS_PACK_NAME).assetsPath();
                        File tarFile = new File(packPath, ROOTFS_FILENAME);
                        if(tarFile.exists()) {
                            extractTar(tarFile, rootfsDir, onComplete);
                        } else {
                            Log.e(TAG, "Tar file not found in asset pack: " + tarFile.getAbsolutePath());
                        }
                    } else if (state.status() == AssetPackStatus.FAILED) {
                        Log.e(TAG, "Asset pack download failed.");
                    }
                }
            }
        });

        // Trigger the fetch
        assetPackManager.fetch(Collections.singletonList(ROOTFS_PACK_NAME));
    }

    private static void extractTar(File tarFile, File destDir, Runnable onComplete) {
        new Thread(() -> {
            try {
                Log.i(TAG, "Extracting Ubuntu rootfs...");
                InputStream in = new BufferedInputStream(new FileInputStream(tarFile));
                GzipCompressorInputStream gzipIn = new GzipCompressorInputStream(in);
                TarArchiveInputStream tarIn = new TarArchiveInputStream(gzipIn);

                TarArchiveEntry entry;
                while ((entry = (TarArchiveEntry) tarIn.getNextEntry()) != null) {
                    File dest = new File(destDir, entry.getName());
                    if (entry.isDirectory()) {
                        dest.mkdirs();
                    } else {
                        dest.getParentFile().mkdirs();
                        FileOutputStream out = new FileOutputStream(dest);
                        byte[] buffer = new byte[8192];
                        int length;
                        while ((length = tarIn.read(buffer)) != -1) {
                            out.write(buffer, 0, length);
                        }
                        out.close();
                        
                        if ((entry.getMode() & 0111) != 0) {
                            dest.setExecutable(true, false);
                        }
                    }
                }
                tarIn.close();
                Log.i(TAG, "Rootfs extraction complete.");

                if (onComplete != null) onComplete.run();
            } catch (Exception e) {
                Log.e(TAG, "Extraction failed", e);
            }
        }).start();
    }
}
