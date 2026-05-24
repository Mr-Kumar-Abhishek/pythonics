import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CustomKeyboard from './CustomKeyboard';

describe('CustomKeyboard Component', () => {
  it('renders a list of symbols', () => {
    render(<CustomKeyboard onInsert={() => {}} />);
    expect(screen.getByText('_')).toBeInTheDocument();
    expect(screen.getByText(':')).toBeInTheDocument();
    expect(screen.getByText('()')).toBeInTheDocument();
  });

  it('calls onInsert with the correct symbol when clicked', () => {
    const handleInsert = vi.fn();
    render(<CustomKeyboard onInsert={handleInsert} />);
    
    fireEvent.click(screen.getByText(':'));
    expect(handleInsert).toHaveBeenCalledWith(':');
  });
});
