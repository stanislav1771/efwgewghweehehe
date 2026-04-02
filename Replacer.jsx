import React, { useState } from 'react';

const TextReplacer = () => {
  const [text, setText] = useState('');
  const replacedText = text.replace(/ /g, '_');

  return (
    <div>
      <h2>Замена пробелов</h2>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Введите текст..."
      />
      <p>Результат: {replacedText}</p>
    </div>
  );
};

export default TextReplacer;