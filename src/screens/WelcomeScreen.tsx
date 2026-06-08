import { useState, useEffect } from 'react';
import NIcon from '../components/NIcon';

interface WelcomeScreenProps { onStart: () => void }

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(i); }, []);

  return (
    <div className="ac-screen anim-fade-in">
      <div className="ac-card ac-card-organic" style={{ maxWidth: 440, width: '100%', textAlign: 'center', padding: '36px 24px 28px' }}>

        {/* 右上角时间 */}
        <div style={{ position: 'absolute', top: 10, right: 16, zIndex: 1,
          padding: '6px 14px', background: 'transparent',
          border: '2px solid var(--card-border)', borderRadius: 12,
          fontSize: '1rem', fontWeight: 900, color: 'var(--text-2)', letterSpacing: '.5px',
        }}>
          {now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
        </div>

        {/* 树叶装饰 */}
        <img src="/icon-leaf.png" alt="" style={{ position: 'absolute', top: -10, left: -8, width: 56, opacity: .12, transform: 'rotate(-20deg)' }} />
        <img src="/icon-leaf.png" alt="" style={{ position: 'absolute', top: 8, right: 12, width: 40, opacity: .08, transform: 'rotate(30deg)' }} />
        <img src="/icon-leaf.png" alt="" style={{ position: 'absolute', bottom: -6, right: -10, width: 48, opacity: .08, transform: 'rotate(10deg)' }} />

        {/* 无人岛插画 */}
        <div className="anim-float-slow" style={{ margin: '0 auto 12px' }}>
          <NIcon name="miles" size={80} />
        </div>

        {/* 飘带标题 */}
        <div style={{
          fontSize: '1.7rem', display: 'flex', justifyContent: 'center',
          margin: '0 0 24px',
        }}>
          <span className="ac-ribbon">
            <span className="ac-ribbon-back ac-ribbon-back-l"></span>
            <span className="ac-ribbon-back ac-ribbon-back-r"></span>
            <span className="ac-ribbon-fold ac-ribbon-fold-l"></span>
            <span className="ac-ribbon-fold ac-ribbon-fold-r"></span>
            <span className="ac-ribbon-front"></span>
            <span className="ac-ribbon-text">Animal Crossing Ti</span>
          </span>
        </div>
        <p style={{ fontSize: '.92rem', color: 'var(--text-2)', marginBottom: 24 }}>
          找到与你灵魂共鸣的岛民伙伴
        </p>

        {/* Nook 风格标签 */}
        <div style={{
          display: 'inline-flex', gap: 6, alignItems: 'center',
          background: 'var(--accent-light)', color: '#92400e',
          padding: '5px 16px', borderRadius: 99,
          fontSize: '.75rem', fontWeight: 700, marginBottom: 20,
        }}>
          <NIcon name="miles" size={14} /> Nook Inc. 人格分析券
        </div>

        {/* 三列数据 */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: 28,
          marginBottom: 24, fontSize: '.82rem', color: 'var(--text-2)',
        }}>
          {[
            { icon: 'diy', label: '20 题', sub: '六维人格画像' },
            { icon: 'camera', label: '约 4 分钟', sub: '悠闲作答' },
            { icon: 'critterpedia', label: '413 只岛民', sub: '35 个物种' },
          ].map(d => (
            <div key={d.icon} style={{ textAlign: 'center' }}>
              <div style={{ marginBottom: 4 }}><NIcon name={d.icon} size={28} /></div>
              <div style={{ fontWeight: 700, color: 'var(--text)' }}>{d.label}</div>
              <div style={{ fontSize: '.7rem', color: 'var(--text-3)' }}>{d.sub}</div>
            </div>
          ))}
        </div>

        {/* 开始按钮 */}
        <button className="ac-btn ac-btn-primary ac-btn-block ac-btn-lg" onClick={onStart}
          style={{ fontSize: '1.15rem', marginBottom: 12 }}>
          <NIcon name="miles" size={20} style={{ filter: 'brightness(10)' }} /> 出发！前往无人岛
        </button>
      </div>
    </div>
  );
}
