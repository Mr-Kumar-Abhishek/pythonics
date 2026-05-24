import React, { useState } from 'react';
import FileExplorer from './components/FileExplorer';
import CodeEditor from './components/CodeEditor';
import TerminalWrapper from './components/TerminalWrapper';
import CustomKeyboard from './components/CustomKeyboard';
import './App.css';

function App() {
  const [files, setFiles] = useState([
    { name: 'main.py', type: 'file' }
  ]);
  const [activeFile, setActiveFile] = useState('main.py');
  const [code, setCode] = useState('print("Hello Mobile IDE!")\n');

  const handleInsertSymbol = (symbol) => {
    // Basic implementation: append symbol to code
    setCode((prev) => prev + symbol);
  };

  const handleCreateFile = () => {
    const newFileName = `script_${files.length + 1}.py`;
    setFiles([...files, { name: newFileName, type: 'file' }]);
    setActiveFile(newFileName);
    setCode('# New Script\n');
  };

  return (
    <div className="app-container">
      <div className="app-sidebar">
        <FileExplorer 
          files={files} 
          onFileSelect={setActiveFile} 
          onCreateFile={handleCreateFile} 
        />
      </div>
      <div className="app-main">
        <div className="app-editor-section">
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
