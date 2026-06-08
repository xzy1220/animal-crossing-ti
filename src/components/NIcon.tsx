/** NookPhone 原生图标（16x16 inline） */
const ICONS: Record<string, string> = {
  camera: '/icon-camera.svg',
  chat: '/icon-chat.svg',
  critterpedia: '/icon-critterpedia.svg',
  design: '/icon-design.svg',
  diy: '/icon-diy.svg',
  helicopter: '/icon-helicopter.svg',
  map: '/icon-map.svg',
  miles: '/icon-miles.svg',
  shopping: '/icon-shopping.svg',
  variant: '/icon-variant.svg',
  leaf: '/icon-leaf.png',
};

interface NIconProps { name: string; size?: number; style?: React.CSSProperties }

export default function NIcon({ name, size = 16, style }: NIconProps) {
  const src = ICONS[name] || '';
  if (!src) return null;
  return <img src={src} alt="" style={{ width: size, height: size, verticalAlign: 'middle', flexShrink: 0, ...style }} />;
}
