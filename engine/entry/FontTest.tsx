import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PAL} from '../core/palette';
import {loadFont as l1} from '@remotion/google-fonts/Jersey10';
import {loadFont as l2} from '@remotion/google-fonts/VT323';
import {loadFont as l3} from '@remotion/google-fonts/Tiny5';
import {loadFont as l4} from '@remotion/google-fonts/Silkscreen';
import {loadFont as l5} from '@remotion/google-fonts/PixelifySans';

const fonts = [
  ['Jersey 10', l1().fontFamily],
  ['VT323', l2().fontFamily],
  ['Tiny5', l3().fontFamily],
  ['Silkscreen', l4().fontFamily],
  ['Pixelify Sans (v1)', l5().fontFamily],
];
export const FontTest: React.FC = () => (
  <AbsoluteFill style={{background: PAL.ink, color: PAL.cream, padding: 30}}>
    {fonts.map(([n, f]) => (
      <div key={n} style={{marginBottom: 26, borderBottom: `2px solid ${PAL.r1}`, paddingBottom: 14}}>
        <div style={{fontFamily: 'monospace', fontSize: 22, color: PAL.accent}}>{n}</div>
        <div style={{fontFamily: f, fontSize: 64, lineHeight: 1.1}}>0123456789 BCDGOS8</div>
        <div style={{fontFamily: f, fontSize: 64, lineHeight: 1.1}}>éèêàçœ«» TDCU 1ZZ</div>
        <div style={{fontFamily: f, fontSize: 64, lineHeight: 1.1, color: PAL.accent}}>2 400 km · 1961 · 6 ANS</div>
        <div style={{fontFamily: f, fontSize: 56, lineHeight: 1.1}}>Tu t'appelles Uto Glass. 5/5</div>
      </div>
    ))}
  </AbsoluteFill>
);
