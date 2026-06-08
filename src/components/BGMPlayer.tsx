import { useState, useRef, useCallback } from 'react';

export default function BGMPlayer() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggle = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio('/bgm.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.35;
    }
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setPlaying(!playing);
  }, [playing]);

  return (
    <button
      className="ac-bgm"
      onClick={toggle}
      title={playing ? '暂停音乐' : '播放音乐'}
      aria-label={playing ? '暂停音乐' : '播放音乐'}
    >
      {playing ? '🎵' : '🔇'}
    </button>
  );
}
