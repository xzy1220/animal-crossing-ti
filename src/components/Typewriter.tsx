import { useState, useEffect, useRef } from 'react';

interface TypewriterProps {
  text: string;
  speed?: number;   // ms per char, default 60
  onDone?: () => void;
}

export default function Typewriter({ text, speed = 60, onDone }: TypewriterProps) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  const idx = useRef(0);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    idx.current = 0;
    setDisplayed('');
    setDone(false);
  }, [text]);

  useEffect(() => {
    if (done) return;
    const timer = setInterval(() => {
      idx.current++;
      if (idx.current >= text.length) {
        setDisplayed(text);
        setDone(true);
        onDoneRef.current?.();
        clearInterval(timer);
      } else {
        setDisplayed(text.slice(0, idx.current));
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed, done]);

  return (
    <span>
      {displayed}
      {!done && <span className="ac-cursor-blink">▍</span>}
    </span>
  );
}
