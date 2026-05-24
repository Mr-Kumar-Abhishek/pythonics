import React, { useEffect, useRef } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from '@xterm/addon-fit';
import 'xterm/css/xterm.css';
import './TerminalWrapper.css';

const TerminalWrapper = () => {
  const terminalRef = useRef(null);
  const xtermRef = useRef(null);
  const fitAddonRef = useRef(null);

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
      xtermRef.current.writeln('$ ');

      const handleResize = () => {
        if (fitAddonRef.current) {
          fitAddonRef.current.fit();
        }
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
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
