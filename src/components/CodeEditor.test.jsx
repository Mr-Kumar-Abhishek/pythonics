import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CodeEditor from './CodeEditor';

describe('CodeEditor Component', () => {
  it('renders without crashing and displays the initial value', () => {
    const { container } = render(<CodeEditor value="print('Hello World')" onChange={() => {}} />);
    // CodeMirror injects its content in a complex way, but we can usually find the text in the DOM
    expect(screen.getByText(/print/)).toBeInTheDocument();
    expect(screen.getByText(/'Hello World'/)).toBeInTheDocument();
  });
});
