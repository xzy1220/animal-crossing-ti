import { useState, useRef, useCallback } from 'react';
import { Modal, Input, Button, WeddingInvitation } from 'animal-island-ui';
import type { WeddingInvitationRef } from 'animal-island-ui';

interface Props { open: boolean; onClose: () => void }

export default function WeddingSouvenir({ open, onClose }: Props) {
  const ref = useRef<WeddingInvitationRef>(null);
  const now = new Date();
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;
  const weekdayStr = `星期${weekdays[now.getDay()]}`;
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  const [groom, setGroom] = useState('6w6');
  const [bride, setBride] = useState('婷婷');
  const [exporting, setExporting] = useState(false);
  const [msg, setMsg] = useState('');

  const handleExport = useCallback(async () => {
    setExporting(true);
    setMsg('');
    try {
      await ref.current?.exportAsImage('wedding-invitation.png');
      setMsg('✅ 导出成功！');
    } catch {
      setMsg('导出失败，可截图保存');
    }
    setExporting(false);
    setTimeout(() => setMsg(''), 3000);
  }, []);

  return (
    <Modal open={open} onClose={onClose} title="🌸 婚礼请柬" width={560} footer={null} className="ac-modal-pink">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Input value={groom} onChange={e => setGroom((e.target as HTMLInputElement).value)} prefix="新郎" />
          <Input value={bride} onChange={e => setBride((e.target as HTMLInputElement).value)} prefix="新娘" />
        </div>
        <WeddingInvitation
          ref={ref}
          groomName={bride}
          brideName={groom}
          date={dateStr}
          weekday={weekdayStr}
          time={timeStr}
        />
        <Button type="primary" onClick={handleExport} loading={exporting}>
          {exporting ? '导出中…' : '📷 导出 PNG 请柬'}
        </Button>
        {msg && <div style={{ fontSize: '.78rem', color: msg.includes('✅') ? 'var(--leaf)' : 'var(--primary)' }}>{msg}</div>}
      </div>
    </Modal>
  );
}
