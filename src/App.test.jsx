import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App Layout Component', () => {
  it('renders all main sections of the IDE', () => {
    render(<App />);
    
    // File Explorer
    expect(screen.getByText('Explorer')).toBeInTheDocument();
    
    // Terminal
    expect(screen.getByTestId('terminal-container')).toBeInTheDocument();
    
    // Keyboard Overlay (expecting at least one specific symbol)
    expect(screen.getByText('TAB')).toBeInTheDocument();
  });
});
