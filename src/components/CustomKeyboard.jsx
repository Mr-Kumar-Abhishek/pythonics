import React from 'react';
import './CustomKeyboard.css';

const SYMBOLS = ['_', ':', '()', '[]', '{}', '=', '+', '-', '*', '/', '"', "'", 'TAB'];

const CustomKeyboard = ({ onInsert }) => {
  return (
    <div className="custom-keyboard">
      {SYMBOLS.map((symbol, idx) => (
        <button
          key={idx}
          className="keyboard-btn"
          onClick={() => onInsert && onInsert(symbol === 'TAB' ? '    ' : symbol)}
        >
          {symbol}
        </button>
      ))}
    </div>
  );
};

export default CustomKeyboard;
