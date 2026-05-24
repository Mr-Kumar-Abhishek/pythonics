import React from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { vscodeDark } from '@uiw/codemirror-theme-vscode';
import './CodeEditor.css';

const CodeEditor = ({ value, onChange }) => {
  return (
    <div className="code-editor-wrapper">
      <CodeMirror
        value={value}
        height="100%"
        theme={vscodeDark}
        extensions={[python()]}
        onChange={(val) => onChange && onChange(val)}
        className="codemirror-instance"
        basicSetup={{
          lineNumbers: true,
          foldGutter: true,
          highlightActiveLine: true,
          autocompletion: true,
        }}
      />
    </div>
  );
};

export default CodeEditor;
