import React from 'react';
import {Composition} from 'remotion';
import {Episode} from './Episode';
import {FontTest} from './FontTest';
import {CHUNKS, DURATION, ep01} from './episodes/ep01';

const FPS = 30;
const frames = Math.round(DURATION * FPS);

export const Root: React.FC = () => (
  <>
    <Composition id="Episode01" component={Episode} width={1080} height={1920} fps={FPS} durationInFrames={frames} defaultProps={{data: ep01, chunks: CHUNKS, guides: false}} />
    <Composition id="Guides" component={Episode} width={1080} height={1920} fps={FPS} durationInFrames={frames} defaultProps={{data: ep01, chunks: CHUNKS, guides: true}} />
    <Composition id="FontTest" component={FontTest} width={1080} height={1920} fps={FPS} durationInFrames={1} />
  </>
);
