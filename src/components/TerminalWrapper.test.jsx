import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TerminalWrapper from './TerminalWrapper';

vi.mock('../plugins/PtyPlugin', () => ({
  default: {
    addListener: vi.fn(),
    write: vi.fn(),
    startProcess: vi.fn(),
    killProcess: vi.fn()
  }
}));

describe('TerminalWrapper Component', () => {
  it('renders a terminal container', () => {
    render(<TerminalWrapper />);
    const container = screen.getByTestId('terminal-container');
    expect(container).toBeInTheDocument();
  });
});
