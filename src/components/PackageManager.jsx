import React, { useState } from 'react';
import './PackageManager.css';

const PackageManager = ({ onInstall }) => {
  const [packageName, setPackageName] = useState('');
  const [manager, setManager] = useState('pip3');

  const handleInstall = (e) => {
    e.preventDefault();
    if (!packageName.trim()) return;
    
    // APT requires sudo/root or apt-get in proot, handled automatically by our proot -0 flag
    const cmdPrefix = manager === 'apt' ? 'apt-get' : manager;
    const command = `${cmdPrefix} install -y ${packageName.trim()}\n`;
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
              className={`pm-toggle-btn ${manager === 'pip3' ? 'active' : ''}`}
              onClick={() => setManager('pip3')}
            >
              pip3
            </button>
            <button 
              type="button" 
              className={`pm-toggle-btn ${manager === 'apt' ? 'active' : ''}`}
              onClick={() => setManager('apt')}
            >
              apt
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
