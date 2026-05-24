import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import FileExplorer from './FileExplorer';

describe('FileExplorer Component', () => {
  const mockFiles = [
    { name: 'main.py', type: 'file' },
    { name: 'utils.py', type: 'file' }
  ];

  it('renders a list of files', () => {
    render(<FileExplorer files={mockFiles} onFileSelect={() => {}} />);
    expect(screen.getByText('main.py')).toBeInTheDocument();
    expect(screen.getByText('utils.py')).toBeInTheDocument();
  });

  it('calls onFileSelect when a file is clicked', () => {
    const handleFileSelect = vi.fn();
    render(<FileExplorer files={mockFiles} onFileSelect={handleFileSelect} />);
    
    fireEvent.click(screen.getByText('main.py'));
    expect(handleFileSelect).toHaveBeenCalledWith('main.py');
  });

  it('renders a create new file button and triggers onCreateFile', () => {
    const handleCreateFile = vi.fn();
    render(<FileExplorer files={mockFiles} onFileSelect={() => {}} onCreateFile={handleCreateFile} />);
    
    const createBtn = screen.getByRole('button', { name: /new file/i });
    fireEvent.click(createBtn);
    expect(handleCreateFile).toHaveBeenCalled();
  });
});
