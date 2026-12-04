import React from 'react';
import {Composition, Folder} from 'remotion';
import '../themes';
import {Episode} from '../core/Episode';
import {CANVAS, FPS} from '../core/layout';
import {EPISODES} from '../generated/registry';

// Scenes hold functions: they cannot travel through serialised defaultProps, so each episode gets wrapper components.
// Registered in a loop on purpose: every episode comes from the same template (episodes/<slug>/video), nothing is edited in the Studio.
const COMPS = EPISODES.map((ep) => ({
  ep,
  frames: Math.round(ep.data.durationSec * FPS),
  Main: () => <Episode data={ep.data} chunks={ep.chunks} />,
  Guides: () => <Episode data={ep.data} chunks={ep.chunks} guides />,
}));

/** One Composition per episode (id = slug), generated from episodes/*; layout guides in the "dev" folder. */
export const Root: React.FC = () => (
  <>
    {COMPS.map(({ep, frames, Main}) => (
      <Composition key={ep.slug} id={ep.slug} component={Main} width={CANVAS.w} height={CANVAS.h} fps={FPS} durationInFrames={frames} />
    ))}
    <Folder name="dev">
      {COMPS.map(({ep, frames, Guides}) => (
        <Composition key={`guides-${ep.slug}`} id={`guides-${ep.slug}`} component={Guides} width={CANVAS.w} height={CANVAS.h} fps={FPS} durationInFrames={frames} />
      ))}
    </Folder>
  </>
);
