import React from "react";
import { interpolate, spring } from "remotion";
import { Character, POSES, type Pose } from "./Character";
import type { ShotProps } from "./types";

export const C = { night: "#171A35", wall: "#2C2F5B", red: "#EF3E4A", yellow: "#FFCB3D", teal: "#2EC4B6", cream: "#FFF4DF", ink: "#12142A" };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (t: number, stiffness = 170) => (t <= 0 ? 0 : spring({ frame: t * 30, fps: 30, config: { damping: 13, stiffness } }));
const T: React.FC<{ x: number; y: number; size: number; fill?: string; font?: string; anchor?: "start" | "middle"; children: React.ReactNode }> = ({ x, y, size, fill = "#fff", font = "Montserrat", anchor = "middle", children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} fontFamily={font} fontWeight={font === "Montserrat" ? 800 : 400} textAnchor={anchor}>{children}</text>
);
const clock = (s: number) => `0:${String(Math.max(0, Math.floor(s))).padStart(2, "0")}`;

/** When the call connects; the on-screen timer counts from here. */
export const callStart = (p: Pick<ShotProps, "timeline">) => p.timeline.lines.find((l) => l.shot === "callEmma")?.start ?? 0;

const LivingRoom: React.FC<{ time: number; dim?: number }> = ({ time, dim = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill={C.wall} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130 - 20} width={60} height={1920} fill="#fff" opacity={0.025} />)}
    <g transform="translate(90 330)">
      <rect width={300} height={400} rx={14} fill="#8A5A44" />
      <rect x={18} y={18} width={264} height={364} fill="#0E1130" />
      <circle cx={195} cy={110} r={42} fill="#FFF1C4" /><circle cx={212} cy={98} r={36} fill="#0E1130" />
      {[[60, 70], [100, 180], [230, 230], [70, 300], [160, 280]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} fill="#fff" opacity={0.5 + 0.5 * Math.sin(time * 3 + i)} />)}
      <path d="M150 18 V382 M18 200 H282" stroke="#8A5A44" strokeWidth={12} />
      <path d="M-45 -20 H345 M-30 -20 Q20 200 -30 440 H40 Q75 200 60 -20Z M330 -20 Q280 200 330 440 H260 Q225 200 240 -20Z" fill="#C2495B" stroke="#8E2F42" strokeWidth={8} />
    </g>
    <g transform="translate(860 520)">
      <circle r={370} fill={C.yellow} opacity={0.1 + 0.012 * Math.sin(time * 9)} /><circle r={215} fill={C.yellow} opacity={0.14} />
      <path d="M-14 60 H14 V820 H-14Z" fill="#6A4B3A" /><path d="M-70 -85 H70 L118 75 H-118Z" fill="#FFDF8A" />
    </g>
    <g><rect x={455} y={400} width={150} height={185} rx={8} fill="#D9A25F" /><rect x={471} y={416} width={118} height={153} fill="#9AD1D4" /><circle cx={530} cy={480} r={24} fill="#F7C6A3" /><path d="M485 569 Q530 495 575 569Z" fill="#F4A72C" /><path d="M505 478 Q508 446 532 448 Q558 450 556 482 Q545 462 505 478Z" fill="#C8553D" /></g>
    <g fill="#51407F"><rect x={-60} y={1130} width={1200} height={560} rx={90} /><rect x={-60} y={1430} width={1200} height={500} fill="#43356C" /></g>
    {dim > 0 && <rect width={1080} height={1920} fill="#0A0B1F" opacity={dim} />}
  </g>
);

const shakePose = (pose: Pose, time: number, amount: number): Pose => {
  const d = (n: number) => Math.sin(time * 47 + n * 2) * amount;
  return { ...pose, handL: [pose.handL[0] + d(1), pose.handL[1] + d(2)], handR: [pose.handR[0] + d(3), pose.handR[1] + d(4)] };
};

export const Ringing: React.FC<ShotProps> = ({ t, time }) => {
  const ring = Math.sin(t * 60) * (t % 2.4 < 1.1 ? 1 : 0);
  const p = pop(t + 0.25);
  return (
    <g>
      <LivingRoom time={time} dim={0.12} />
      <T x={540} y={255} size={124} font="Bangers" fill={C.yellow}>WOULD YOU HANG UP?</T>
      <g transform="translate(330 960) scale(1.12)"><Character who="mom" mood="worried" time={time} pose={POSES.holdPhone} phone="front" gaze={[0.9, 0.5]} /></g>
      <g transform={`translate(785 ${925 - (1 - p) * 60}) rotate(${6 + ring * 2.2}) scale(${0.8 + p * 0.2})`}>
        {[0, 1].map((i) => { const k = (t * 1.1 + i / 2) % 1; return <rect key={i} x={-190 - k * 70} y={-370 - k * 70} width={380 + k * 140} height={740 + k * 140} rx={60 + k * 40} fill="none" stroke={C.red} strokeWidth={9} opacity={1 - k} />; })}
        <rect x={-190} y={-370} width={380} height={740} rx={54} fill={C.ink} /><rect x={-170} y={-350} width={340} height={700} rx={38} fill="#232A5C" />
        <circle cy={-165} r={78} fill="#4A5296" /><T x={0} y={-130} size={100}>?</T>
        <T x={0} y={-20} size={40}>Unknown</T><T x={0} y={26} size={27} fill="#AEB7F2">incoming call…</T>
        <g transform={`scale(${1 + 0.06 * Math.sin(t * 12)})`} style={{ transformOrigin: "0px 230px" }}>
          <circle cx={-80} cy={230} r={54} fill={C.red} /><circle cx={80} cy={230} r={54} fill="#2FBF71" />
          {[-80, 80].map((x) => <path key={x} d="M-24 8 Q0 -16 24 8 L24 -4 Q0 -30 -24 -4Z" transform={`translate(${x} 232) rotate(${x < 0 ? 0 : -45})`} fill="#fff" stroke="#fff" strokeWidth={5} strokeLinejoin="round" />)}
        </g>
      </g>
    </g>
  );
};

/** Caller above, mom below, split by a jagged line. */
const SplitCall: React.FC<ShotProps & { caller: "emma" | "lawyer"; zoom?: number; glitch?: number; momMood?: "worried" | "shock" | "crying" }> = ({ time, t, talk, caller, zoom = 1, glitch = 0, momMood = "worried" }) => {
  const slide = 1 - pop(t + 0.12, 220);
  const g = glitch && Math.sin(time * 23) > 0.72 ? glitch : 0;
  const face = (
    <g transform={`translate(540 ${500 + (zoom - 1) * 120}) scale(${1.32 * zoom})`}>
      <Character who={caller} mood={caller === "emma" ? "crying" : "stern"} open={talk(caller)} time={time} pose={caller === "emma" ? POSES.call : POSES.down} phone={caller === "emma" ? "ear" : undefined} />
    </g>
  );
  return (
    <g>
      <LivingRoom time={time} dim={0.3} />
      <g transform="translate(500 1150) scale(1.12)"><Character who="mom" mood={momMood} time={time} pose={shakePose(POSES.call, time, momMood === "shock" ? 4 : 1.5)} phone="ear" gaze={[0, -0.8]} /></g>
      <defs><clipPath id="top"><path d="M0 0 H1080 V850 L810 905 L720 845 L520 935 L430 870 L0 950Z" /></clipPath></defs>
      <g transform={`translate(0 ${-slide * 960})`}>
        <g clipPath="url(#top)">
          <rect width={1080} height={960} fill={caller === "emma" ? "#4A1838" : "#22355C"} />
          {caller === "emma"
            ? [0, 1].map((i) => <circle key={i} cx={i ? 1080 : 0} cy={260} r={520} fill={i ? "#3454FF" : "#FF2D3F"} opacity={Math.sin(time * 9 + i * Math.PI) > 0 ? 0.42 : 0.1} />)
            : <g>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={40 + i * 175} y={250} width={150} height={600} fill="#152443" />{[0, 1, 2, 3].map((j) => <rect key={j} x={52 + i * 175 + j * 33} y={275} width={25} height={170} fill={["#B04A3E", "#C69B4C", "#3E7C6B", "#6B5CA5"][(i + j) % 4]} />)}</g>)}</g>}
          {g > 0 ? (<><g opacity={0.6} transform={`translate(${-g} 0)`} style={{ mixBlendMode: "screen" }}>{face}</g><g transform={`translate(${g} 6)`}>{face}</g>{[180, 420, 610].map((y) => <rect key={y} x={0} y={y + g} width={1080} height={9} fill="#6DF7FF" opacity={0.5} />)}</>) : face}
        </g>
        <path d="M0 950 L430 870 L520 935 L720 845 L810 905 L1080 850" fill="none" stroke={C.yellow} strokeWidth={15} strokeLinejoin="round" />
      </g>
    </g>
  );
};
export const CallEmma: React.FC<ShotProps> = (p) => <SplitCall {...p} caller="emma" glitch={p.t > 2.4 ? 9 : 0} />;
export const CallLawyer: React.FC<ShotProps> = (p) => <SplitCall {...p} caller="lawyer" momMood={p.since("arrested") > 0 ? "shock" : "worried"} />;
export const CallPlea: React.FC<ShotProps> = (p) => <SplitCall {...p} caller="emma" zoom={1.16} glitch={14} momMood="crying" />;

const Bill: React.FC = () => <g><rect x={-105} y={-48} width={210} height={96} rx={8} fill="#7FC98B" stroke="#3F8F55" strokeWidth={6} /><circle r={29} fill="#CFF0D2" stroke="#3F8F55" strokeWidth={5} /><T x={0} y={14} size={38} fill="#2F7A45">$</T></g>;

export const Cash: React.FC<ShotProps> = ({ t, dur, time }) => {
  const n = Math.min(18, Math.floor(interpolate(t, [0.3, dur - 0.5], [0, 18], clamp)));
  const x = Math.sin(t * 9) * 26;
  return (
    <g>
      <LivingRoom time={time} dim={0.38} />
      <g transform="translate(540 745) scale(1.32)"><Character who="mom" mood="crying" time={time} gaze={[0, 1]} pose={shakePose({ elbowL: [-225, 400], handL: [-95 + x * 0.3, 415], elbowR: [225, 400], handR: [95 + x, 405] }, time, 6)} /></g>
      <path d="M-20 1290 H1100 V1920 H-20Z" fill="#8A5A44" /><path d="M-20 1290 H1100 V1325 H-20Z" fill="#A8714F" />
      {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${540 + ((i * 37) % 26) - 13} ${1310 - i * 9}) rotate(${((i * 53) % 13) - 6}) scale(1.5 1.05)`}><Bill /></g>)}
      <g transform={`translate(540 385) scale(${1 + 0.04 * Math.sin(t * 20)})`}><rect x={-215} y={-75} width={430} height={150} rx={34} fill={C.red} /><T x={0} y={36} size={100}>{`$${(n * 500).toLocaleString("en-US")}`}</T></g>
    </g>
  );
};

const Doorway: React.FC<{ open: number; time: number; children?: React.ReactNode }> = ({ open, children }) => (
  <g>
    <rect width={1080} height={1920} fill="#1C1F42" /><rect y={1500} width={1080} height={420} fill="#3A2A3F" />
    <path d={`M250 1500 H830 L${830 + 400 * open} 1920 H${250 - 400 * open}Z`} fill="#FFE9A8" opacity={0.55 * open} />
    <rect x={225} y={380} width={630} height={1125} fill="#B98563" /><rect x={262} y={418} width={556} height={1082} fill="#FFE7A6" />
    <rect x={330} y={490} width={420} height={1010} rx={200} fill="#fff" opacity={0.35} />
    <g>{children}</g>
    <g transform={`translate(262 0) scale(${1 - open * 0.86} 1)`}>
      <path d={`M0 418 H556 L556 ${1500 + open * 90} L0 1500Z`} fill="#9C3D45" />
      {[[60, 480], [310, 480], [60, 980], [310, 980]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width={185} height={420} rx={8} fill="#7F2D36" />)}
      <circle cx={505} cy={960} r={24} fill={C.yellow} />
    </g>
  </g>
);
export const Door: React.FC<ShotProps> = ({ time, since }) => {
  const open = interpolate(since("opens"), [-0.25, 0.7], [0, 1], clamp);
  return <Doorway open={open} time={time}><g opacity={open > 0.05 ? 1 : 0} transform="translate(540 760) scale(0.78)" style={{ filter: "brightness(0.12)" }}><Character who="emma" time={time} legs /></g></Doorway>;
};
export const DoorEmma: React.FC<ShotProps> = ({ t, time, talk }) => {
  const step = pop(t + 0.1);
  const wave: Pose = { ...POSES.wave, handR: [250 + Math.sin(t * 13) * 34, -10] };
  const m = pop(t - 1.0);
  return (
    <g>
      <Doorway open={1} time={time} />
      <g transform={`translate(${540 + 60 * step} ${760 - 20 * step}) scale(${0.78 + 0.2 * step})`}><Character who="emma" mood="happy" open={talk("emma")} time={time} pose={wave} legs /></g>
      <g transform={`translate(${240 - (1 - m) * 500} 1290) rotate(-4)`}>
        <defs><clipPath id="inset"><circle r={205} /></clipPath></defs>
        <circle r={222} fill={C.yellow} /><g clipPath="url(#inset)"><rect x={-210} y={-210} width={420} height={420} fill={C.red} /><g transform="translate(0 15) scale(1.02)"><Character who="mom" mood="shock" time={time} pose={POSES.call} phone="ear" gaze={[0.6, -0.3]} /></g></g>
      </g>
    </g>
  );
};

const Wave: React.FC<{ time: number; w: number; color: string }> = ({ time, w, color }) => <g>{Array.from({ length: 13 }, (_, i) => { const h = 16 + 62 * Math.abs(Math.sin(time * 8 + i * 1.3) * Math.sin(i * 0.9 + 1)); return <rect key={i} x={-w / 2 + (i * w) / 13} y={-h / 2} width={w / 22} height={h} rx={6} fill={color} />; })}</g>;
export const Reveal: React.FC<ShotProps> = ({ t, time, since }) => {
  const a = pop(since("clip") + 0.15), b = pop(since("media") + 0.1), c = pop(since("clone") + 0.1);
  const card = (k: number, x: number, y: number, children: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-140} y={-150} width={280} height={300} rx={34} fill={C.cream} />{children}</g>;
  return (
    <g>
      <rect width={1080} height={1920} fill="#0C0E24" />
      {Array.from({ length: 12 }, (_, i) => <T key={i} x={45 + i * 90} y={((time * 190 + i * 331) % 2100) - 60} size={34} fill="#2C6E63">{(i * 7) % 2 ? "0" : "1"}</T>)}
      <circle cx={540} cy={1190} r={470} fill="#3EE6C1" opacity={0.13} />
      <g transform={`translate(540 ${905 + 60 * (1 - pop(t + 0.1))}) scale(1.22)`}><Character who="scammer" mood="sly" time={time} pose={{ ...POSES.type, handL: [-75, 470 + Math.sin(t * 27) * 9], handR: [75, 470 + Math.cos(t * 31) * 9] }} gaze={[0, 0.6]} /></g>
      <path d="M270 1390 H810 L850 1800 H230Z" fill="#59618F" /><path d="M285 1405 H795 L828 1800 H252Z" fill="#7780B4" /><T x={540} y={1610} size={100} fill="#59618F">?</T>
      {t < 1.6 && since("clip") < 0 && <g transform={`translate(540 450) rotate(-4) scale(${pop(t - 0.35)})`}><rect x={-330} y={-105} width={660} height={210} rx={34} fill={C.red} /><T x={0} y={58} size={168} font="Bangers">IT WAS A.I.</T></g>}
      {card(a, 195, 460, <g><rect x={-108} y={-118} width={216} height={190} rx={18} fill="#9AD1D4" /><defs><clipPath id="clip1"><rect x={-108} y={-118} width={216} height={190} rx={18} /></clipPath></defs><g clipPath="url(#clip1)"><g transform="translate(0 -25) scale(0.5)"><Character who="emma" mood="happy" time={time} /></g></g><rect x={-108} y={72} width={216} height={70} fill={C.cream} /><T x={0} y={120} size={36} fill={C.ink}>HER CLIP</T></g>)}
      {card(b, 540, 460, <g><g transform="translate(0 -30)"><Wave time={time} w={220} color={C.teal} /></g><T x={0} y={120} size={36} fill={C.ink}>AI COPY</T></g>)}
      {card(c, 885, 460, <g><g transform="translate(0 -28) scale(1.35)"><rect x={-42} y={-72} width={84} height={144} rx={16} fill={C.ink} /><circle cy={-8} r={27} fill={C.red} /><T x={0} y={5} size={36}>?</T></g><T x={0} y={120} size={36} fill={C.ink}>THE CALL</T></g>)}
      {[[b, 367], [c, 712]].map(([k, x], i) => <path key={i} d="M-24 -30 L24 0 L-24 30Z" transform={`translate(${x} 460) scale(${k})`} fill={C.yellow} />)}
    </g>
  );
};

export const Flags: React.FC<ShotProps> = ({ time, since }) => {
  const rows = [["one", "PANIC", "“I've been in an accident!”"], ["two", "COURIER FOR CASH", "“He's on his way.”"], ["three", "KEEP IT SECRET", "“Don't tell Dad!”"]];
  // "Three red flags" also contains "three": the last row waits for the third line.
  return (
    <g>
      <rect width={1080} height={1920} fill="#8F1D2C" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d="M540 960 L460 -900 L620 -900Z" fill="#fff" opacity={0.045} transform={`rotate(${i * (360 / 14) + time * 9} 540 960)`} />)}
      <T x={540} y={410} size={128} font="Bangers" fill={C.yellow}>3 RED FLAGS</T>
      {rows.map(([word, title, quote], i) => {
        const k = pop(since(i === 2 ? "don't" : word) + (i === 2 ? 0.55 : 0.05));
        return (
          <g key={word} transform={`translate(${540 + (1 - k) * (i % 2 ? 1150 : -1150)} ${590 + i * 255}) rotate(${[-1.5, 1.2, -1][i]})`}>
            <rect x={-455} y={-100} width={910} height={210} rx={32} fill="#000" opacity={0.25} transform="translate(8 12)" />
            <rect x={-455} y={-100} width={910} height={210} rx={32} fill={C.cream} />
            <g transform={`translate(-365 5) rotate(${Math.sin(time * 5 + i) * 5})`}><path d="M-36 -62 V68" stroke={C.ink} strokeWidth={12} strokeLinecap="round" /><path d="M-31 -60 Q5 -82 32 -58 Q50 -42 72 -56 V10 Q45 26 22 8 Q0 -8 -31 8Z" fill={C.red} /></g>
            <T x={-260} y={8} size={title.length > 14 ? 54 : 66} fill={C.ink} anchor="start">{title}</T><T x={-260} y={66} size={38} fill="#8F1D2C" anchor="start">{quote}</T>
          </g>
        );
      })}
    </g>
  );
};

export const Action: React.FC<ShotProps> = ({ t, time, since }) => {
  const call = since("call") > -0.1, code = since("pick") > -0.1;
  const steps: [string, boolean][] = [["HANG UP", true], ["CALL HER REAL NUMBER", call], ["SET A CODE WORD", code]];
  return (
    <g>
      <rect width={1080} height={1920} fill="#12635B" /><circle cx={540} cy={820} r={560} fill={C.teal} opacity={0.35} />
      <g transform="translate(265 900) scale(1.02)"><Character who="mom" mood={code ? "happy" : "calm"} time={time} pose={POSES.holdPhone} phone="front" gaze={[0.9, 0]} /></g>
      <g transform={`translate(760 760) rotate(4) scale(${0.85 + 0.15 * pop(t + 0.2)})`}>
        <rect x={-195} y={-355} width={390} height={710} rx={54} fill={C.ink} /><rect x={-175} y={-335} width={350} height={670} rx={38} fill={code ? "#EAF6F4" : call ? "#1F8A5B" : "#5A1420"} />
        {!call && <g><circle cy={-110} r={74} fill="#8B2A38" /><T x={0} y={-76} size={98}>?</T><T x={0} y={30} size={46}>Call ended</T><circle cy={190} r={62 * (0.9 + 0.1 * pop(t))} fill={C.red} /><path d="M-28 8 Q0 -18 28 8 L28 -5 Q0 -34 -28 -5Z" transform="translate(0 193) rotate(135)" fill="#fff" stroke="#fff" strokeWidth={5} /></g>}
        {call && !code && <g><circle cy={-110} r={86} fill="#9AD1D4" /><defs><clipPath id="av"><circle cy={-110} r={86} /></clipPath></defs><g clipPath="url(#av)"><g transform="translate(0 -95) scale(0.56)"><Character who="emma" mood="happy" time={time} /></g></g><T x={0} y={45} size={52}>Emma</T><T x={0} y={92} size={28} fill="#C9F5DF">saved contact</T><T x={0} y={215} size={42}>calling…</T></g>}
        {code && <g><T x={0} y={-190} size={28} fill="#12635B">FAMILY CODE WORD</T><g transform={`scale(${pop(since("pick") + 0.1)})`}><rect x={-150} y={-130} width={300} height={150} rx={28} fill={C.yellow} /><T x={0} y={-30} size={72} fill={C.ink}>•••••</T></g><T x={0} y={95} size={29} fill="#12635B">Only your family</T><T x={0} y={132} size={29} fill="#12635B">knows it</T><T x={0} y={250} size={80} fill="#1F8A5B">✓</T></g>}
      </g>
      {steps.map(([s, on], i) => <g key={s} transform={`translate(${60 + (on ? 0 : -900)} ${215 + i * 68})`}><circle cx={24} cy={-15} r={25} fill={C.yellow} /><T x={24} y={0} size={34} fill={C.ink}>{i + 1}</T><T x={66} y={0} size={42} anchor="start">{s}</T></g>)}
    </g>
  );
};

export const Question: React.FC<ShotProps> = ({ t, timeline }) => {
  const t0 = callStart({ timeline });
  const at = (shot: string) => (timeline.lines.find((l) => l.shot === shot)?.start ?? 0) - t0;
  const rows: [number, string][] = [[at("callEmma"), "“I've been in an accident!”"], [at("callLawyer"), "“I'm her lawyer.”"], [at("callPlea"), "“Don't tell Dad!”"], [at("cash"), "She counts the cash"]];
  return (
    <g>
      <rect width={1080} height={1920} fill={C.night} /><circle cx={540} cy={750} r={620} fill="#343A7A" opacity={0.5} />
      <T x={540} y={350} size={112} font="Bangers" fill={C.yellow}>WHEN DID YOU</T><T x={540} y={470} size={136} font="Bangers">HANG UP?</T>
      {rows.map(([s, label], i) => { const k = pop(t - 0.1 - i * 0.13); return (
        <g key={i} transform={`translate(${540 + (1 - k) * 900} ${600 + i * 150})`}><rect x={-455} y={-60} width={910} height={122} rx={30} fill={C.cream} /><rect x={-455} y={-60} width={190} height={122} rx={30} fill={C.red} /><T x={-360} y={20} size={58}>{clock(s)}</T><T x={-235} y={16} size={42} fill={C.ink} anchor="start">{label}</T></g>); })}
      <g transform={`translate(540 1215) scale(${pop(t - 0.8) * (1 + 0.025 * Math.sin(t * 9))})`}><rect x={-345} y={-52} width={690} height={104} rx={52} fill={C.teal} /><T x={0} y={17} size={48}>COMMENT YOUR SECOND</T></g>
    </g>
  );
};

/** Running call clock: the number the viewer is asked to remember. */
export const CallTimer: React.FC<{ time: number; from: number }> = ({ time, from }) => (
  <g transform="translate(540 205)"><rect x={-170} y={-52} width={340} height={104} rx={52} fill={C.ink} opacity={0.92} /><circle cx={-108} r={17} fill={C.red} opacity={Math.sin(time * 7) > -0.2 ? 1 : 0.25} /><T x={30} y={24} size={68}>{clock(time - from)}</T></g>
);

export const SHOTS: Record<string, React.FC<ShotProps>> = {
  ringing: Ringing, callEmma: CallEmma, callLawyer: CallLawyer, callPlea: CallPlea, cash: Cash, door: Door,
  doorEmma: DoorEmma, reveal: Reveal, flags: Flags, action: Action, question: Question,
};
