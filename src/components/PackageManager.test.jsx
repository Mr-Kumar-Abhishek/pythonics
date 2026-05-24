import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PackageManager from './PackageManager';

describe('PackageManager Component', () => {
  it('renders package manager form', () => {
    render(<PackageManager />);
    expect(screen.getByText('Packages')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Package name...')).toBeInTheDocument();
  });

  it('calls onInstall with pip command when install is clicked', () => {
    const handleInstall = vi.fn();
    render(<PackageManager onInstall={handleInstall} />);
    
    const input = screen.getByPlaceholderText('Package name...');
    fireEvent.change(input, { target: { value: 'requests' } });
    
    const installBtn = screen.getByRole('button', { name: 'Install' });
    fireEvent.click(installBtn);
    
    expect(handleInstall).toHaveBeenCalledWith('pip install requests\n');
  });

  it('calls onInstall with conda command when conda is selected and install is clicked', () => {
    const handleInstall = vi.fn();
    render(<PackageManager onInstall={handleInstall} />);
    
    const condaBtn = screen.getByText('conda');
    fireEvent.click(condaBtn);
    
    const input = screen.getByPlaceholderText('Package name...');
    fireEvent.change(input, { target: { value: 'numpy' } });
    
    const installBtn = screen.getByRole('button', { name: 'Install' });
    fireEvent.click(installBtn);
    
    expect(handleInstall).toHaveBeenCalledWith('conda install numpy\n');
  });
});
