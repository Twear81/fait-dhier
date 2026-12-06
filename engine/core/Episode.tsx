import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, staticFile, Track, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {PAL} from './palette';
import {ASSETS} from '../generated/assets';
import {buildSfx, dbToGain, MIX_DB, SFX_DB} from './audio';
import {ThemeProvider, getTheme} from './theme/ThemeConfig';
import {cutFrames, transitionSize} from './transitions';
import {clamp, easeInOut, easeOut, lerp} from './pixel/draw';
import {SceneView} from './scenes';
import {Beat, Camera, CameraSpec, CaptionChunk, EpisodeData, UiSpec} from './types';
import {Bubble, Caption, Checkpoint, Choice, EndCard, FactUnlocked, Hud, HourglassFly, Keyword, LevelCard, NameTags, PressFlash} from './ui/GameUi';
import {BANNER_CY, CANVAS, CX, fontFamily, MARGIN, ZONE} from './typography';
import {FACT_DUR, FLY_DELAY, FLY_DUR, limit, TAG_FALL, TAG_STAGGER} from './timing';
import {frameWindow, Timed, useTime} from './time';

const resolveCamera = (spec: CameraSpec | undefined, beat: Beat, sec: number): Camera => {
  if (!spec) return {x: 68, y: 112, s: 1};
  if (!('from' in spec)) return spec;
  const t0 = spec.start ?? beat.start;
  const t = clamp((sec - t0) / ((spec.end ?? limit(beat)) - t0));
  const e = spec.ease === 'linear' ? t : spec.ease === 'out' ? easeOut(t) : easeInOut(t);
  return {x: lerp(spec.from.x, spec.to.x, e), y: lerp(spec.from.y, spec.to.y, e), s: lerp(spec.from.s, spec.to.s, e)};
};

/** Everything that only depends on the episode data: computed once, not on every frame. */
const planEpisode = (data: EpisodeData, fps: number, total: number) => {
  const beats = data.beats;
  const allUi = beats.flatMap((b) => b.ui.map((u) => ({u, b})));
  // HUD counter: fact unlocks + the A/B reveal; the counter increments when the hourglass lands
  const gains = allUi.flatMap(({u}) => (u.type === 'fact' ? [u.at] : u.type === 'choice' ? [u.revealAt] : []));
  const counts = gains.map((t) => t + FLY_DELAY + FLY_DUR).sort((a, b) => a - b);
  const cuts = cutFrames(beats, fps);
  // beat i owns the frames whose time is >= its start, until the next beat starts
  const beatFrames = beats.map((b, i) => {
    const from = i ? Math.ceil(b.start * fps - 1e-6) : 0;
    const to = i < beats.length - 1 ? Math.ceil(beats[i + 1].start * fps - 1e-6) : total;
    return {b, from, durationInFrames: Math.max(1, to - from)};
  });
  const sfx = buildSfx(data).flatMap((s) => {
    const file = ASSETS.sfx[s.name];
    return file ? [{at: s.at, name: s.name, file, db: SFX_DB[s.name]}] : [];
  });
  // music ducking: musicDb under speech, +7 dB in the pauses; fade in/out. One value per frame.
  const words = beats.flatMap((b) => b.words);
  const musicGain = Array.from({length: total}, (_, f) => {
    const t = f / fps;
    let d = 9;
    for (const w of words) d = Math.min(d, t < w.start ? w.start - t : t > w.end ? t - w.end : 0);
    const open = clamp((d - 0.15) / 0.4);
    const fade = interpolate(f, [0, 20, total - 45, total], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    return dbToGain(MIX_DB + data.audio.musicDb + 7 * open) * fade;
  });
  return {allUi, gains, counts, cuts, beatFrames, sfx, musicGain};
};
type Plan = ReturnType<typeof planEpisode>;

/** Pixel canvas of one beat (+ its DOM overlay). Mounted only during the beat. */
const BeatView: React.FC<{beat: Beat; plan: Plan}> = ({beat, plan}) => {
  const {f, sec} = useTime();
  const cam = resolveCamera(beat.camera, beat, sec);
  const camQ = {x: Math.round(cam.x), y: Math.round(cam.y), s: Math.round(cam.s * 40) / 40};
  const unlocked = plan.counts.filter((t) => sec >= t);
  const glow = unlocked.length > 0 && sec - unlocked[unlocked.length - 1] < 1.4;
  const Overlay = beat.scene.overlay;
  return (
    <>
      <SceneView beat={beat} cam={camQ} glow={glow} trans={transitionSize(f, plan.cuts)} />
      {Overlay && <Overlay beat={beat} sec={sec} />}
    </>
  );
};

const HudLayer: React.FC<{data: EpisodeData; counts: number[]}> = ({data, counts}) => {
  const {sec} = useTime();
  const unlocked = counts.filter((t) => sec >= t);
  return (
    <Hud level={data.hud.level} total={data.hud.total} count={unlocked.length}
      lastIncrement={unlocked.length ? unlocked[unlocked.length - 1] : -10} showFrom={data.hud.showFrom} />
  );
};

/** Banner / action-zone UI of one spec, wrapped in a named Sequence that spans its animation. */
const UiItem: React.FC<{u: UiSpec; b: Beat; data: EpisodeData; fps: number; total: number}> = ({u, b, data, fps, total}) => {
  const w = (start: number, end: number) => frameWindow(start, end, fps);
  switch (u.type) {
    case 'levelCard':
      return <Timed name={`${b.id} · carte de niveau`} {...w(u.at, u.at + u.dur)}><LevelCard {...u} /></Timed>;
    case 'checkpoint':
      return <Timed name={`${b.id} · checkpoint ${u.label}`} {...w(u.at, u.at + u.dur)}><Checkpoint {...u} /></Timed>;
    case 'choice':
      return <Timed name={`${b.id} · choix`} {...w(u.at, u.at + u.dur)}><Choice {...u} /></Timed>;
    case 'keyword':
      return <Timed name={`${b.id} · mot-clé`} {...w(u.at, u.at + u.dur)}><Keyword at={u.at} dur={u.dur} text={u.text} /></Timed>;
    case 'bubble':
      return <Timed name={`${b.id} · bulle`} {...w(u.at, u.at + u.dur)}><Bubble {...u} /></Timed>;
    case 'tags': {
      const n = b.actors?.filter((a) => a.tag).length ?? 0;
      if (!n) return null;
      return (
        <Timed name={`${b.id} · étiquettes`} from={Math.ceil(b.start * fps - 1e-6)} durationInFrames={Math.max(1, Math.ceil(b.end * fps - 1e-6) - Math.ceil(b.start * fps - 1e-6))}>
          <NameTags at={u.at} actors={b.actors!} stagger={TAG_STAGGER} fall={TAG_FALL} />
        </Timed>
      );
    }
    case 'endCard': {
      const from = Math.floor(u.at * fps);
      return (
        <Timed name={`${b.id} · écran de fin`} from={from} durationInFrames={Math.max(1, total - from)}>
          <EndCard at={u.at} logoAt={u.logoAt} continueAt={u.continueAt} end={data.durationSec} total={data.hud.total} credits={data.credits} />
        </Timed>
      );
    }
    default:
      return null;
  }
};

const Music: React.FC<{src: string; gain: number[]}> = ({src, gain}) => (
  // the track is shorter than the video: 'extend' keeps the volume curve on the episode clock instead of restarting it at each loop
  <Audio name="Musique" src={staticFile(src)} loop loopVolumeCurveBehavior="extend" volume={(f) => gain[Math.min(gain.length - 1, Math.max(0, f))]} />
);

export const Episode: React.FC<{data: EpisodeData; chunks: CaptionChunk[]; guides?: boolean}> = ({data, chunks, guides}) => {
  const theme = getTheme(data.theme);
  const {fps, durationInFrames: total} = useVideoConfig();
  const plan = useMemo(() => planEpisode(data, fps, total), [data, fps, total]);
  const music = ASSETS.music.includes(theme.music) ? theme.music : ASSETS.music[0] ?? null;
  const w = (start: number, end: number) => frameWindow(start, end, fps);

  return (
    <ThemeProvider theme={theme}>
      <AbsoluteFill style={{background: PAL.ink, fontFamily}}>
        <Track name="Beats">
          {plan.beatFrames.map(({b, from, durationInFrames}) => (
            <Timed key={b.id} name={`beat ${b.id} · ${b.scene.id}`} from={from} durationInFrames={durationInFrames}>
              <BeatView beat={b} plan={plan} />
            </Timed>
          ))}
        </Track>

        {plan.allUi.map(({u, b}, i) => <UiItem key={i} u={u} b={b} data={data} fps={fps} total={total} />)}
        <HudLayer data={data} counts={plan.counts} />
        {plan.allUi.map(({u, b}, i) => {
          if (u.type !== 'fact') return null;
          const dur = u.dur ?? FACT_DUR;
          return <Timed key={i} name={`${b.id} · fait débloqué`} {...w(u.at, u.at + dur)}><FactUnlocked at={u.at} label={u.label} dur={dur} /></Timed>;
        })}
        {plan.gains.map((t, i) => (
          <Timed key={i} name="sablier → HUD" {...w(t + FLY_DELAY, t + FLY_DELAY + FLY_DUR)}><HourglassFly at={t + FLY_DELAY} from={[CX, BANNER_CY]} /></Timed>
        ))}
        {plan.allUi.map(({u}, i) =>
          u.type === 'pressFlash' ? <Timed key={i} name="press start" {...w(u.at, u.at + u.dur)}><PressFlash at={u.at} dur={u.dur} /></Timed> : null,
        )}
        <Caption chunks={chunks} />

        {guides && (
          <>
            {/* last line: top of the bottom 24 % (decor only), same y as the caption bottom, drawn in magenta */}
            {[ZONE.hud.y, ZONE.banner.y, ZONE.action.y, ZONE.caption.y, ZONE.caption.y + ZONE.caption.h, ZONE.caption.y + ZONE.caption.h].map((y, i) => (
              <div key={i} style={{position: 'absolute', left: 0, right: 0, top: y, height: 2, background: i % 2 ? PAL.guideMagenta : PAL.guideCyan}} />
            ))}
            <div style={{position: 'absolute', top: 0, bottom: 0, left: CX - 1, width: 2, background: PAL.guideRed}} />
            <div style={{position: 'absolute', top: 0, bottom: 0, left: MARGIN, width: 2, background: PAL.guideRed}} />
            <div style={{position: 'absolute', top: 0, bottom: 0, left: CANVAS.w - MARGIN - 2, width: 2, background: PAL.guideRed}} />
          </>
        )}

        <Audio name="Voix" src={staticFile(data.voice)} volume={dbToGain(MIX_DB)} />
        {music && <Music src={music} gain={plan.musicGain} />}
        {plan.sfx.map((e, i) => (
          <Audio key={i} name={`sfx ${e.name}`} from={Math.round(e.at * fps)} src={staticFile(e.file)} volume={dbToGain(MIX_DB + data.audio.sfxDb + e.db)} />
        ))}
      </AbsoluteFill>
    </ThemeProvider>
  );
};
