import React from 'react';
import {Composition, Folder} from 'remotion';
import '../themes';
import {Episode} from '../core/Episode';
import {EPISODES} from '../generated/registry';
import {FontTest} from './FontTest';

const FPS = 30;

// Scenes hold functions: they cannot travel through serialised defaultProps, so each episode gets wrapper components.
const COMPS = EPISODES.map((ep) => ({
  ep,
  Main: () => <Episode data={ep.data} chunks={ep.chunks} />,
  Guides: () => <Episode data={ep.data} chunks={ep.chunks} guides />,
}));

/** One Composition per episode (id = slug), generated from episodes/*; dev tools in the "dev" folder. */
export const Root: React.FC = () => (
  <>
    {COMPS.map(({ep, Main}) => (
      <Composition
        key={ep.slug}
        id={ep.slug}
        component={Main}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={Math.round(ep.data.durationSec * FPS)}
      />
    ))}
    <Folder name="dev">
      {COMPS.map(({ep, Guides}) => (
        <Composition
          key={`guides-${ep.slug}`}
          id={`guides-${ep.slug}`}
          component={Guides}
          width={1080}
          height={1920}
          fps={FPS}
          durationInFrames={Math.round(ep.data.durationSec * FPS)}
        />
      ))}
      <Composition id="FontTest" component={FontTest} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    </Folder>
  </>
);
