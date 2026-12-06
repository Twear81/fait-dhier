import React from 'react';
import {useTime} from '../time';
import {PAL, col, PalKey} from '../palette';
import {useTheme} from '../theme/ThemeConfig';
import {clamp, easeOut, rnd, SCALE} from '../pixel/draw';
import {
  FLAG_LEGEND, FLAG_WAVE, HOURGLASS, HOURGLASS_LEGEND, PLAY, PLAY_LEGEND,
} from '../sprites/props';
import type {ActorSpec, CaptionChunk} from '../types';
import {actorPos, RIG_H} from '../scenes/actors';
import {PixelBox, PixelSprite} from './PixelParts';
import {FACT_DUR, FLY_DUR, POP_DUR} from '../timing';
import {isWeak} from '../captions';
import {BANNER, BANNER_CY, CANVAS, CONTENT_W, CX, labelText, MARGIN, outline, text, U, ZONE} from '../typography';

/** absolute frame / seconds (UI specs are in absolute seconds, even inside a <Timed> Sequence) */
export const useSec = useTime;

const snap = (v: number, step = U) => Math.round(v / step) * step;
/** stepped pop-in scale (keeps edges chunky) */
export const popScale = (t: number) => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return [0.5, 0.8, 1.1, 1.05, 1][Math.min(4, Math.floor(t * 5))];
};

/** Panel centred in the content column. */
const Panel: React.FC<{y: number; h: number; fill?: PalKey; border?: PalKey; w?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({
  y, h, fill = 'ink', border, w = CONTENT_W, children, style,
}) => {
  const th = useTheme();
  return (
    <PixelBox x={CX - w / 2} y={y} w={w} h={h} fill={fill} border={border ?? th.accent} style={style} flat={th.frameStyle === 'flat'}>
      {children}
    </PixelBox>
  );
};

/* ---------------- HUD (two mirrored boxes + hourglass watermark) ---------------- */
const HUD_W = 368;
export const Hud: React.FC<{level: string; total: number; count: number; lastIncrement: number; showFrom: number}> = ({
  level, total, count, lastIncrement, showFrom,
}) => {
  const th = useTheme();
  const A = th.accent;
  const {sec} = useSec();
  const inT = clamp((sec - showFrom) / 0.3);
  const pop = sec - lastIncrement;
  const scale = pop >= 0 && pop < 0.4 ? [1.3, 1.2, 1.1, 1.0][Math.min(3, Math.floor(pop / 0.1))] : 1;
  const dy = snap((1 - easeOut(inT)) * -120);
  const y = ZONE.hud.y + dy;
  const h = ZONE.hud.h;
  return (
    <>
      <PixelBox x={MARGIN} y={y} w={HUD_W} h={h} fill="ink" border={th.frame} shadow={false}>
        <div style={{position: 'absolute', left: 24, top: 16}}>
          <PixelSprite rows={th.world.icon.rows} legend={th.world.icon.legend} scale={8} outline={false} />
        </div>
        <div style={{...text(40, 'cream'), position: 'absolute', left: 104, top: 28}}>{level.toUpperCase()}</div>
      </PixelBox>
      <PixelBox
        x={CANVAS.w - MARGIN - HUD_W}
        y={y}
        w={HUD_W}
        h={h}
        fill="ink"
        border={pop >= 0 && pop < 0.5 ? A : th.frame}
        shadow={false}
        style={{transform: `scale(${scale})`, transformOrigin: 'center'}}
      >
        <div style={{position: 'absolute', left: 24, top: 12}}>
          <PixelSprite rows={HOURGLASS} legend={HOURGLASS_LEGEND} scale={8} outline={false} />
        </div>
        <div style={{...text(56, 'cream'), position: 'absolute', right: 32, top: 20}}>
          <span style={{color: PAL[A]}}>{count}</span>/{total}
        </div>
      </PixelBox>
    </>
  );
};

/* ---------------- PRESS START flash (0.3 s) ---------------- */
/** the PRESS START band sits in the action zone */
const PRESS_Y = ZONE.action.y + 45 * U;
export const PressFlash: React.FC<{at: number; dur: number}> = ({at, dur}) => {
  const th = useTheme();
  const A = th.accent;
  const {sec, f} = useSec();
  const t = sec - at;
  if (t < 0 || t > dur) return null;
  const white = t < 0.07;
  return (
    <>
      {white && <div style={{position: 'absolute', inset: 0, background: PAL.cream}} />}
      <div
        style={{
          position: 'absolute', left: 0, width: CANVAS.w, top: PRESS_Y, height: 15 * U, background: PAL.ink,
          display: 'flex', justifyContent: 'center', alignItems: 'center', opacity: f % 4 < 3 ? 1 : 0.0,
          boxShadow: `0 -${U}px 0 0 ${PAL[A]}, 0 ${U}px 0 0 ${PAL[A]}`,
        }}
      >
        <PixelSprite rows={PLAY} legend={PLAY_LEGEND} scale={U} outline={false} style={{marginRight: 32}} />
        <div style={{...text(88, A)}}>PRESS START</div>
      </div>
    </>
  );
};

/* ---------------- Level card (banner zone) ---------------- */
export const LevelCard: React.FC<{at: number; dur: number; world?: string; title: string}> = ({at, dur, world, title}) => {
  const th = useTheme();
  const A = th.accent;
  const {sec} = useSec();
  const t = sec - at;
  if (t < 0 || t > dur) return null;
  const inP = easeOut(clamp(t / 0.35));
  const outP = easeOut(clamp((t - (dur - 0.3)) / 0.3));
  const dy = snap(-320 * (1 - inP) - 320 * outP);
  const y = ZONE.banner.y + U + dy;
  return (
    <Panel y={y} h={ZONE.banner.h - 2 * U} fill={th.levelCard.fill} border="ink">
      <div style={{position: 'absolute', left: 0, top: 0, width: CONTENT_W, height: 64, background: PAL[th.levelCard.head]}} />
      <div style={{position: 'absolute', left: 24, top: 8}}>
        <PixelSprite rows={th.world.icon.rows} legend={th.world.icon.legend} scale={6} outline={false} />
      </div>
      <div style={{...labelText(32, 'cream'), position: 'absolute', left: 96, top: 16}}>{world ?? `MONDE ${th.world.number} · ${th.world.label.toUpperCase()}`}</div>
      <div style={{...text(112, 'cream'), position: 'absolute', width: CONTENT_W, textAlign: 'center', top: 80, textShadow: `${U}px ${U}px 0 ${PAL[th.levelCard.shadow]}`}}>{title}</div>
      <div style={{position: 'absolute', left: 0, bottom: 0, width: CONTENT_W, height: U, background: PAL[A]}} />
    </Panel>
  );
};

/* ---------------- FAIT DÉBLOQUÉ (banner zone) ---------------- */
const Sparkle: React.FC<{x: number; y: number; size: number; color: PalKey}> = ({x, y, size, color}) => (
  <div style={{position: 'absolute', left: snap(x), top: snap(y)}}>
    <div style={{position: 'absolute', left: 0, top: -size, width: size, height: size * 3, background: PAL[color]}} />
    <div style={{position: 'absolute', left: -size, top: 0, width: size * 3, height: size, background: PAL[color]}} />
  </div>
);

export const FactUnlocked: React.FC<{at: number; label: string; dur?: number}> = ({at, label, dur = FACT_DUR}) => {
  const th = useTheme();
  const A = th.accent;
  const {sec} = useSec();
  const t = sec - at;
  if (t < 0 || t > dur) return null;
  const outT = clamp((t - (dur - 0.25)) / 0.25);
  const sc = outT > 0 ? 1 - outT * 0.6 : popScale(t / POP_DUR);
  const {y, h} = BANNER;
  const sparks = Array.from({length: 14}, (_, i) => {
    const start = rnd(i + 11) * 0.5;
    const life = (t - start) / 0.8;
    if (life < 0 || life > 1) return null;
    const side = i % 2; // above / below, kept inside the banner zone margins
    const bx = MARGIN + 16 + rnd(i + 50) * (CONTENT_W - 32);
    const by = side === 0 ? y - 24 : y + h + 16;
    const big = life > 0.2 && life < 0.7;
    return (
      <Sparkle key={i} x={bx + (rnd(i + 70) - 0.5) * 40 * life} y={by + (side === 0 ? -1 : 1) * 24 * life} size={big ? 8 : 8}
        color={([A, 'accentLight', 'cream', A] as const)[i % 4]} />
    );
  });
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: CANVAS.w, height: CANVAS.h, transform: `scale(${sc})`, transformOrigin: `${CX}px ${y + h / 2}px`}}>
        <Panel y={y} h={h} fill="ink" border="accent">
          <div style={{position: 'absolute', left: 0, width: CONTENT_W, top: 20, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24}}>
            <PixelSprite rows={HOURGLASS} legend={HOURGLASS_LEGEND} scale={6} />
            <div style={{...text(64, A), textShadow: `${U}px ${U}px 0 ${PAL.r3}`}}>FAIT DÉBLOQUÉ !</div>
          </div>
          <div style={{position: 'absolute', left: 0, width: CONTENT_W, top: 104, textAlign: 'center', ...text(88, 'cream')}}>{label}</div>
        </Panel>
      </div>
      {sparks}
    </>
  );
};

/* ---------------- Checkpoint (banner zone) ---------------- */
const ClockSprite: React.FC<{angleSteps: number}> = ({angleSteps}) => {
  const th = useTheme();
  const A = th.accent;
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, 13, 13);
    const R = 5.5;
    ctx.fillStyle = PAL.cream;
    for (let a = 0; a < 48; a++) {
      const t = (a / 48) * Math.PI * 2;
      ctx.fillRect(Math.round(6 + Math.cos(t) * R), Math.round(6 + Math.sin(t) * R), 1, 1);
    }
    ctx.fillStyle = PAL[A];
    const th = -Math.PI / 2 - (angleSteps / 12) * Math.PI * 2;
    for (let i = 0; i <= 4; i++) ctx.fillRect(Math.round(6 + Math.cos(th) * i), Math.round(6 + Math.sin(th) * i), 1, 1);
    ctx.fillStyle = PAL.cream;
    for (let i = 0; i <= 3; i++) ctx.fillRect(6, 6 - i, 1, 1);
  });
  return <canvas ref={ref} width={13} height={13} style={{width: 104, height: 104, imageRendering: 'pixelated'}} />;
};

export const Checkpoint: React.FC<{at: number; dur: number; label: string; clock?: boolean}> = ({at, dur, label, clock}) => {
  const th = useTheme();
  const A = th.accent;
  const {sec, f} = useSec();
  const t = sec - at;
  if (t < 0 || t > dur) return null;
  const inP = easeOut(clamp(t / POP_DUR));
  const outP = easeOut(clamp((t - (dur - 0.3)) / 0.3));
  const dx = snap(-1200 * (1 - inP) + 1200 * outP);
  return (
    <div style={{position: 'absolute', left: dx, top: 0, width: CANVAS.w, height: CANVAS.h}}>
      <Panel y={BANNER.y} h={BANNER.h} fill="ink" border="cream">
        <div style={{position: 'absolute', left: 48, top: 40}}>
          {clock ? <ClockSprite angleSteps={Math.floor(t * 12)} /> : <PixelSprite rows={FLAG_WAVE(Math.floor(f / 6))} legend={FLAG_LEGEND} scale={8} style={{marginTop: -16}} />}
        </div>
        <div style={{...labelText(32, A), position: 'absolute', left: 200, top: 32}}>CHECKPOINT</div>
        <div style={{...text(104, 'cream'), position: 'absolute', left: 200, top: 76}}>{label}</div>
      </Panel>
    </div>
  );
};

/* ---------------- Choice (banner zone) ---------------- */
export const choiceHoverAt = (sec: number, at: number, revealAt: number, n: number, correct: number) =>
  sec >= revealAt ? correct : Math.floor((sec - at) * 2.2) % n;

export const Choice: React.FC<{at: number; dur: number; options: string[]; correct: number; revealAt: number}> = ({
  at, dur, options, correct, revealAt,
}) => {
  const th = useTheme();
  const A = th.accent;
  const {sec, f} = useSec();
  const t = sec - at;
  if (t < 0 || t > dur) return null;
  const outT = clamp((t - (dur - 0.25)) / 0.25);
  const sc = outT > 0 ? 1 - outT * 0.5 : popScale(t / POP_DUR);
  const revealed = sec >= revealAt;
  const hover = choiceHoverAt(sec, at, revealAt, options.length, correct);
  const bw = (CONTENT_W - 24) / 2;
  const y = ZONE.banner.y + 3 * U;
  const h = ZONE.banner.h - 7 * U;
  return (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${sc})`, transformOrigin: `${CX}px ${y + h / 2}px`}}>
      {options.map((o, i) => {
        const isCorrect = revealed && i === correct;
        const flashOn = isCorrect && Math.floor((sec - revealAt) * 6) % 2 === 0;
        const dim = revealed && i !== correct;
        return (
          <PixelBox key={i} x={MARGIN + i * (bw + 24)} y={y} w={bw} h={h} fill={flashOn ? A : 'ink'}
            border={isCorrect ? A : hover === i ? 'cream' : th.frame} style={{opacity: dim ? 0.5 : 1}}>
            <div style={{...labelText(28, flashOn ? 'ink' : 'sky2'), position: 'absolute', left: 0, width: bw, textAlign: 'center', top: 20}}>{i === 0 ? 'CHOIX A' : 'CHOIX B'}</div>
            <div style={{...text(80, flashOn ? 'ink' : 'cream'), position: 'absolute', left: 0, width: bw, textAlign: 'center', top: 72}}>{o}</div>
            {hover === i && f % 12 < 8 && (
              <div style={{position: 'absolute', left: 16, top: 72}}>
                <PixelSprite rows={PLAY} legend={{X: flashOn ? 'ink' : A}} scale={8} outline={false} />
              </div>
            )}
          </PixelBox>
        );
      })}
    </div>
  );
};

/* ---------------- Keyword (banner zone) ---------------- */
export const Keyword: React.FC<{at: number; dur: number; text: string}> = ({at, dur, text: word}) => {
  const th = useTheme();
  const A = th.accent;
  const {sec} = useSec();
  const t = sec - at;
  if (t < 0 || t > dur) return null;
  const inP = clamp(t / POP_DUR);
  const lines = word.split('\n');
  const size = lines.length > 1 ? 104 : 136;
  const tilt = (1 - easeOut(inP)) * -8;
  const outT = clamp((t - (dur - 0.2)) / 0.2);
  const op = outT > 0 ? 1 - Math.floor(outT * 3) / 3 : 1;
  return (
    <div
      style={{
        position: 'absolute', left: MARGIN, width: CONTENT_W, top: ZONE.banner.y, height: ZONE.banner.h, display: 'flex',
        flexDirection: 'column', justifyContent: 'center', alignItems: 'center', transform: `scale(${popScale(inP)}) rotate(${tilt}deg)`, opacity: op,
      }}
    >
      {lines.map((l, i) => (
        <div key={i} style={{...text(size, A), lineHeight: 0.95, textShadow: `${outline('ink')},0 ${U * 2}px 0 ${PAL.ink}`}}>{l}</div>
      ))}
    </div>
  );
};

/* ---------------- Caption (karaoke: whole chunk visible, spoken words lit, current word underlined) ---------------- */
export const Caption: React.FC<{chunks: CaptionChunk[]}> = ({chunks}) => {
  const th = useTheme();
  const A = th.accent;
  const {sec} = useSec();
  const idx = chunks.findIndex((k, i) => sec >= k.start - 0.12 && sec < Math.min(k.end + 0.3, chunks[i + 1] ? chunks[i + 1].start - 0.12 : 1e9));
  if (idx < 0) return null;
  const c = chunks[idx];
  const words = c.words;
  const hl = new Set((c.hl ?? []).map((h) => h.toLowerCase()));
  const clean = (w: string) => w.toLowerCase().replace(/[.,:;?!…«»\u00a0]/g, '');
  // current word = last word whose start has passed
  let cur = -1;
  words.forEach((w, i) => {
    if (sec >= w.start - 0.02) cur = i;
  });
  const done = sec > c.end + 0.05;
  return (
    <div style={{position: 'absolute', left: MARGIN, width: CONTENT_W, top: ZONE.caption.y, height: ZONE.caption.h, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
      <div
        style={{
          position: 'relative', maxWidth: CONTENT_W - 2 * U, background: PAL.ink, padding: '24px 40px 28px', textAlign: 'center',
          boxShadow: `${-U}px 0 0 0 ${PAL.ink}, ${U}px 0 0 0 ${PAL.ink}, 0 ${-U}px 0 0 ${PAL.ink}, 0 ${U}px 0 0 ${PAL.ink}`,
        }}
      >
        <div style={{...text(72, 'cream'), whiteSpace: 'normal', lineHeight: 1.02, textWrap: 'balance' as React.CSSProperties['textWrap']}}>
          {words.map((w, i) => {
            const spoken = i <= cur;
            const isCur = i === cur && !done;
            // short and function words stick to the next one, the last word sticks to the previous one: no line ends on
            // « qui » or « le », no orphan word
            const glue = i < words.length - 1 && (clean(w.w).length <= 2 || isWeak(w) || i === words.length - 2);
            return (
              <React.Fragment key={i}>
                <span
                  style={{
                    color: hl.has(clean(w.w)) ? PAL[A] : PAL.cream,
                    opacity: spoken ? 1 : 0.4,
                    textDecoration: isCur ? 'underline' : 'none',
                    textDecorationColor: PAL[A],
                    textDecorationThickness: 6,
                    textUnderlineOffset: 4,
                  }}
                >
                  {w.w}
                </span>
                {i < words.length - 1 ? (glue ? '\u00a0' : ' ') : ''}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ---------------- Hourglass flying into the HUD counter (<= 0.6 s) ---------------- */
export const HourglassFly: React.FC<{at: number; from: [number, number]}> = ({at, from}) => {
  const {sec} = useSec();
  const t = (sec - at) / FLY_DUR;
  if (t < 0 || t > 1) return null;
  const e = easeOut(t);
  // lands on the hourglass icon of the right HUD box
  const to: [number, number] = [CANVAS.w - MARGIN - HUD_W + 52, ZONE.hud.y + 48];
  const x = from[0] + (to[0] - from[0]) * e;
  const y = from[1] + (to[1] - from[1]) * e - Math.sin(e * Math.PI) * 80;
  const sc = [1.5, 1.5, 1.25, 1.25, 1, 1, 1, 1, 1][Math.min(8, Math.floor(t * 9))];
  return (
    <div style={{position: 'absolute', left: snap(x - 28 * sc), top: snap(y - 36 * sc), transform: `scale(${sc})`, transformOrigin: 'top left'}}>
      <PixelSprite rows={HOURGLASS} legend={HOURGLASS_LEGEND} scale={8} />
    </div>
  );
};

/* ---------------- Name tags (action zone, above villagers) ---------------- */
const bounceOut = (t: number) => {
  t = clamp(t);
  if (t < 1 / 2.75) return 7.5625 * t * t;
  if (t < 2 / 2.75) return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75;
  if (t < 2.5 / 2.75) return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375;
  return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
};
export const NameTags: React.FC<{at: number; actors: ActorSpec[]; stagger?: number; fall?: number}> = ({at, actors, stagger = 0.15, fall = 0.3}) => {
  const th = useTheme();
  const A = th.accent;
  const {sec} = useSec();
  const tagged = actors.filter((a) => a.tag);
  return (
    <>
      {tagged.map((a, i) => {
        const t = (sec - at - i * stagger) / fall;
        if (t < 0) return null;
        const sx = actorPos(a, sec);
        const headTop = a.y - (a.rig === 'mini' ? RIG_H.mini : RIG_H.full);
        const row = a.tagRow ?? i % 2;
        const targetY = snap(headTop * SCALE - 96 - row * 80);
        const y = snap(targetY - (1 - bounceOut(t)) * 500);
        const hero = !!a.hero;
        const w = snap(a.tag!.length * 18 + 40);
        return (
          <div key={a.id} style={{position: 'absolute', left: snap(sx * SCALE - w / 2), top: y, width: w}}>
            <PixelBox x={0} y={0} w={w} h={64} fill="ink" border={hero ? A : 'r4'} shadow={false}>
              <div style={{...text(40, hero ? A : 'cream'), position: 'absolute', width: w, textAlign: 'center', top: 16}}>{a.tag}</div>
            </PixelBox>
            <div style={{position: 'absolute', left: w / 2 - 8, top: 64 + U, width: 16, height: 8, background: hero ? PAL[A] : PAL.r4}} />
          </div>
        );
      })}
    </>
  );
};

/* ---------------- NPC speech bubble (action zone, above a speaker) ---------------- */
/** `x, y` = grid point the tail points at (top of the speaker's head); the box stays inside the side margins. */
export const Bubble: React.FC<{at: number; dur: number; x: number; y: number; text: string; sub?: {at: number; text: string}}> = ({
  at, dur, x, y, text: line1, sub,
}) => {
  const {sec} = useSec();
  const t = sec - at;
  if (t < 0 || t > dur) return null;
  const outT = clamp((t - (dur - 0.2)) / 0.2);
  const sc = outT > 0 ? 1 - outT : popScale(t / POP_DUR);
  const showSub = !!sub && sec >= sub.at;
  const subT = sub ? sec - sub.at : 0;
  const chars = Math.max(line1.length, showSub ? sub!.text.length * 0.8 : 0);
  const w = Math.min(CONTENT_W, snap(chars * 30 + 96));
  const h = showSub ? 176 : 112;
  const tipX = snap(x * SCALE);
  const tipY = snap(Math.max(ZONE.action.y + h + 3 * U, y * SCALE - U));
  const left = Math.min(CANVAS.w - MARGIN - w, Math.max(MARGIN, tipX - w / 2));
  const top = tipY - h - 3 * U;
  const tailX = Math.min(left + w - 5 * U, Math.max(left + 3 * U, tipX - U));
  return (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${sc})`, transformOrigin: `${tipX}px ${tipY}px`}}>
      <PixelBox x={left} y={top} w={w} h={h} fill="cream" border="ink" shadow={false}>
        <div style={{...text(64, 'ink'), position: 'absolute', left: 0, width: w, textAlign: 'center', top: 24}}>{line1}</div>
        {showSub && (
          <div style={{...text(52, 'navy'), position: 'absolute', left: 0, width: w, textAlign: 'center', top: 100, transform: `scale(${popScale(subT / POP_DUR)})`}}>{sub!.text}</div>
        )}
      </PixelBox>
      {/* stepped tail */}
      {[0, 1, 2].map((i) => (
        <div key={i} style={{position: 'absolute', left: tailX + i * U, top: top + h + i * U, width: (3 - i) * U, height: U, background: PAL.cream, boxShadow: `${U}px 0 0 0 ${PAL.ink}, ${-U}px 0 0 0 ${PAL.ink}`}} />
      ))}
    </div>
  );
};

/* ---------------- End card (niveau terminé -> logo -> credits -> continue) ---------------- */
/** `credits`: first line = heading (accent), then one source per line. `total` = facts of the level (all unlocked). */
export const EndCard: React.FC<{at: number; logoAt: number; continueAt: number; end: number; total: number; credits: string[]}> = ({
  at, logoAt, continueAt, end, total, credits,
}) => {
  const th = useTheme();
  const A = th.accent;
  const {sec, f} = useSec();
  if (sec < at) return null;
  const t = sec - at;
  const logo = sec >= logoAt;
  const lt = sec - logoAt;
  const n = Math.floor(sec - continueAt);
  return (
    <>
      {!logo && (
        <>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${popScale(t / POP_DUR)})`, transformOrigin: `${CX}px ${BANNER_CY}px`}}>
            <Panel y={BANNER.y} h={BANNER.h} fill="ink" border="accent">
              <div style={{...text(120, A), position: 'absolute', width: CONTENT_W, textAlign: 'center', top: 40, textShadow: `${U}px ${U}px 0 ${PAL.r3}`}}>NIVEAU TERMINÉ</div>
            </Panel>
          </div>
          {t > 0.5 && (
            <div style={{position: 'absolute', left: MARGIN, width: CONTENT_W, top: ZONE.action.y + 3 * U, display: 'flex', justifyContent: 'center', gap: 24, transform: `scale(${popScale((t - 0.5) / POP_DUR)})`}}>
              {Array.from({length: total}, (_, i) => (
                <PixelSprite key={i} rows={HOURGLASS} legend={HOURGLASS_LEGEND} scale={8} />
              ))}
              <div style={{...text(64, 'cream'), marginLeft: 16, alignSelf: 'center'}}>{total}/{total}</div>
            </div>
          )}
          {t > 1.2 && (
            <div style={{position: 'absolute', left: MARGIN, width: CONTENT_W, top: ZONE.action.y + 18 * U, textAlign: 'center', ...text(64, A), textShadow: `${outline('ink', 8)}`, opacity: f % 10 < 8 ? 1 : 0.4}}>
              SKIN DÉBLOQUÉ
            </div>
          )}
        </>
      )}
      {logo && (
        <>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${popScale(lt / POP_DUR)})`, transformOrigin: `${CX}px ${BANNER_CY}px`}}>
            <Panel y={BANNER.y} h={BANNER.h} fill="ink" border="cream">
              <div style={{position: 'absolute', left: 0, width: CONTENT_W, top: 0, height: BANNER.h, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 32}}>
                <PixelSprite rows={HOURGLASS} legend={HOURGLASS_LEGEND} scale={12} />
                <div style={{...text(104, 'cream'), lineHeight: 0.92}}>
                  FAIT <span style={{color: PAL[A]}}>D'HIER</span>
                </div>
              </div>
            </Panel>
          </div>
          <div style={{position: 'absolute', left: MARGIN, width: CONTENT_W, top: ZONE.action.y, height: ZONE.action.h, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, width: CONTENT_W, top: ZONE.action.h - lt * 310, textAlign: 'center'}}>
              {credits.map((c, i) => (
                <div key={c} style={{...(i === 0 ? labelText(40, A) : text(72, 'cream')), marginBottom: 40, textShadow: outline('ink', 8)}}>{c}</div>
              ))}
            </div>
          </div>
        </>
      )}
      {sec >= continueAt && sec < end && (
        <div style={{position: 'absolute', left: MARGIN, width: CONTENT_W, top: ZONE.caption.y, height: ZONE.caption.h, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
          <div style={{background: PAL.ink, padding: '24px 48px', boxShadow: `${-U}px 0 0 0 ${PAL.ink}, ${U}px 0 0 0 ${PAL.ink}, 0 ${-U}px 0 0 ${PAL.ink}, 0 ${U}px 0 0 ${PAL.ink}`, display: 'flex', alignItems: 'center', gap: 32}}>
            <div style={{...text(88, 'cream'), opacity: f % 20 < 14 ? 1 : 0.5}}>CONTINUE ?</div>
            {n < 3 && <div style={{...text(104, A)}}>{3 - n}</div>}
          </div>
        </div>
      )}
    </>
  );
};
