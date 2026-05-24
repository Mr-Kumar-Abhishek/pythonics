import React, { useState } from 'react';
import './PackageManager.css';

const PackageManager = ({ onInstall }) => {
  const [packageName, setPackageName] = useState('');
  const [manager, setManager] = useState('pip');

  const handleInstall = (e) => {
    e.preventDefault();
    if (!packageName.trim()) return;
    
    const command = `${manager} install ${packageName.trim()}\n`;
    if (onInstall) {
      onInstall(command);
    }
    setPackageName('');
  };

  return (
    <div className="package-manager-container">
      <div className="pm-header">
        <h2 className="pm-title">Packages</h2>
      </div>
      
      <div className="pm-body">
        <form onSubmit={handleInstall} className="pm-form">
          <div className="pm-toggle-group">
            <button 
              type="button" 
              className={`pm-toggle-btn ${manager === 'pip' ? 'active' : ''}`}
              onClick={() => setManager('pip')}
            >
              pip
            </button>
            <button 
              type="button" 
              className={`pm-toggle-btn ${manager === 'conda' ? 'active' : ''}`}
              onClick={() => setManager('conda')}
            >
              conda
            </button>
          </div>
          
          <input 
            type="text" 
            className="pm-input" 
            placeholder="Package name..." 
            value={packageName}
            onChange={(e) => setPackageName(e.target.value)}
          />
          
          <button type="submit" className="pm-install-btn" disabled={!packageName.trim()}>
            Install
          </button>
        </form>

        <div className="pm-info">
          <p className="pm-info-text">
            Search and install Python packages. The installation output will be streamed to the terminal below.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PackageManager;
