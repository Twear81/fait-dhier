import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {PAL} from './palette';
import {ASSETS} from '../generated/assets';
import {buildSfx, dbToGain, SFX_DB} from './audio';
import {ThemeProvider, getTheme} from './theme/ThemeConfig';
import {cutFrames, transitionSize} from './transitions';
import {clamp, easeInOut, easeOut, lerp} from './pixel/draw';
import {SceneView} from './scenes';
import {Beat, Camera, CameraSpec, CaptionChunk, EpisodeData} from './types';
import {
  Caption, Checkpoint, Choice, choiceHoverAt, EndCard, FactUnlocked, Hud, HourglassFly, Keyword, LevelCard, NameTags, PressFlash,
} from './ui/GameUi';
import {CX, fontFamily, text, ZONE} from './typography';
import {FLY_DELAY, FLY_DUR, limit, TAG_FALL, TAG_STAGGER} from './timing';

const resolveCamera = (spec: CameraSpec | undefined, beat: Beat, sec: number): Camera => {
  if (!spec) return {x: 68, y: 112, s: 1};
  if (!('from' in spec)) return spec;
  const t0 = spec.start ?? beat.start;
  const t = clamp((sec - t0) / ((spec.end ?? limit(beat)) - t0));
  const e = spec.ease === 'linear' ? t : spec.ease === 'out' ? easeOut(t) : easeInOut(t);
  return {x: lerp(spec.from.x, spec.to.x, e), y: lerp(spec.from.y, spec.to.y, e), s: lerp(spec.from.s, spec.to.s, e)};
};

export const Episode: React.FC<{data: EpisodeData; chunks: CaptionChunk[]; guides?: boolean}> = ({data, chunks, guides}) => {
  const theme = getTheme(data.theme);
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

  const trans = transitionSize(frame, cutFrames(beats, fps));

  const sfx = buildSfx(data).flatMap((s) => (ASSETS.sfx[s.name] ? [{at: s.at, file: ASSETS.sfx[s.name]!, db: SFX_DB[s.name]}] : []));
  const music = ASSETS.music.includes(theme.music) ? theme.music : ASSETS.music[0] ?? null;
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
    <ThemeProvider theme={theme}>
    <AbsoluteFill style={{background: PAL.ink, fontFamily}}>
      <SceneView beat={beat} sec={sec} cam={camQ} glow={glow} trans={trans} />

      {beat.scene.overlay && <beat.scene.overlay beat={beat} sec={sec} />}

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
            <div key={i} style={{position: 'absolute', left: 0, right: 0, top: y, height: 2, background: i % 2 ? PAL.guideMagenta : PAL.guideCyan}} />
          ))}
          <div style={{position: 'absolute', top: 0, bottom: 0, left: CX - 1, width: 2, background: PAL.guideRed}} />
          <div style={{position: 'absolute', top: 0, bottom: 0, left: 96, width: 2, background: PAL.guideRed}} />
          <div style={{position: 'absolute', top: 0, bottom: 0, left: 982, width: 2, background: PAL.guideRed}} />
        </>
      )}

      <Audio src={staticFile(data.voice)} />
      {music && <Audio src={staticFile(music)} loop volume={musicGain} />}
      {sfx.map((e, i) => (
        <Sequence key={i} from={Math.round(e.at * fps)} layout="none">
          <Audio src={staticFile(e.file)} volume={dbToGain(e.db)} />
        </Sequence>
      ))}
    </AbsoluteFill>
    </ThemeProvider>
  );
};
void choiceHoverAt;
