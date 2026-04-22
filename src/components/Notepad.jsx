import { useState } from 'react';

export default function Notepad() {
  const [text, setText] = useState('');

  const stop = (e) => e.stopPropagation();

  return (
    <div className="notepad" onClick={stop}>
      <div className="notepad-title">메모장</div>
      <textarea
        className="notepad-area"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onClick={stop}
        onKeyDown={stop}
        placeholder={'이름을 적어보세요\n예)\n홍길동\n김철수'}
      />
    </div>
  );
}
