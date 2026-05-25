package com.cyberian.pythonics;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@CapacitorPlugin(name = "Pty")
public class PtyPlugin extends Plugin {

    private Process process;
    private BufferedWriter writer;
    private BufferedReader reader;
    private BufferedReader errorReader;
    private final ExecutorService executor = Executors.newCachedThreadPool();

    @PluginMethod
    public void startProcess(PluginCall call) {
        String command = call.getString("command", "/bin/bash");
        
        try {
            if (process != null) {
                process.destroy();
            }

            File rootfsDir = new File(getContext().getFilesDir(), "rootfs");
            File prootBinary = new File(getContext().getFilesDir(), "proot");
            
            ProcessBuilder pb;
            if (rootfsDir.exists() && prootBinary.exists()) {
                // Execute using proot sandbox
                pb = new ProcessBuilder(
                    prootBinary.getAbsolutePath(),
                    "-0", // simulate root
                    "-r", rootfsDir.getAbsolutePath(),
                    "-b", "/dev", "-b", "/sys", "-b", "/proc",
                    "-w", "/root",
                    "/bin/sh", "-c", command
                );
            } else {
                // Fallback to basic Android shell
                pb = new ProcessBuilder("/system/bin/sh", "-c", command);
            }
            
            pb.directory(getContext().getFilesDir());
            // pb.redirectErrorStream(true);
            
            process = pb.start();

            writer = new BufferedWriter(new OutputStreamWriter(process.getOutputStream()));
            reader = new BufferedReader(new InputStreamReader(process.getInputStream()));
            errorReader = new BufferedReader(new InputStreamReader(process.getErrorStream()));

            startReadingThread(reader, "stdout");
            startReadingThread(errorReader, "stderr");

            call.resolve();
        } catch (Exception e) {
            call.reject("Failed to start process", e);
        }
    }

    private void startReadingThread(BufferedReader r, String streamType) {
        executor.submit(() -> {
            try {
                char[] buffer = new char[1024];
                int read;
                while ((read = r.read(buffer)) != -1) {
                    String output = new String(buffer, 0, read);
                    JSObject ret = new JSObject();
                    ret.put("output", output);
                    ret.put("stream", streamType);
                    notifyListeners("onData", ret);
                }
            } catch (Exception e) {
                // Process likely terminated or stream closed
                JSObject ret = new JSObject();
                ret.put("output", "\n[Process Terminated]\n");
                ret.put("stream", streamType);
                notifyListeners("onData", ret);
            }
        });
    }

    @PluginMethod
    public void write(PluginCall call) {
        String data = call.getString("data");
        if (writer != null && data != null) {
            try {
                writer.write(data);
                writer.flush();
                call.resolve();
            } catch (Exception e) {
                call.reject("Failed to write to process", e);
            }
        } else {
            call.reject("Process not running or data is null");
        }
    }

    @PluginMethod
    public void killProcess(PluginCall call) {
        if (process != null) {
            process.destroy();
            process = null;
            call.resolve();
        } else {
            call.reject("No process running");
        }
    }
}
