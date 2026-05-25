import React, { useState } from 'react';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import FileExplorer from './components/FileExplorer';
import CodeEditor from './components/CodeEditor';
import TerminalWrapper from './components/TerminalWrapper';
import CustomKeyboard from './components/CustomKeyboard';
import PackageManager from './components/PackageManager';
import Pty from './plugins/PtyPlugin';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('explorer');
  const [files, setFiles] = useState([
    { name: 'main.py', type: 'file' }
  ]);
  const [activeFile, setActiveFile] = useState('main.py');
  const [code, setCode] = useState('print("Hello Mobile IDE!")\n');

  const handleInsertSymbol = (symbol) => {
    setCode((prev) => prev + symbol);
  };

  const handleCreateFile = () => {
    const newFileName = `script_${files.length + 1}.py`;
    setFiles([...files, { name: newFileName, type: 'file' }]);
    setActiveFile(newFileName);
    setCode('# New Script\n');
  };

  const handleRunScript = async () => {
    try {
      const path = `workspace/${activeFile}`;
      await Filesystem.writeFile({
        path,
        data: code,
        directory: Directory.Data,
        encoding: Encoding.UTF8,
        recursive: true
      });
      
      const scriptPath = `/data/data/com.cyberian.pythonics/files/workspace/${activeFile}`;
      await Pty.write({ data: `python3 ${scriptPath}\n` });
    } catch (e) {
      console.error('Failed to run script', e);
      await Pty.write({ data: `echo "Failed to run script: ${e.message}"\n` });
    }
  };

  const handleInstallPackage = async (command) => {
    try {
      await Pty.write({ data: command });
    } catch (e) {
      console.error('Failed to send install command', e);
    }
  };

  const handleLaunchRepl = async () => {
    try {
      await Pty.write({ data: `python3\n` });
    } catch (e) {
      console.error('Failed to launch REPL', e);
    }
  };

  return (
    <div className="app-container">
      <div className="app-sidebar-wrapper">
        <div className="app-sidebar-tabs">
          <button 
            className={`sidebar-tab ${activeTab === 'explorer' ? 'active' : ''}`}
            onClick={() => setActiveTab('explorer')}
          >
            Explorer
          </button>
          <button 
            className={`sidebar-tab ${activeTab === 'packages' ? 'active' : ''}`}
            onClick={() => setActiveTab('packages')}
          >
            Packages
          </button>
        </div>
        <div className="app-sidebar-content">
          {activeTab === 'explorer' && (
            <FileExplorer 
              files={files} 
              onFileSelect={setActiveFile} 
              onCreateFile={handleCreateFile} 
            />
          )}
          {activeTab === 'packages' && (
            <PackageManager onInstall={handleInstallPackage} />
          )}
        </div>
      </div>
      <div className="app-main">
        <div className="app-editor-section">
          <div className="editor-toolbar">
             <span className="active-file-label">{activeFile}</span>
             <div className="toolbar-actions">
               <button className="repl-btn" onClick={handleLaunchRepl}>💬 REPL</button>
               <button className="run-btn" onClick={handleRunScript}>▶ Run</button>
             </div>
          </div>
          <CodeEditor value={code} onChange={setCode} />
        </div>
        <div className="app-keyboard-section">
          <CustomKeyboard onInsert={handleInsertSymbol} />
        </div>
        <div className="app-terminal-section">
          <TerminalWrapper />
        </div>
      </div>
    </div>
  );
}

export default App;
