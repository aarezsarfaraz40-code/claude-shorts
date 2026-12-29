// 2D bean-headed characters painted onto a canvas, used as cut-outs inside the 3D world.

export type Mood = "happy" | "shock" | "smug" | "sad" | "neutral" | "angry";
export type Arms = "down" | "up" | "cup" | "paint" | "run" | "point" | "hold";
export type Look = {
  shirt: string;
  pants?: string;
  hat?: "flatcap" | "tophat" | "cap" | "wig";
  moustache?: boolean;
  hair?: string;
};

const INK = "#17120f";
export const W = 512;
export const H = 768;

export const drawCharacter = (
  ctx: CanvasRenderingContext2D,
  look: Look,
  mood: Mood,
  arms: Arms,
  t: number,
) => {
  ctx.clearRect(0, 0, W, H);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const line = (pts: number[][], width: number, color = INK) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    if (pts.length === 3) ctx.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
    else pts.slice(1).forEach((p) => ctx.lineTo(p[0], p[1]));
    ctx.stroke();
  };
  const shape = (fill: string, path: () => void, width = 12) => {
    ctx.beginPath();
    path();
    ctx.fillStyle = fill;
    ctx.fill();
    if (width) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  };

  // legs
  const stride = arms === "run" ? Math.sin(t * 14) * 80 : 0;
  line([[225, 560], [205 + stride, 650], [200 + stride * 1.3, 735]], 24);
  line([[287, 560], [307 - stride, 650], [312 - stride * 1.3, 735]], 24);
  line([[200 + stride * 1.3, 740], [165 + stride * 1.3, 742]], 26);
  line([[312 - stride * 1.3, 740], [347 - stride * 1.3, 742]], 26);

  // torso
  shape(look.shirt, () => ctx.roundRect(182, 385, 148, 190, [66, 66, 30, 30]));
  if (look.pants) shape(look.pants, () => ctx.roundRect(188, 525, 136, 55, 18), 10);

  // arms
  const wave = Math.sin(t * 9) * 14;
  const hands: Record<Arms, number[][]> = {
    down: [[130, 565], [382, 565]],
    up: [[75, 250 + wave], [437, 250 - wave]],
    cup: [[140, 560], [455, 450 + wave * 0.4]],
    paint: [[140, 560], [455, 330 + Math.sin(t * 10) * 90]],
    run: [[90 - stride * 0.4, 430], [422 - stride * 0.4, 480]],
    point: [[140, 560], [485, 420]],
    hold: [[185, 525], [327, 525]],
  };
  const [l, r] = hands[arms];
  line([[195, 430], [(195 + l[0]) / 2 - 30, (430 + l[1]) / 2 + 20], l], 22);
  line([[317, 430], [(317 + r[0]) / 2 + 30, (430 + r[1]) / 2 + 20], r], 22);
  [l, r].forEach(([x, y]) => shape("#fdf6ec", () => ctx.arc(x, y, 22, 0, 7), 9));
  if (arms === "cup") {
    shape("#d9dde3", () => ctx.roundRect(r[0] - 30, r[1] - 62, 62, 66, 8), 9);
    shape("#4a2306", () => ctx.ellipse(r[0] + 1, r[1] - 60, 28, 8, 0, 0, 7), 4);
  }
  if (arms === "paint") {
    line([[r[0], r[1]], [r[0] + 20, r[1] - 55]], 16, "#9a6b3f");
    shape("#6b3510", () => ctx.roundRect(r[0] - 12, r[1] - 125, 68, 74, 10), 9);
  }
  if (arms === "hold") shape("#f1e6cf", () => ctx.roundRect(170, 480, 172, 110, 8), 9);

  // head
  const cx = 256;
  const cy = 250;
  shape("#fdf9f2", () => ctx.ellipse(cx, cy, 148, 142, 0, 0, 7), 14);
  if (look.hair) {
    shape(look.hair, () => {
      ctx.moveTo(108, 240);
      ctx.bezierCurveTo(100, 70, 410, 60, 405, 245);
      ctx.bezierCurveTo(380, 160, 310, 175, 280, 150);
      ctx.bezierCurveTo(230, 190, 140, 170, 108, 240);
    });
  }

  // face
  const ex = 56;
  const eyeY = cy + 2;
  const blink = (t % 3.1) < 0.12;
  [-ex, ex].forEach((dx) => {
    if (mood === "happy") line([[cx + dx - 26, eyeY + 8], [cx + dx, eyeY - 26], [cx + dx + 26, eyeY + 8]], 13);
    else if (blink) line([[cx + dx - 22, eyeY], [cx + dx + 22, eyeY]], 12);
    else if (mood === "shock") {
      shape("#fff", () => ctx.arc(cx + dx, eyeY, 40, 0, 7), 10);
      shape(INK, () => ctx.arc(cx + dx, eyeY, 12, 0, 7), 0);
    } else {
      shape(INK, () => ctx.ellipse(cx + dx, eyeY, 17, 22, 0, 0, 7), 0);
      if (mood === "smug") line([[cx + dx - 30, eyeY - 14], [cx + dx + 30, eyeY - 14]], 13);
    }
    const s = Math.sign(dx);
    if (mood === "angry") line([[cx + dx - 30 * s, eyeY - 30], [cx + dx + 30 * s, eyeY - 62]], 14);
    if (mood === "sad") line([[cx + dx - 30 * s, eyeY - 58], [cx + dx + 30 * s, eyeY - 38]], 12);
    if (mood === "shock") line([[cx + dx - 28, eyeY - 66], [cx + dx + 28, eyeY - 74]], 12);
  });
  const my = cy + 72;
  if (mood === "happy") shape("#7a1f1f", () => ctx.arc(cx, my - 12, 46, 0, Math.PI), 11);
  if (mood === "shock") shape("#5a1515", () => ctx.ellipse(cx, my + 12, 30, 38, 0, 0, 7), 11);
  if (mood === "smug") line([[cx - 34, my + 6], [cx + 10, my + 24], [cx + 48, my - 12]], 12);
  if (mood === "sad" || mood === "angry") line([[cx - 34, my + 22], [cx, my - 14], [cx + 34, my + 22]], 12);
  if (mood === "neutral") line([[cx - 26, my + 4], [cx + 26, my + 4]], 12);
  if (look.moustache) shape("#3a2a1e", () => {
    ctx.moveTo(cx, my - 26);
    ctx.quadraticCurveTo(cx - 60, my - 46, cx - 88, my - 4);
    ctx.quadraticCurveTo(cx - 40, my + 4, cx, my - 12);
    ctx.quadraticCurveTo(cx + 40, my + 4, cx + 88, my - 4);
    ctx.quadraticCurveTo(cx + 60, my - 46, cx, my - 26);
  }, 6);

  // hats
  if (look.hat === "flatcap" || look.hat === "cap") {
    const c = look.hat === "cap" ? "#2f5d8a" : "#6b5a48";
    shape(c, () => {
      ctx.moveTo(122, 170);
      ctx.bezierCurveTo(130, 50, 390, 50, 392, 165);
      ctx.quadraticCurveTo(260, 125, 122, 170);
    });
    shape(c, () => ctx.ellipse(350, 158, 80, 22, 0.12, 0, 7), 10);
  }
  if (look.hat === "tophat") {
    shape("#1d1a1c", () => ctx.roundRect(170, 0, 172, 135, 14));
    shape("#1d1a1c", () => ctx.ellipse(256, 134, 150, 24, 0, 0, 7));
    line([[176, 108], [336, 108]], 22, "#8b2b2b");
  }
  if (look.hat === "wig") {
    [[130, 170], [120, 240], [125, 310], [382, 170], [392, 240], [387, 310], [180, 122], [256, 105], [332, 122]].forEach(([x, y]) =>
      shape("#e8e6df", () => ctx.arc(x, y, 42, 0, 7), 9),
    );
  }
};
