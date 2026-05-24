import React, { useEffect, useRef } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from '@xterm/addon-fit';
import 'xterm/css/xterm.css';
import './TerminalWrapper.css';
import Pty from '../plugins/PtyPlugin';

const TerminalWrapper = () => {
  const terminalRef = useRef(null);
  const xtermRef = useRef(null);
  const fitAddonRef = useRef(null);
  const listenerRef = useRef(null);

  useEffect(() => {
    if (terminalRef.current && !xtermRef.current) {
      xtermRef.current = new Terminal({
        theme: {
          background: '#1e1e1e',
          foreground: '#d4d4d4',
          cursor: '#ffffff',
        },
        fontFamily: 'Menlo, Monaco, "Courier New", monospace',
        fontSize: 14,
      });

      fitAddonRef.current = new FitAddon();
      xtermRef.current.loadAddon(fitAddonRef.current);
      
      xtermRef.current.open(terminalRef.current);
      fitAddonRef.current.fit();

      xtermRef.current.writeln('Welcome to Mobile Python IDE Terminal');
      xtermRef.current.writeln('Connecting to local sandbox...');

      const setupPty = async () => {
        try {
          // Listen for output from the native plugin
          listenerRef.current = await Pty.addListener('onData', (event) => {
            // Replace newlines with \r\n for xterm to render correctly
            const out = event.output.replace(/\n/g, '\r\n');
            xtermRef.current.write(out);
          });

          // Send input to the native plugin
          xtermRef.current.onData(async (data) => {
            xtermRef.current.write(data); // Local echo
            if (data === '\r') {
               xtermRef.current.write('\n');
               await Pty.write({ data: '\n' });
            } else {
               await Pty.write({ data });
            }
          });

          // Start the bash shell
          await Pty.startProcess({ command: '/system/bin/sh' });
        } catch (error) {
          xtermRef.current.writeln('\r\n[Error connecting to native sandbox: ' + error.message + ']');
        }
      };

      setupPty();

      const handleResize = () => {
        if (fitAddonRef.current) {
          fitAddonRef.current.fit();
        }
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        if (listenerRef.current) listenerRef.current.remove();
        Pty.killProcess();
        xtermRef.current.dispose();
      };
    }
  }, []);

  return (
    <div className="terminal-wrapper" data-testid="terminal-container">
      <div className="terminal-header">Terminal</div>
      <div className="terminal-body" ref={terminalRef}></div>
    </div>
  );
};

export default TerminalWrapper;
