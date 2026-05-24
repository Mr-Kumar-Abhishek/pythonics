import React from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { vscodeDark } from '@uiw/codemirror-theme-vscode';
import { autocompletion } from '@codemirror/autocomplete';
import { linter, lintGutter } from '@codemirror/lint';
import './CodeEditor.css';

// Custom Python Autocomplete Snippets
const pythonCompletions = (context) => {
  let word = context.matchBefore(/\w*/);
  if (word.from === word.to && !context.explicit) return null;
  return {
    from: word.from,
    options: [
      { label: 'print', type: 'function', info: 'print(value, ..., sep=" ", end="\\n")' },
      { label: 'len', type: 'function', info: 'Return the number of items in a container' },
      { label: 'range', type: 'function', info: 'range(stop)' },
      { label: 'enumerate', type: 'function', info: 'Return an enumerate object' },
      { label: 'def', type: 'keyword', info: 'Define a function' },
      { label: 'class', type: 'keyword', info: 'Define a class' },
      { label: 'import', type: 'keyword', info: 'Import a module' },
      { label: 'from', type: 'keyword', info: 'Import specific attributes from a module' },
    ]
  };
};

// Lightweight Syntax Check Mock (Flags basic unbalanced colons or missing indents heuristically)
const pythonLinter = (view) => {
  let diagnostics = [];
  const doc = view.state.doc;
  for (let i = 1; i <= doc.lines; i++) {
    const line = doc.line(i);
    const text = line.text.trim();
    if (text.startsWith('def ') && !text.endsWith(':')) {
      diagnostics.push({
        from: line.from,
        to: line.to,
        severity: 'warning',
        message: 'Function definition usually ends with a colon (:)'
      });
    }
  }
  return diagnostics;
};

const CodeEditor = ({ value, onChange }) => {
  return (
    <div className="code-editor-wrapper">
      <CodeMirror
        value={value}
        height="100%"
        theme={vscodeDark}
        extensions={[
          python(),
          autocompletion({ override: [pythonCompletions] }),
          lintGutter(),
          linter(pythonLinter)
        ]}
        onChange={(val) => onChange && onChange(val)}
        className="codemirror-instance"
        basicSetup={{
          lineNumbers: true,
          foldGutter: true,
          highlightActiveLine: true,
        }}
      />
    </div>
  );
};

export default CodeEditor;
