import { useMemo, useState } from 'react';
import type { Villager } from '../data/villagers';
import { getMatchTier } from '../utils/scoring';
import { NPCS, type NpcEntry } from '../data/npcs';
import type { MatchMode } from '../hooks/useQuiz';
import { PERSONALITIES } from '../utils/personality';
import ModalWrapper from '../components/ModalWrapper';
import Typewriter from '../components/Typewriter';
import NIcon from '../components/NIcon';
import WeddingSouvenir from '../components/WeddingSouvenir';

interface TwinInfo { villager: Villager; percent: number }

interface ResultScreenProps {
  villager: Villager;
  matchPercent: number;
  matchMode: MatchMode;
  personality: string;
  neighbors: { villager: Villager; percent: number }[];
  hasTwins: boolean;
  twinPair?: TwinInfo[];
  onSwitchMode: (mode: MatchMode) => void;
  onRestart: () => void;
}

const PERSONALITY_ZH: Record<string, string> = {
  lazy: '悠闲', jock: '运动', cranky: '暴躁', smug: '自恋',
  peppy: '元气', normal: '普通', snooty: '成熟', sisterly: '大姐姐',
};

function TwinCompare({ twins, onClose }: { twins: TwinInfo[]; onClose: () => void }) {
  const label = twins.length === 3 ? '三胞胎' : '双胞胎';
  return (
    <ModalWrapper onClose={onClose} maxWidth={twins.length === 3 ? 520 : 420}>
      <p style={{ textAlign: 'center', fontSize: '.78rem', fontWeight: 700, color: '#92400e', marginBottom: 14 }}>
        👥 灵魂{label} — 六维完全相同
      </p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 14 }}>
        {twins.map(t => (
          <div key={t.villager.id} style={{ flex: 1, textAlign: 'center' }}>
            <img src={`/photos/${t.villager.id}.png`} alt={t.villager.nameZh}
              style={{ maxWidth: 100, maxHeight: 120, objectFit: 'contain', margin: '0 auto 4px', display: 'block' }}
              onError={(e) => { (e.target as HTMLImageElement).src = `/icons/${t.villager.id}.png`; }} />
            <div style={{ fontSize: '.9rem', fontWeight: 900, color: 'var(--text)' }}>{t.villager.nameZh}</div>
            <div style={{ fontSize: '.7rem', color: 'var(--text-2)' }}>
              {t.villager.speciesZh} · {t.villager.gender === 'male' ? '男性' : '女性'}
            </div>
            <div style={{ fontSize: '.65rem', color: 'var(--text-3)' }}>🎂 {t.villager.birthday}</div>
          </div>
        ))}
      </div>
      <p style={{ textAlign: 'center', fontSize: '.7rem', color: 'var(--text-3)' }}>
        这{twins.length}只岛民在六维上完全相同，只有名字和生日不同
      </p>
    </ModalWrapper>
  );
}

function VillagerProfile({ v, onClose }: { v: Villager; onClose: () => void }) {
  return (
    <ModalWrapper onClose={onClose} maxWidth={380}>
      <div style={{ textAlign: 'center' }}>
        <img src={`/photos/${v.id}.png`} alt={v.nameZh}
          style={{ maxWidth: 140, maxHeight: 160, objectFit: 'contain', margin: '0 auto 8px', display: 'block' }}
          onError={(e) => { (e.target as HTMLImageElement).src = `/icons/${v.id}.png`; }} />
        <h3 style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--text)', marginBottom: 4 }}>
          {v.nameZh}
        </h3>
        <p style={{ fontSize: '.78rem', color: 'var(--text-2)', marginBottom: 2 }}>
          {v.speciesZh} · {PERSONALITY_ZH[v.personality] || v.personality} · {v.gender === 'male' ? '男性' : '女性'}
        </p>
        <p style={{ fontSize: '.7rem', color: 'var(--text-3)', marginBottom: 14 }}>🎂 {v.birthday}</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          {[
            ['chat', '性格', PERSONALITY_ZH[v.personality] || v.personality],
            ['diy', '爱好', v.hobbyZh],
            ['design', '风格', v.styleZh.join('·')],
            ['camera', '色彩', v.colorZh.join('·')],
            ['variant', '气质', v.subtypeZh],
            ['critterpedia', '物种', v.speciesZh],
          ].map(([icon, label, value]) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', gap: 4,
              padding: '4px 8px', background: 'var(--card-bg)',
              borderRadius: 8, fontSize: '.72rem',
              border: '1px solid var(--card-border)',
            }}>
              <NIcon name={icon} size={14} />
              <span style={{ color: 'var(--text-3)' }}>{label}</span>
              <span style={{ fontWeight: 600, color: 'var(--text)', marginLeft: 'auto' }}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </ModalWrapper>
  );
}

function NpcProfile({ npc, onClose }: { npc: NpcEntry; onClose: () => void }) {
  return (
    <ModalWrapper onClose={onClose} maxWidth={340}>
      <div style={{ textAlign: 'center' }}>
        <img src={npc.photo} alt={npc.nameZh}
          style={{ maxWidth: 160, maxHeight: 180, objectFit: 'contain', margin: '0 auto 10px', display: 'block' }}
          onError={(e) => { (e.target as HTMLImageElement).src = npc.icon; }} />
        <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--text)', marginBottom: 6 }}>
          {npc.nameZh}
        </h3>
        <p style={{ fontSize: '.82rem', color: 'var(--text-2)' }}>
          {(npc.gender === '♂' ? '男性' : npc.gender === '♀' ? '女性' : '') + ' · '}🏝️ 特殊角色{npc.birthday && npc.birthday !== '?' ? ' · 🎂 ' + npc.birthday : ''}
        </p>
      </div>
    </ModalWrapper>
  );
}

export default function ResultScreen({
  villager, matchPercent, matchMode, personality, neighbors, hasTwins, twinPair, onSwitchMode, onRestart,
}: ResultScreenProps) {
  const tier = getMatchTier(matchPercent);
  const now = new Date();
  const dateStr = `${String(now.getFullYear()).slice(2)}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')}`;
  const randomNpc = useMemo(() => NPCS[Math.floor(Math.random() * NPCS.length)], []);
  const [detailVillager, setDetailVillager] = useState<Villager | null>(null);
  const [detailNpc, setDetailNpc] = useState<NpcEntry | null>(null);
  const [showTwinCompare, setShowTwinCompare] = useState(false);
  const [showSouvenir, setShowSouvenir] = useState(false);

  const pInfo = PERSONALITIES[personality] || PERSONALITIES.normal;

  const handleShare = async () => {
    const modeLabel = matchMode === 1 ? '性格匹配' : '全岛匹配';
    const emojiBar = ['🌟','💫','🏝️','👋','🍃'][matchPercent >= 85 ? 0 : matchPercent >= 65 ? 1 : matchPercent >= 50 ? 2 : matchPercent >= 35 ? 3 : 4];
    const twinText = hasTwins && twinPair
      ? twinPair.filter(t => t.villager.id !== villager.id).map(t => `👥 ${t.villager.nameZh}（${t.villager.speciesZh}）`).join('\n')
      : '';
    const text = [
      `🏝️ Animal Crossing Ti · 人格测试`,
      ``,
      `🧠 我的性格类型：${pInfo.nameZh} ${pInfo.emoji}`,
      `${emojiBar} 匹配到的岛民：${villager.nameZh}`,
      `🐾 物种：${villager.speciesZh}`,
      `🧠 性格：${pInfo.nameZh} ${pInfo.emoji}`,
      `🎯 爱好：${villager.hobbyZh} ｜ 风格：${villager.styleZh.join('·')}`,
      `🎂 生日：${villager.birthday}`,
      ``,
      twinText ? `🌠 ${hasTwins && twinPair && twinPair.length === 3 ? '三胞胎' : '双胞胎'}伙伴：\n${twinText}` : '',
      twinText ? '' : '',
      `📊 契合度：${matchPercent}% · ${tier}`,
      `🔍 模式：${modeLabel}`,
      ``,
      `${villager.speciesZh} · ${villager.nameZh}`,
      `喜欢${villager.hobbyZh}，穿${villager.styleZh.join('和')}风格的衣服，最爱${villager.colorZh.join('和')}色调。`,
      `TA 在茫茫 413 只岛民中等待着与你相遇。`,
      ``,
      `你也来测测属于你的动森岛民吧！`,
      `👉 https://animal-crossing-ti.pages.dev`,
    ].filter(Boolean).join('\n');
    try { await navigator.clipboard.writeText(text); alert('✅ 已复制！分享给你的朋友吧～'); } catch { /* */ }
  };

  return (
    <div className="ac-screen anim-fade-in">
      <div className="ac-card ac-card-organic" style={{ maxWidth: 480, width: '100%', padding: '24px 20px' }}>

        {/* 护照头部 */}
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '.62rem', color: 'var(--text-3)', letterSpacing: '.08em', marginBottom: 6 }}>
            NOOK INC. · {matchMode === 1 ? '性格匹配' : '全岛匹配'} · {dateStr}
          </p>

          <div className="anim-float" style={{
            width: 180, height: 200, margin: '0 auto 6px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <img src={`/photos/${villager.id}.png`} alt={villager.nameZh}
              style={{ maxWidth: 180, maxHeight: 200, objectFit: 'contain', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,.12))' }}
              onError={(e) => { (e.target as HTMLImageElement).src = `/icons/${villager.id}.png`; }} />
          </div>

          {/* 双胞胎/三胞胎展示 */}
          {hasTwins && twinPair && twinPair.length >= 2 && (
            <div style={{
              display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 8,
              padding: '8px 12px', background: 'var(--accent-light)', borderRadius: 12,
              cursor: 'pointer', transition: 'all .2s',
            }} onClick={() => setShowTwinCompare(true)}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,.1)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; }}>
              {twinPair.map(t => (
                <div key={t.villager.id} style={{ textAlign: 'center' }}>
                  <img src={`/icons/${t.villager.id}.png`} alt={t.villager.nameZh}
                    style={{ width: 36, height: 36, objectFit: 'contain', display: 'block', margin: '0 auto 2px' }} />
                  <div style={{ fontSize: '.72rem', fontWeight: 800, color: 'var(--text)' }}>{t.villager.nameZh}</div>
                </div>
              ))}
              <div style={{ alignSelf: 'center', fontSize: '.62rem', color: '#92400e' }}>
                👥<br/>{twinPair.length === 3 ? '三胞胎' : '双胞胎'}
              </div>
            </div>
          )}

          {!hasTwins && (
            <h2 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--text)', marginBottom: 2 }}>
              {villager.nameZh}
            </h2>
          )}
          <p style={{ fontSize: '.78rem', color: 'var(--text-2)', marginBottom: 4 }}>
            {villager.speciesZh} · {PERSONALITY_ZH[personality] || personality} · {villager.gender === 'male' ? '男性' : '女性'}
          </p>
          <p style={{ fontSize: '.7rem', color: 'var(--text-3)' }}>🎂 {villager.birthday}</p>
        </div>

        <hr className="ac-divider" />

        {/* 匹配度 */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: 8 }}>
          <div style={{
            width: 76, height: 76, borderRadius: '50%', border: '4px solid var(--primary)',
            background: `conic-gradient(var(--primary) ${matchPercent * 3.6}deg, var(--card-border) 0)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{
              width: 56, height: 56, borderRadius: '50%', background: 'var(--card-bg)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.1rem', fontWeight: 900, color: 'var(--text)',
            }}>{matchPercent}%</span>
          </div>
          <div>
            <div style={{ fontSize: '.9rem', fontWeight: 700, color: 'var(--primary)' }}>{tier}</div>
            <div style={{ fontSize: '.72rem', color: 'var(--text-3)', marginTop: 2 }}>
              {matchMode === 1 ? '同性格匹配' : '全岛匹配'}
            </div>
          </div>
        </div>

        <hr className="ac-divider" />

        {/* 性格解读 */}
        {(() => {
          const info = PERSONALITIES[personality];
          if (!info) return null;
          return (
            <div style={{
              padding: '14px 16px', background: 'var(--card-bg)',
              borderRadius: 14, border: '1px solid var(--card-border)',
              fontSize: '.78rem', color: 'var(--text-2)', lineHeight: 1.7,
              marginBottom: 16,
            }}>
              <p style={{ fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
                {info.emoji} 你的性格类型：{info.nameZh}
              </p>
              <p>{info.description}</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
                {info.traits.map(t => (
                  <span key={t} style={{
                    padding: '2px 10px', borderRadius: 99, fontSize: '.68rem', fontWeight: 600,
                    background: info.color + '20', color: info.color,
                  }}>{t}</span>
                ))}
              </div>
              <p style={{ marginTop: 8 }}>
                {matchMode === 1 ? (
                  <>与你最契合的岛民 <strong style={{color:'var(--text)'}}>{villager.nameZh}</strong>（{villager.speciesZh}），TA同样热爱<strong style={{color:'var(--text)'}}>{villager.hobbyZh}</strong>、喜欢<strong style={{color:'var(--text)'}}>{villager.styleZh.join('和')}</strong>风格。</>
                ) : (
                  <>在全岛 413 只岛民中，<strong style={{color:'var(--text)'}}>{villager.nameZh}</strong> 与你的六维画像最为契合——你们在爱好、风格、色彩、气质和物种偏好上产生了跨越性格界限的共鸣。</>
                )}
              </p>
            </div>
          );
        })()}

        {/* 岛民官方属性 */}
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 12 }}>
          <NIcon name="map" size={16} /> <span style={{ fontSize: '.75rem', fontWeight: 700, color: 'var(--text-2)' }}>岛民档案</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            ['chat', '性格', PERSONALITY_ZH[villager.personality] || villager.personality],
            ['diy', '爱好', villager.hobbyZh],
            ['design', '风格', villager.styleZh.join('·')],
            ['camera', '色彩', villager.colorZh.join('·')],
            ['variant', '气质', villager.subtypeZh],
            ['critterpedia', '物种', villager.speciesZh],
          ].map(([icon, label, value]) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '6px 10px', background: 'var(--card-bg)',
              borderRadius: 10, fontSize: '.75rem',
              border: '1px solid var(--card-border)',
            }}>
              <NIcon name={icon} size={14} />
              <span style={{ color: 'var(--text-3)' }}>{label}</span>
              <span style={{ fontWeight: 600, color: 'var(--text)', marginLeft: 'auto' }}>{value}</span>
            </div>
          ))}
        </div>

        <hr className="ac-divider" />

        {/* 关联岛民 */}
        {neighbors.length > 0 && (
          <>
            <p style={{ fontSize: '.75rem', fontWeight: 700, color: 'var(--text-2)', textAlign: 'center', marginBottom: 10 }}>
              🏘️ 相似的其他岛民
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 12 }}>
              {neighbors.map(n => (
                <div key={n.villager.id} style={{
                  background: 'var(--bg)', borderRadius: 12, padding: '10px 6px',
                  textAlign: 'center', border: '1px solid var(--card-border)',
                  cursor: 'pointer', transition: 'all .2s',
                }} onClick={() => setDetailVillager(n.villager)}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(20,184,166,.12)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--card-border)'; e.currentTarget.style.boxShadow = 'none'; }}>
                  <img src={`/icons/${n.villager.id}.png`} alt={n.villager.nameZh}
                    style={{ width: 44, height: 44, objectFit: 'contain', margin: '0 auto 2px', display: 'block' }} />
                  <div style={{ fontSize: '.7rem', fontWeight: 700, color: 'var(--text)' }}>{n.villager.nameZh}</div>
                  <div style={{ fontSize: '.6rem', color: 'var(--text-3)' }}>{n.villager.speciesZh}</div>
                  <div style={{ fontSize: '.68rem', fontWeight: 700, color: 'var(--primary)' }}>{n.percent}%</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* 模式切换 */}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 12 }}>
          <button
            className={`ac-btn ${matchMode === 1 ? 'ac-btn-primary' : 'ac-btn-ghost'}`}
            style={{ fontSize: '.82rem' }}
            onClick={() => onSwitchMode(1)}
          >
            <span style={{display:'inline-flex',alignItems:'center',gap:4}}><NIcon name="map" size={14} /> 同性格匹配</span>
          </button>
          <button
            className={`ac-btn ${matchMode === 2 ? 'ac-btn-primary' : 'ac-btn-ghost'}`}
            style={{ fontSize: '.82rem' }}
            onClick={() => onSwitchMode(2)}
          >
            <span style={{display:'inline-flex',alignItems:'center',gap:4}}><NIcon name="miles" size={14} /> 全岛匹配</span>
          </button>
        </div>

        {/* NPC 彩蛋 — 虚线边框手工感 */}
        <div style={{
          padding: '10px 14px', background: 'var(--card-bg)',
          borderRadius: '22px 18px 24px 20px/20px 24px 18px 22px',
          border: '2px dashed var(--card-border)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 10, transition: 'all .2s',
        }} onClick={() => setDetailNpc(randomNpc)}>
          <img src={randomNpc.icon} alt={randomNpc.nameZh}
            style={{ width: 40, height: 40, objectFit: 'contain', borderRadius: '50%', background: '#fff' }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '.7rem', fontWeight: 700, color: '#92400e' }}>🎫 今日无人岛上遇到了…</div>
            <div style={{ fontSize: '.85rem', fontWeight: 800, color: 'var(--text)' }}>
              <Typewriter text={randomNpc.nameZh} speed={120} />
            </div>
          </div>
        </div>

        {/* 操作 */}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 14 }}>
          <button className="ac-btn ac-btn-primary" onClick={handleShare}><span style={{display:'inline-flex',alignItems:'center',gap:4}}><NIcon name="diy" size={14} /> 分享结果</span></button>
          <button className="ac-btn ac-btn-leaf" onClick={() => setShowSouvenir(true)}><span style={{display:'inline-flex',alignItems:'center',gap:4}}><NIcon name="miles" size={14} style={{filter:'brightness(10)'}} /> 婚礼请柬</span></button>
          <button className="ac-btn ac-btn-ghost" onClick={onRestart}><span style={{display:'inline-flex',alignItems:'center',gap:4}}><NIcon name="variant" size={14} /> 再测一次</span></button>
        </div>
      </div>

      {/* 档案弹窗 */}
      {detailVillager && <VillagerProfile v={detailVillager} onClose={() => setDetailVillager(null)} />}
      {detailNpc && <NpcProfile npc={detailNpc} onClose={() => setDetailNpc(null)} />}
      {showTwinCompare && twinPair && <TwinCompare twins={twinPair} onClose={() => setShowTwinCompare(false)} />}
      <WeddingSouvenir
        open={showSouvenir}
        onClose={() => setShowSouvenir(false)}
      />
    </div>
  );
}
