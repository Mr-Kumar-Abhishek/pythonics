import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TerminalWrapper from './TerminalWrapper';

describe('TerminalWrapper Component', () => {
  it('renders a terminal container', () => {
    render(<TerminalWrapper />);
    const container = screen.getByTestId('terminal-container');
    expect(container).toBeInTheDocument();
  });
});
