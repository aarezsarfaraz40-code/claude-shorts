import React, { useLayoutEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Arms, drawCharacter, H, Look, Mood, W } from "./characters";

type V = [number, number, number];

// Deterministic pseudo-random so every frame renders identically.
const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const canvasTexture = (w: number, h: number, paint: (c: CanvasRenderingContext2D) => void, repeat: [number, number] = [1, 1]) => {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  paint(canvas.getContext("2d")!);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(...repeat);
  tex.anisotropy = 8;
  return tex;
};

const bricks = (base: string, repeat: [number, number]) =>
  canvasTexture(256, 256, (c) => {
    c.fillStyle = "#c9b9a6";
    c.fillRect(0, 0, 256, 256);
    for (let r = 0; r < 8; r++) {
      for (let i = -1; i < 4; i++) {
        c.fillStyle = base;
        c.fillRect(i * 72 + (r % 2) * 36 + 3, r * 32 + 3, 66, 26);
        c.fillStyle = `rgba(0,0,0,${rand(r * 9 + i) * 0.28})`;
        c.fillRect(i * 72 + (r % 2) * 36 + 3, r * 32 + 3, 66, 26);
      }
    }
  }, repeat);

const Box: React.FC<{ p: V; s: V; color?: string; map?: THREE.Texture; rough?: number; ry?: number; rz?: number }> = ({ p, s, color = "#fff", map, rough = 0.85, ry = 0, rz = 0 }) => (
  <mesh position={p} rotation={[0, ry, rz]} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={color} map={map} roughness={rough} />
  </mesh>
);

export const Character: React.FC<{ p: V; look: Look; mood: Mood; arms?: Arms; t: number; scale?: number; flip?: boolean; lean?: number }> = ({ p, look, mood, arms = "down", t, scale = 1, flip, lean = 0 }) => {
  const { canvas, texture } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return { canvas, texture };
  }, []);
  useLayoutEffect(() => {
    drawCharacter(canvas.getContext("2d")!, look, mood, arms, t);
    texture.needsUpdate = true;
  });
  const h = 3 * scale;
  const breathe = 1 + Math.sin(t * 5 + p[0]) * 0.012;
  return (
    <group position={p} rotation={[0, 0, lean]}>
      <mesh position={[0, (h / 2) * breathe, 0]} scale={[flip ? -1 : 1, breathe, 1]} castShadow>
        <planeGeometry args={[(h * W) / H, h]} />
        <meshBasicMaterial map={texture} transparent alphaTest={0.5} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    </group>
  );
};

const Building: React.FC<{ x: number; z: number; h: number; color: string; side: 1 | -1; lit: boolean }> = ({ x, z, h, color, side, lit }) => {
  const map = useMemo(() => bricks(color, [2, h / 2.5]), [color, h]);
  const windows = [];
  for (let y = 1.6; y < h - 0.8; y += 1.7) {
    for (let dz = -1.2; dz <= 1.2; dz += 1.2) {
      windows.push(
        <group key={`${y}-${dz}`} position={[x - side * 1.52, y, z + dz]}>
          <Box p={[0, 0, 0]} s={[0.08, 1.05, 0.72]} color="#efe4d0" />
          <mesh position={[-side * 0.05, 0, 0]}>
            <boxGeometry args={[0.03, 0.9, 0.58]} />
            <meshStandardMaterial color={lit ? "#ffcf6b" : "#2b3b4f"} emissive={lit && rand(y * 7 + dz + z) > 0.45 ? "#ffb340" : "#000"} roughness={0.25} />
          </mesh>
        </group>,
      );
    }
  }
  return (
    <group>
      <Box p={[x, h / 2, z]} s={[3, h, 3.8]} map={map} />
      <Box p={[x, h + 0.15, z]} s={[3.3, 0.3, 4]} color="#4a3b34" />
      {windows}
    </group>
  );
};

export const Tank: React.FC<{ paint: number; p?: V; shake?: number }> = ({ paint, p = [0, 0, -9], shake = 0 }) => {
  const map = useMemo(
    () =>
      canvasTexture(1024, 512, (c) => {
        c.fillStyle = "#fff";
        c.fillRect(0, 0, 1024, 512);
        for (let i = 0; i < 500; i++) {
          c.fillStyle = `rgba(90,55,25,${rand(i) * 0.12})`;
          c.fillRect(rand(i + 1) * 1024, rand(i + 2) * 512, 3 + rand(i + 3) * 8, 10 + rand(i + 4) * 60);
        }
        c.fillStyle = "rgba(0,0,0,0.35)";
        for (const y of [8, 130, 256, 384, 500]) {
          c.fillRect(0, y, 1024, 5);
          for (let x = 10; x < 1024; x += 26) c.fillRect(x, y + 12, 8, 8);
        }
      }),
    [],
  );
  const color = new THREE.Color("#aab2b8").lerp(new THREE.Color("#6b3a17"), paint);
  return (
    <group position={[p[0] + shake, p[1], p[2]]}>
      <mesh position={[0, 3.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[3, 3, 6.4, 48]} />
        <meshStandardMaterial map={map} color={color} roughness={0.55} metalness={0.25} />
      </mesh>
      <mesh position={[0, 6.75, 0]} castShadow>
        <coneGeometry args={[3.05, 0.7, 48]} />
        <meshStandardMaterial color={color} roughness={0.55} metalness={0.25} />
      </mesh>
    </group>
  );
};

const molassesMaterial = <meshPhysicalMaterial color="#7a3606" emissive="#240d01" roughness={0.16} clearcoat={1} clearcoatRoughness={0.06} side={THREE.DoubleSide} />;

// A rolling wall of syrup. `front` is the z position of the crest.
export const Wave: React.FC<{ front: number; height: number; t: number; width?: number }> = ({ front, height, t, width = 9 }) => {
  const geo = new THREE.PlaneGeometry(width, 14, 90, 110);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const d = 7 - pos.getY(i); // 0 = leading edge, grows backwards
    const rise = THREE.MathUtils.smoothstep(d, 0, 1.3);
    const fall = 1 - THREE.MathUtils.smoothstep(d, 2.2, 14) * 0.65;
    const lump = Math.sin(x * 1.7 + t * 5) * 0.16 + Math.sin(x * 4.1 - t * 7 + d * 2) * 0.07 + Math.sin(d * 2.3 - t * 6) * 0.14;
    const curl = Math.sin(Math.min(1, d / 2.4) * Math.PI) * height * 0.16;
    pos.setXYZ(i, x, Math.max(0.02, height * rise * fall + lump * rise + curl * 0.4), front - d + curl * 0.35);
  }
  geo.computeVertexNormals();
  return (
    <mesh geometry={geo} castShadow receiveShadow>
      {molassesMaterial}
    </mesh>
  );
};

export const Puddle: React.FC<{ p: V; r: number }> = ({ p, r }) => (
  <mesh position={p} scale={[r, 0.06, r * 0.75]} receiveShadow>
    <sphereGeometry args={[1, 40, 20]} />
    {molassesMaterial}
  </mesh>
);

export const Drips: React.FC<{ from: V; t: number; n?: number; spread?: number }> = ({ from, t, n = 5, spread = 0.9 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => {
      const x = from[0] + (rand(i + 5) - 0.5) * spread;
      const len = Math.min(from[1] - 0.05, (t * (0.5 + rand(i)) * 1.2) % (from[1] + 1.2));
      const fall = (t * (1.6 + rand(i + 9)) + rand(i + 2) * 3) % 1;
      return (
        <group key={i}>
          <mesh position={[x, from[1] - len / 2, from[2]]} castShadow>
            <capsuleGeometry args={[0.05 + rand(i + 3) * 0.04, len, 4, 10]} />
            {molassesMaterial}
          </mesh>
          <mesh position={[x, Math.max(0.1, from[1] - len - fall * 2), from[2] + 0.02]} scale={[1, 1.4, 1]}>
            <sphereGeometry args={[0.08, 16, 12]} />
            {molassesMaterial}
          </mesh>
        </group>
      );
    })}
  </group>
);

export const Debris: React.FC<{ t: number; origin: V }> = ({ t, origin }) => (
  <group>
    {Array.from({ length: 46 }, (_, i) => {
      const a = (rand(i) - 0.5) * 2.6;
      const v = 5 + rand(i + 1) * 9;
      const y = origin[1] + (rand(i + 2) * 8 + 1) * t - 6 * t * t;
      const s = 0.15 + rand(i + 3) * 0.45;
      return (
        <mesh key={i} position={[origin[0] + Math.sin(a) * v * t, Math.max(0.1, y), origin[2] + Math.cos(a) * v * t]} rotation={[t * 7 * rand(i + 4), t * 5 * rand(i + 5), 0]} castShadow>
          {i % 3 === 0 ? <sphereGeometry args={[s * 0.7, 12, 10]} /> : <boxGeometry args={[s * 1.6, s, 0.08]} />}
          {i % 3 === 0 ? molassesMaterial : <meshStandardMaterial color="#8d969d" metalness={0.4} roughness={0.5} />}
        </mesh>
      );
    })}
  </group>
);

const Lamp: React.FC<{ p: V; on: boolean }> = ({ p, on }) => (
  <group position={p}>
    <Box p={[0, 1.6, 0]} s={[0.12, 3.2, 0.12]} color="#22262b" />
    <mesh position={[0, 3.35, 0]}>
      <sphereGeometry args={[0.22, 16, 12]} />
      <meshStandardMaterial color="#ffe7ad" emissive={on ? "#ffc65c" : "#000"} emissiveIntensity={2} />
    </mesh>
    {on && <pointLight position={[0, 3.1, 0.3]} color="#ffbe63" intensity={14} distance={9} />}
  </group>
);

export const Crate: React.FC<{ p: V; s?: number; ry?: number }> = ({ p, s = 0.9, ry = 0.3 }) => <Box p={[p[0], p[1] + s / 2, p[2]]} s={[s, s, s]} color="#9c7045" ry={ry} />;

export const Barrel: React.FC<{ p: V; rz?: number }> = ({ p, rz = 0 }) => (
  <group position={[p[0], p[1] + 0.55, p[2]]} rotation={[0, 0, rz]}>
    <mesh castShadow receiveShadow>
      <cylinderGeometry args={[0.42, 0.42, 1.1, 20]} />
      <meshStandardMaterial color="#7a4a26" roughness={0.7} />
    </mesh>
    {[-0.32, 0.32].map((y) => (
      <mesh key={y} position={[0, y, 0]}>
        <cylinderGeometry args={[0.44, 0.44, 0.09, 20]} />
        <meshStandardMaterial color="#33373c" metalness={0.6} roughness={0.4} />
      </mesh>
    ))}
  </group>
);

export const Street: React.FC<{ night?: boolean }> = ({ night = false }) => {
  const cobble = useMemo(
    () =>
      canvasTexture(256, 256, (c) => {
        c.fillStyle = "#55504b";
        c.fillRect(0, 0, 256, 256);
        for (let r = 0; r < 8; r++)
          for (let i = -1; i < 8; i++) {
            const g = 105 + rand(r * 11 + i) * 55;
            c.fillStyle = `rgb(${g},${g - 8},${g - 16})`;
            c.beginPath();
            c.roundRect(i * 36 + (r % 2) * 18 + 2, r * 32 + 2, 32, 28, 9);
            c.fill();
          }
      }, [14, 22]),
    [],
  );
  const colors = ["#a4503a", "#8a5a44", "#b06a45", "#7d4038"];
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 60]} />
        <meshStandardMaterial map={cobble} roughness={0.9} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) =>
        ([-1, 1] as const).map((side) => (
          <Building key={`${i}${side}`} x={side * 6.2} z={-12 + i * 4.2} h={5 + rand(i * 3 + side) * 3.5} color={colors[(i + (side > 0 ? 2 : 0)) % 4]} side={side} lit={night} />
        )),
      )}
      <Lamp p={[-4, 0, 1]} on={night} />
      <Lamp p={[4, 0, -4]} on={night} />
    </group>
  );
};

export const Court: React.FC = () => {
  const wood = "#6e4526";
  return (
    <group>
      <Box p={[0, -0.1, 0]} s={[16, 0.2, 16]} color="#8c6a48" />
      <Box p={[0, 4, -4]} s={[16, 8, 0.3]} color="#d9c6a0" />
      {[-5.5, -3.5, 3.5, 5.5].map((x) => (
        <mesh key={x} position={[x, 3.5, -3.5]} castShadow>
          <cylinderGeometry args={[0.35, 0.35, 7, 20]} />
          <meshStandardMaterial color="#efe6d2" />
        </mesh>
      ))}
      <Box p={[0, 0.9, -2]} s={[4.4, 1.8, 1]} color={wood} />
      <Box p={[0, 1.9, -2]} s={[4.8, 0.2, 1.3]} color="#4d2e18" />
    </group>
  );
};

export const Rig: React.FC<{ cam: V; look: V; fov: number; night?: boolean; sky: string }> = ({ cam, look, fov, night, sky }) => {
  const { camera, scene } = useThree();
  const c = camera as THREE.PerspectiveCamera;
  c.position.set(...cam);
  c.fov = fov;
  c.lookAt(...look);
  c.updateProjectionMatrix();
  scene.background = new THREE.Color(sky);
  scene.fog = new THREE.Fog(sky, 22, 55);
  return (
    <>
      <hemisphereLight args={[night ? "#5b74b8" : "#dcefff", night ? "#1a1420" : "#8a6a4a", night ? 2.1 : 1.6]} />
      <directionalLight
        position={[7, 12, 8]}
        color={night ? "#8aa4ff" : "#fff0d2"}
        intensity={night ? 1.8 : 2.4}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0004}
      />
    </>
  );
};
