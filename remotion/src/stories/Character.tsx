import React from "react";

type P = [number, number];
export type Mood = "calm" | "worried" | "crying" | "shock" | "happy" | "stern" | "sly";
export type Look = {
  skin: string;
  shade: string;
  hair: string;
  hairStyle: "bob" | "ponytail" | "short" | "hood";
  top: string;
  topShade: string;
  suit?: boolean;
  glasses?: boolean;
};

export const LOOKS: Record<string, Look> = {
  mom: { skin: "#F2B78F", shade: "#D9936B", hair: "#7A3E2B", hairStyle: "bob", top: "#2A9D8F", topShade: "#1F7A70", glasses: true },
  emma: { skin: "#F7C6A3", shade: "#E09F78", hair: "#C8553D", hairStyle: "ponytail", top: "#F4A72C", topShade: "#CF861A" },
  lawyer: { skin: "#D9A27C", shade: "#B97F59", hair: "#2B2D42", hairStyle: "short", top: "#343A56", topShade: "#252A42", suit: true },
  scammer: { skin: "#A9B4D0", shade: "#7F8BAD", hair: "#1D2036", hairStyle: "hood", top: "#3F4880", topShade: "#2A3160" },
};

const BROWS: Record<Mood, [number, number]> = {
  // [height offset, inner-end tilt]
  calm: [0, 0], worried: [-6, -16], crying: [-4, -20], shock: [-24, -6], happy: [-10, -2], stern: [6, 13], sly: [4, 11],
};

const Mouth: React.FC<{ mood: Mood; open: number }> = ({ mood, open }) => {
  if (open > 0.12) {
    const h = 9 + open * 30;
    return (
      <g>
        <path d={`M-30 62 Q0 ${mood === "happy" ? 54 : 48} 30 62 Q26 ${62 + h * 1.5} 0 ${62 + h * 1.5} Q-26 ${62 + h * 1.5} -30 62Z`} fill="#6B1F2B" />
        <path d="M-24 61 Q0 53 24 61 L21 68 Q0 62 -21 68Z" fill="#fff" />
        {h > 20 && <ellipse cx={0} cy={60 + h * 1.25} rx={14} ry={6} fill="#E46A76" />}
      </g>
    );
  }
  if (mood === "shock") return <ellipse cx={0} cy={70} rx={17} ry={23} fill="#6B1F2B" />;
  const d: Record<Mood, string> = {
    calm: "M-22 64 Q0 72 22 64", worried: "M-24 72 Q0 58 24 72", crying: "M-26 74 Q0 54 26 74", shock: "",
    happy: "M-32 56 Q0 92 32 56", stern: "M-24 67 L24 67", sly: "M-22 68 Q8 78 32 56",
  };
  return <path d={d[mood]} fill={mood === "happy" ? "#fff" : "none"} stroke="#6B1F2B" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />;
};

const Limb: React.FC<{ from: P; elbow: P; hand: P; look: Look }> = ({ from, elbow, hand, look }) => {
  const cuff: P = [elbow[0] + (hand[0] - elbow[0]) * 0.72, elbow[1] + (hand[1] - elbow[1]) * 0.72];
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${cuff} L${hand}`} stroke={look.skin} strokeWidth={42} />
      <path d={`M${from} L${elbow} L${cuff}`} stroke={look.topShade} strokeWidth={78} />
      <path d={`M${from} L${elbow} L${cuff}`} stroke={look.top} strokeWidth={66} />
      <circle cx={hand[0]} cy={hand[1]} r={33} fill={look.skin} />
      <path d={`M${hand[0] - 13} ${hand[1] + 12} q13 9 26 0`} stroke={look.shade} strokeWidth={5} />
    </g>
  );
};

export const Handset: React.FC<{ x: number; y: number; r?: number; glow?: boolean }> = ({ x, y, r = 0, glow }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-31} y={-66} width={62} height={132} rx={13} fill="#12142A" />
    <rect x={-25} y={-58} width={50} height={116} rx={8} fill={glow ? "#8BE9FD" : "#2F3560"} />
  </g>
);

export type Pose = { elbowL: P; handL: P; elbowR: P; handR: P };
export const POSES: Record<string, Pose> = {
  down: { elbowL: [-190, 410], handL: [-170, 600], elbowR: [190, 410], handR: [170, 600] },
  call: { elbowL: [-190, 420], handL: [-60, 520], elbowR: [235, 330], handR: [138, 70] },
  holdPhone: { elbowL: [-190, 410], handL: [-170, 600], elbowR: [215, 420], handR: [120, 300] },
  wave: { elbowL: [-190, 410], handL: [-160, 590], elbowR: [265, 210], handR: [250, -10] },
  type: { elbowL: [-230, 400], handL: [-75, 480], elbowR: [230, 400], handR: [75, 480] },
};

/** Waist-up (or full) figure. Origin is the centre of the face. */
export const Character: React.FC<{
  who: string;
  mood?: Mood;
  open?: number;
  time: number;
  pose?: Pose;
  phone?: "ear" | "front";
  legs?: boolean;
  gaze?: P;
}> = ({ who, mood = "calm", open = 0, time, pose = POSES.down, phone, legs, gaze = [0, 0] }) => {
  const k = LOOKS[who];
  const blink = (time + who.length * 0.7) % 3.1 < 0.12 && mood !== "shock";
  const breathe = Math.sin(time * 2.2) * 4;
  const tilt = Math.sin(time * 1.7) * 1.6 + open * 2;
  const [browY, browT] = BROWS[mood];
  const eyeR = mood === "shock" ? 25 : mood === "sly" ? 15 : 20;
  const hood = k.hairStyle === "hood";
  return (
    <g>
      {legs && (
        <g>
          <path d="M-70 590 L-62 1000 M70 590 L62 1000" stroke="#3D4A7A" strokeWidth={104} strokeLinecap="round" />
          <path d="M-122 1045 q0 -45 60 -45 q50 0 50 45Z M122 1045 q0 -45 -60 -45 q-50 0 -50 45Z" fill="#fff" />
        </g>
      )}
      <g transform={`translate(0 ${breathe * 0.6})`}>
        {/* hair behind the head */}
        <g transform={`rotate(${tilt} 0 120)`}>
          {k.hairStyle === "bob" && <path d="M-138 -10 Q-150 -165 0 -168 Q150 -165 138 -10 Q158 120 120 150 L-120 150 Q-158 120 -138 -10Z" fill={k.hair} />}
          {k.hairStyle === "ponytail" && (
            <path d={`M70 -120 Q215 -130 ${200 + Math.sin(time * 3) * 9} 60 Q${190 + Math.sin(time * 3) * 14} 190 125 205 Q165 80 95 -20Z`} fill={k.hair} />
          )}
          {hood && <path d="M-165 175 Q-205 -190 0 -205 Q205 -190 165 175Z" fill={k.topShade} />}
        </g>
        {/* torso */}
        {!legs && <path d="M-205 630 H205 L225 1500 H-225Z" fill={k.top} />}
        <path d="M-40 90 L40 90 L46 205 L-46 205Z" fill={k.shade} />
        <path d="M-205 640 L-190 285 Q-180 195 -58 180 Q0 225 58 180 Q180 195 190 285 L205 640Z" fill={k.top} />
        <path d="M-205 640 L-190 285 Q-185 235 -150 210 L-135 640Z" fill={k.topShade} opacity={0.55} />
        {k.suit && (
          <g>
            <path d="M-58 180 Q0 225 58 180 L0 400Z" fill="#fff" />
            <path d="M-15 215 L15 215 L22 340 L0 375 L-22 340Z" fill="#E5383B" />
            <path d="M-60 178 L-100 270 L0 430 L-28 330Z M60 178 L100 270 L0 430 L28 330Z" fill={k.topShade} />
          </g>
        )}
        {hood && <path d="M-35 235 L-40 340 M35 235 L40 340" stroke="#8D99C9" strokeWidth={8} strokeLinecap="round" />}
        <Limb from={[-165, 265]} elbow={pose.elbowL} hand={pose.handL} look={k} />
        {/* head */}
        <g transform={`rotate(${tilt} 0 120)`}>
          <ellipse cx={-116} cy={12} rx={21} ry={29} fill={k.shade} />
          <ellipse cx={116} cy={12} rx={21} ry={29} fill={k.shade} />
          <path d="M-114 -35 Q-112 -138 0 -138 Q112 -138 114 -35 Q122 70 62 118 Q0 152 -62 118 Q-122 70 -114 -35Z" fill={k.skin} />
          <ellipse cx={-72} cy={44} rx={23} ry={14} fill="#F0705F" opacity={mood === "shock" || hood ? 0.12 : 0.38} />
          <ellipse cx={72} cy={44} rx={23} ry={14} fill="#F0705F" opacity={mood === "shock" || hood ? 0.12 : 0.38} />
          {[-1, 1].map((s) => (
            <g key={s} transform={`translate(${s * 47} 0)`}>
              {blink ? (
                <path d="M-20 2 Q0 12 20 2" stroke="#2B1B2E" strokeWidth={7} fill="none" strokeLinecap="round" />
              ) : (
                <g>
                  <ellipse rx={eyeR} ry={eyeR * 1.2} fill="#fff" />
                  <circle cx={gaze[0] * 8} cy={gaze[1] * 8 + 1} r={mood === "shock" ? 9 : 12} fill="#2B1B2E" />
                  <circle cx={gaze[0] * 8 + 4} cy={gaze[1] * 8 - 4} r={4} fill="#fff" />
                  {(mood === "sly" || mood === "stern") && <path d={`M${-eyeR - 4} -10 L${eyeR + 4} -10 L${eyeR + 4} -30 L${-eyeR - 4} -30Z`} fill={k.skin} />}
                </g>
              )}
              <path
                d={`M${-25} ${-40 + browY + (s > 0 ? browT : 0)} Q0 ${-50 + browY + browT / 2} 25 ${-40 + browY + (s < 0 ? browT : 0)}`}
                stroke={hood ? "#1D2036" : k.hair} strokeWidth={11} fill="none" strokeLinecap="round"
              />
              {k.glasses && <circle r={36} fill="#fff" fillOpacity={0.1} stroke="#3B2A3F" strokeWidth={6} />}
              {mood === "crying" && (
                <path d={`M-8 24 Q-16 ${50 + ((time * 60 + s * 20) % 40)} 0 ${62 + ((time * 60 + s * 20) % 40)} Q14 ${50 + ((time * 60 + s * 20) % 40)} 8 24Z`} fill="#6FD3FF" />
              )}
            </g>
          ))}
          {k.glasses && <path d="M-11 0 Q0 -8 11 0" stroke="#3B2A3F" strokeWidth={6} fill="none" />}
          <path d="M-3 18 Q-13 36 5 37" stroke={k.shade} strokeWidth={7} fill="none" strokeLinecap="round" />
          <Mouth mood={mood} open={open} />
          {/* hair in front */}
          {k.hairStyle === "bob" && <path d="M-126 15 Q-140 -150 0 -156 Q140 -150 126 15 Q112 -62 62 -92 Q-20 -62 -92 -76 Q-116 -40 -126 15Z" fill={k.hair} />}
          {k.hairStyle === "ponytail" && <path d="M-120 5 Q-138 -152 0 -156 Q138 -152 120 5 Q108 -72 38 -98 Q-40 -50 -104 -58 Q-116 -30 -120 5Z" fill={k.hair} />}
          {k.hairStyle === "short" && <path d="M-121 -8 Q-142 -152 0 -162 Q142 -152 121 -8 L108 -72 Q40 -104 -80 -90 L-108 -66Z" fill={k.hair} />}
          {hood && <path d="M-165 175 Q-205 -190 0 -205 Q205 -190 165 175 Q128 150 122 40 Q118 -132 0 -132 Q-118 -132 -122 40 Q-128 150 -165 175Z" fill={k.top} />}
          {who === "emma" && mood === "crying" && (
            <g transform="translate(-62 -84) rotate(-18)"><rect x={-38} y={-14} width={76} height={28} rx={14} fill="#FBE3C8" /><rect x={-12} y={-12} width={24} height={24} rx={4} fill="#EBC59B" /></g>
          )}
        </g>
        {phone === "front" && <Handset x={pose.handR[0] - 12} y={pose.handR[1] - 48} glow />}
        {phone === "ear" && <Handset x={pose.handR[0] - 4} y={pose.handR[1] - 32} r={-10} />}
        <Limb from={[165, 265]} elbow={pose.elbowR} hand={pose.handR} look={k} />
      </g>
    </g>
  );
};
