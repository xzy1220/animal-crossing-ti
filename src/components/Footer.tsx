/** 动森风格页脚 — sea（海浪）/ tree（树影） */
export default function Footer({ type }: { type: 'sea' | 'tree' }) {
  const src = type === 'sea' ? '/footer-sea.svg' : '/footer-tree.webp';
  return (
    <div style={{
      width: '100%', height: type === 'sea' ? 80 : 120,
      background: `url(${src}) center/contain no-repeat`,
      opacity: .55,
    }} />
  );
}
