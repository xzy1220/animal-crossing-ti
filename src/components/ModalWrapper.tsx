import { useEffect } from 'react';

interface ModalWrapperProps {
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: number;
}

export default function ModalWrapper({ onClose, children, maxWidth = 420 }: ModalWrapperProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="ac-modal-mask" onClick={onClose}>
      <div className="ac-modal-body" style={{ maxWidth }} onClick={e => e.stopPropagation()}>
        <div className="ac-modal-clipped">
          <button className="ac-modal-close" onClick={onClose}>✕</button>
          {children}
        </div>
      </div>
    </div>
  );
}
