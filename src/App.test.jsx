import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from './App';

vi.mock('@capacitor/filesystem', () => ({
  Filesystem: {
    writeFile: vi.fn().mockResolvedValue({})
  },
  Directory: { Data: 'DATA' },
  Encoding: { UTF8: 'utf8' }
}));

vi.mock('./plugins/PtyPlugin', () => ({
  default: {
    addListener: vi.fn(),
    write: vi.fn(),
    startProcess: vi.fn(),
    killProcess: vi.fn()
  }
}));

describe('App Layout Component', () => {
  it('renders all main sections of the IDE', () => {
    render(<App />);
    
    // File Explorer (may be found multiple times due to tab and title)
    expect(screen.getAllByText('Explorer').length).toBeGreaterThan(0);
    
    // Terminal
    expect(screen.getByTestId('terminal-container')).toBeInTheDocument();
    
    // Keyboard Overlay (expecting at least one specific symbol)
    expect(screen.getByText('TAB')).toBeInTheDocument();
  });
});
