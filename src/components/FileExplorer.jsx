import React from 'react';
import './FileExplorer.css';

const FileExplorer = ({ files = [], onFileSelect, onCreateFile }) => {
  return (
    <div className="file-explorer-container">
      <div className="file-explorer-header">
        <h2 className="file-explorer-title">Explorer</h2>
        {onCreateFile && (
          <button className="file-explorer-btn" onClick={onCreateFile}>
            New File
          </button>
        )}
      </div>
      <div className="file-explorer-list">
        {files.map((file, index) => (
          <div 
            key={index} 
            className="file-item"
            onClick={() => onFileSelect && onFileSelect(file.name)}
          >
            <span className="file-icon">📄</span>
            <span className="file-name">{file.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FileExplorer;
