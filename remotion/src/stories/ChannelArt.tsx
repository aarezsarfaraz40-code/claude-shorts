import React from "react";
import { AbsoluteFill } from "remotion";
import { Character, POSES } from "./Character";
import { useFonts } from "./StoryVideo";
import { C } from "./shots";

const HangUp: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
    <circle r={114} fill="#fff" /><circle r={100} fill={C.red} />
    <path d="M-62 20 Q0 -42 62 20 L62 -8 Q0 -74 -62 -8Z" fill="#fff" stroke="#fff" strokeWidth={12} strokeLinejoin="round" />
  </g>
);

/** 800x800 profile picture; YouTube crops it to a circle. */
export const ChannelLogo: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 800 800" width="100%" height="100%">
      <rect width={800} height={800} fill={C.yellow} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M400 400 L340 -400 L460 -400Z" fill="#fff" opacity={0.28} transform={`rotate(${i * 30} 400 400)`} />)}
      <g transform="translate(370 390) scale(1.75)"><Character who="mom" mood="shock" time={1} pose={POSES.call} phone="ear" gaze={[0.7, -0.2]} /></g>
      <HangUp x={400} y={672} r={88} />
    </svg>
  </AbsoluteFill>
);

/** 150x150 video watermark. */
export const ChannelWatermark: React.FC = () => (
  <AbsoluteFill><svg viewBox="0 0 150 150" width="100%" height="100%"><HangUp x={75} y={75} r={62} /></svg></AbsoluteFill>
);

/** 2560x1440 banner. Phones only show the centred 1544x423 area, so all text stays inside it. */
export const ChannelBanner: React.FC = () => {
  useFonts();
  const text = (x: number, y: number, size: number, fill: string, font: string, s: string) => (
    <text x={x} y={y} fontSize={size} fill={fill} fontFamily={font} fontWeight={font === "Bangers" ? 400 : 800} textAnchor="middle">{s}</text>
  );
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 2560 1440" width="100%" height="100%">
        <rect width={2560} height={1440} fill={C.night} />
        <path d="M0 0 H720 L460 1440 H0Z" fill="#4A1838" /><path d="M2560 0 H2100 L1840 1440 H2560Z" fill="#22355C" />
        <path d="M720 0 L460 1440 M2100 0 L1840 1440" stroke={C.yellow} strokeWidth={14} />
        <g transform="translate(250 720) scale(1.25)"><Character who="emma" mood="crying" time={1} pose={POSES.call} phone="ear" /></g>
        <g transform="translate(2270 720) scale(1.25)"><Character who="scammer" mood="sly" time={1} pose={POSES.call} phone="ear" gaze={[-0.8, 0]} /></g>
        {text(1280, 690, 168, C.yellow, "Bangers", "WOULD YOU HANG UP?")}
        {text(1280, 775, 47, "#fff", "Montserrat", "Animated scam stories. 3 red flags.")}
        <g transform="translate(1280 855)"><rect x={-330} y={-42} width={660} height={84} rx={42} fill={C.red} />{text(0, 14, 40, "#fff", "Montserrat", "SPOT IT BEFORE 0:30")}</g>
        <HangUp x={1745} y={855} r={50} />
      </svg>
    </AbsoluteFill>
  );
};
