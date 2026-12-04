import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {PAL} from './palette';
import {AUDIO} from './generated/audio';
import {clamp, easeInOut, easeOut, lerp} from './pixel/draw';
import {SceneView} from './scenes/Scenes';
import {Beat, Camera, CameraSpec, CaptionChunk, EpisodeData, UiSpec} from './episodes/types';
import {
  Caption, Checkpoint, Choice, choiceHoverAt, EndCard, FactUnlocked, Hud, HourglassFly, Keyword, LevelCard, NameTags, PressFlash,
} from './ui/GameUi';
import {CX, fontFamily, text, ZONE} from './ui/theme';
import {FLY_DELAY, FLY_DUR, limit, TAG_FALL, TAG_STAGGER} from './episodes/timing';

const resolveCamera = (spec: CameraSpec | undefined, beat: Beat, sec: number): Camera => {
  if (!spec) return {x: 68, y: 112, s: 1};
  if (!('from' in spec)) return spec;
  const t0 = spec.start ?? beat.start;
  const t = clamp((sec - t0) / ((spec.end ?? limit(beat)) - t0));
  const e = spec.ease === 'linear' ? t : spec.ease === 'out' ? easeOut(t) : easeInOut(t);
  return {x: lerp(spec.from.x, spec.to.x, e), y: lerp(spec.from.y, spec.to.y, e), s: lerp(spec.from.s, spec.to.s, e)};
};

const dbToGain = (db: number) => Math.pow(10, db / 20);
type Choice_ = Extract<UiSpec, {type: 'choice'}>;

type SfxName = keyof typeof AUDIO.sfx;
/**
 * SFX level: files are normalised to -3 dBFS peak and the voice peaks at 0 dBFS, so -19 dB puts SFX peaks at
 * -22 dB relative to the voice peaks. pop/select (UI ticks) sit 4 dB lower.
 */
const SFX_DB: Record<SfxName, number> = {start: -19, fact: -19, checkpoint: -19, ship: -20, pop: -23, select: -24};

/** SFX schedule derived from the UI specs (+ hover changes of the A/B cursor, ship horns). */
const buildSfx = (data: EpisodeData) => {
  const ev: {at: number; name: SfxName}[] = [];
  data.beats.forEach((b) => {
    b.ui.forEach((u) => {
      if (u.type === 'pressFlash') ev.push({at: u.at, name: 'start'});
      if (u.type === 'fact') ev.push({at: u.at, name: 'fact'});
      if (u.type === 'checkpoint') ev.push({at: u.at, name: 'checkpoint'});
      if (u.type === 'keyword') ev.push({at: Math.max(0, u.at), name: 'pop'});
      if (u.type === 'choice') {
        const c = u as Choice_;
        for (let k = 1; c.at + k / 2.2 < c.revealAt; k++) ev.push({at: c.at + k / 2.2, name: 'select'});
        ev.push({at: c.revealAt, name: 'fact'});
      }
      if (u.type === 'levelCard') ev.push({at: u.at, name: 'pop'});
    });
    if (b.scene.type === 'sea' && (b.scene.kind === 'ship' || b.scene.kind === 'harbour')) ev.push({at: b.start + 0.1, name: 'ship'});
  });
  return ev.flatMap((e) => (AUDIO.sfx[e.name] ? [{at: e.at, file: AUDIO.sfx[e.name]!, db: SFX_DB[e.name]}] : []));
};

export const Episode: React.FC<{data: EpisodeData; chunks: CaptionChunk[]; guides?: boolean}> = ({data, chunks, guides}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sec = frame / fps;
  const beats = data.beats;
  const beat = [...beats].reverse().find((b) => sec >= b.start) ?? beats[0];
  const cam = resolveCamera(beat.camera, beat, sec);
  const camQ = {x: Math.round(cam.x), y: Math.round(cam.y), s: Math.round(cam.s * 40) / 40};

  const allUi = beats.flatMap((b) => b.ui.map((u) => ({u, b})));
  // HUD counter: fact unlocks + the A/B reveal
  const FLY = FLY_DELAY;
  const gains = allUi.flatMap(({u}) => (u.type === 'fact' ? [u.at] : u.type === 'choice' ? [u.revealAt] : []));
  const counts = gains.map((t) => t + FLY + FLY_DUR).sort((a, b) => a - b);
  const unlocked = counts.filter((t) => sec >= t);
  const lastInc = unlocked.length ? unlocked[unlocked.length - 1] : -10;
  const glow = unlocked.length > 0 && sec - lastInc < 1.4;

  // pixel dissolve: 4 frames before and 4 after every scene cut (beat boundaries 03.. and the flashback switch)
  const cuts = [
    ...beats.slice(2).map((b) => Math.round(b.start * fps)),
    ...beats.flatMap((b) => (b.scene.type === 'flashback' ? [Math.round(b.scene.switchAt * fps)] : [])),
  ];
  const TRANS = [3, 6, 10, 16];
  let trans = 0;
  for (const c of cuts) {
    if (frame >= c - 4 && frame < c) trans = TRANS[frame - (c - 4)];
    if (frame >= c && frame < c + 4) trans = TRANS[3 - (frame - c)];
  }

  const sfx = buildSfx(data);
  const total = Math.round(data.durationSec * fps);
  // music ducking: -18 dB under speech, up to -11 dB in pauses
  const words = beats.flatMap((b) => b.words);
  const musicGain = (f: number) => {
    const t = f / fps;
    let d = 9;
    for (const w of words) d = Math.min(d, t < w.start ? w.start - t : t > w.end ? t - w.end : 0);
    const open = clamp((d - 0.15) / 0.4);
    const fade = interpolate(f, [0, 20, total - 45, total], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    return dbToGain(data.audio.musicDb + 7 * open) * fade;
  };

  return (
    <AbsoluteFill style={{background: PAL.ink, fontFamily}}>
      <SceneView beat={beat} sec={sec} cam={camQ} glow={glow} trans={trans} />

      {beat.scene.type === 'sea' && beat.scene.kind === 'harbour' && (
        <div style={{position: 'absolute', left: 6 * 105, width: 6 * 66, top: 6 * 121, height: 6 * 28, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{...text(80, 'ink'), lineHeight: 0.9}}>CALSHOT</div>
          <div style={{...text(64, 'roofBlue'), lineHeight: 0.9}}>HARBOUR</div>
        </div>
      )}

      {allUi.map(({u, b}, i) => {
        switch (u.type) {
          case 'levelCard':
            return <LevelCard key={i} {...u} />;
          case 'checkpoint':
            return <Checkpoint key={i} {...u} />;
          case 'choice':
            return <Choice key={i} {...u} />;
          case 'keyword':
            return <Keyword key={i} at={u.at} dur={u.dur} text={u.text} />;
          case 'tags':
            return b === beat && b.actors ? <NameTags key={i} at={u.at} actors={b.actors} stagger={TAG_STAGGER} fall={TAG_FALL} /> : null;
          case 'endCard':
            return <EndCard key={i} at={u.at} logoAt={u.logoAt} continueAt={u.continueAt} end={data.durationSec} />;
          default:
            return null;
        }
      })}
      <Hud level={data.hud.level} total={data.hud.total} count={unlocked.length} lastIncrement={lastInc} showFrom={data.hud.showFrom} />
      {allUi.map(({u}, i) => (u.type === 'fact' ? <FactUnlocked key={i} at={u.at} label={u.label} /> : null))}
      {gains.map((t, i) => <HourglassFly key={i} at={t + FLY} from={[CX, 308]} />)}
      {allUi.map(({u}, i) => (u.type === 'pressFlash' ? <PressFlash key={i} at={u.at} dur={u.dur} /> : null))}
      <Caption chunks={chunks} />

      {guides && (
        <>
          {[ZONE.hud.y, ZONE.banner.y, ZONE.action.y, ZONE.caption.y, ZONE.caption.y + ZONE.caption.h, 1456].map((y, i) => (
            <div key={i} style={{position: 'absolute', left: 0, right: 0, top: y, height: 2, background: i % 2 ? '#f0f' : '#0ff'}} />
          ))}
          <div style={{position: 'absolute', top: 0, bottom: 0, left: CX - 1, width: 2, background: '#f00'}} />
          <div style={{position: 'absolute', top: 0, bottom: 0, left: 96, width: 2, background: '#f00'}} />
          <div style={{position: 'absolute', top: 0, bottom: 0, left: 982, width: 2, background: '#f00'}} />
        </>
      )}

      <Audio src={staticFile(AUDIO.voice)} />
      {AUDIO.music && <Audio src={staticFile(AUDIO.music)} loop volume={musicGain} />}
      {sfx.map((e, i) => (
        <Sequence key={i} from={Math.round(e.at * fps)} layout="none">
          <Audio src={staticFile(e.file)} volume={dbToGain(e.db)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
void choiceHoverAt;
