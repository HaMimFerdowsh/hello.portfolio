import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Hand-printed halftone & grain 3x3x3 Rubik's Cube Hero Component.
 * - Colors: Red #E8503A, Blue #3B6BB5, Cream #EFE9DC
 * - Starts scrambled on load, waits 2 seconds, then auto-solves layer-by-layer
 * - Fades in "Hello, I'm Ha-Mim" once solved
 * - Subtle mouse-tilt parallax & responsive WebGL canvas
 */

const CUBE_COLORS = {
  red: '#E8503A',
  blue: '#3B6BB5',
  cream: '#EFE9DC',
  ink: '#0F1115',
};

function createHalftoneStickerTexture(hexColor, seed = 1) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Dark hand-inked plastic border
  ctx.fillStyle = '#0D0F14';
  ctx.fillRect(0, 0, size, size);

  // Deterministic PRNG for organic print grain
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  // Slightly rough hand-printed rounded sticker shape
  const pad = 16;
  const r = 24;
  const w = size - pad * 2;
  const h = size - pad * 2;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(pad + r, pad);
  ctx.lineTo(pad + w - r, pad + (rand() - 0.5) * 2);
  ctx.quadraticCurveTo(pad + w, pad, pad + w, pad + r);
  ctx.lineTo(pad + w + (rand() - 0.5) * 2, pad + h - r);
  ctx.quadraticCurveTo(pad + w, pad + h, pad + w - r, pad + h);
  ctx.lineTo(pad + r, pad + h + (rand() - 0.5) * 2);
  ctx.quadraticCurveTo(pad, pad + h, pad, pad + h - r);
  ctx.lineTo(pad + (rand() - 0.5) * 2, pad + r);
  ctx.quadraticCurveTo(pad, pad, pad + r, pad);
  ctx.closePath();
  ctx.clip();

  // Base pigment fill
  ctx.fillStyle = hexColor;
  ctx.fillRect(pad, pad, w, h);

  // Subtle screen-print gradient variation
  const grad = ctx.createLinearGradient(pad, pad, size - pad, size - pad);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
  grad.addColorStop(0.5, 'rgba(0, 0, 0, 0)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0.14)');
  ctx.fillStyle = grad;
  ctx.fillRect(pad, pad, w, h);

  // Angled halftone dot matrix
  ctx.save();
  ctx.translate(size / 2, size / 2);
  ctx.rotate(Math.PI / 6);
  const step = 9;
  for (let gx = -size; gx < size; gx += step) {
    for (let gy = -size; gy < size; gy += step) {
      const dist = Math.hypot(gx, gy) / (size * 0.72);
      const dotR = 1.05 + dist * 0.95 + (rand() - 0.5) * 0.4;
      ctx.fillStyle =
        hexColor === CUBE_COLORS.cream
          ? 'rgba(24, 24, 28, 0.09)'
          : 'rgba(15, 17, 21, 0.16)';
      ctx.beginPath();
      ctx.arc(gx, gy, Math.max(0.5, dotR), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Paper / risograph ink grain & tiny speckles
  for (let i = 0; i < 950; i++) {
    const px = pad + rand() * w;
    const py = pad + rand() * h;
    const dotSize = rand() < 0.85 ? 1.2 : 2.1;
    ctx.fillStyle =
      rand() > 0.45 ? 'rgba(15, 17, 21, 0.11)' : 'rgba(255, 252, 244, 0.12)';
    ctx.fillRect(px, py, dotSize, dotSize);
  }

  // Slight worn ink scuffs along edges
  ctx.strokeStyle = 'rgba(15, 17, 21, 0.24)';
  ctx.lineWidth = 3;
  ctx.strokeRect(pad + 1, pad + 1, w - 2, h - 2);

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function generateScrambleMoves(count = 9) {
  const axes = ['x', 'y', 'z'];
  const layers = [-1, 0, 1];
  const dirs = [1, -1];
  const moves = [];

  for (let i = 0; i < count; i++) {
    let axis = axes[Math.floor(Math.random() * axes.length)];
    let layer = layers[Math.floor(Math.random() * layers.length)];
    let dir = dirs[Math.floor(Math.random() * dirs.length)];

    // Avoid immediate inverse or redundant consecutive turn on same axis & layer
    if (moves.length > 0) {
      const prev = moves[moves.length - 1];
      while (axis === prev.axis && layer === prev.layer) {
        axis = axes[Math.floor(Math.random() * axes.length)];
        layer = layers[Math.floor(Math.random() * layers.length)];
      }
    }

    moves.push({ axis, layer, dir });
  }

  return moves;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function RubiksCubeHero({
  className = '',
  showGreeting = true,
  onSolvedChange,
}) {
  const mountRef = useRef(null);
  const replayFnRef = useRef(null);
  const [isSolved, setIsSolved] = useState(false);
  const [statusLabel, setStatusLabel] = useState('Scrambled · Solving soon');

  useEffect(() => {
    if (onSolvedChange) onSolvedChange(isSolved);
  }, [isSolved, onSolvedChange]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 9.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Warm studio + crisp rim lighting for dark background
    const ambientLight = new THREE.AmbientLight('#FFF7EB', 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#FFE6C4', 1.65);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#7AA6E8', 0.75);
    fillLight.position.set(-6, -3, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight('#F5B83D', 0.55);
    rimLight.position.set(0, 5, -6);
    scene.add(rimLight);

    // Outer tilt group for mouse parallax + idle float
    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.set(0.46, -0.64, 0.08);
    scene.add(tiltGroup);

    // Inner cube group holding all 27 cubies
    const cubeGroup = new THREE.Group();
    tiltGroup.add(cubeGroup);

    // Generate halftone textures once
    const texRed = createHalftoneStickerTexture(CUBE_COLORS.red, 11);
    const texBlue = createHalftoneStickerTexture(CUBE_COLORS.blue, 23);
    const texCream = createHalftoneStickerTexture(CUBE_COLORS.cream, 37);

    const matInner = new THREE.MeshStandardMaterial({
      color: '#0D0F14',
      roughness: 0.92,
      metalness: 0.05,
    });

    const makeStickerMat = (texture) =>
      new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.78,
        metalness: 0.04,
      });

    const matRed = makeStickerMat(texRed);
    const matBlue = makeStickerMat(texBlue);
    const matCream = makeStickerMat(texCream);

    const cubieGeo = new THREE.BoxGeometry(0.93, 0.93, 0.93);
    const cubies = [];

    const buildSolvedCubies = () => {
      cubies.forEach((c) => cubeGroup.remove(c));
      cubies.length = 0;

      for (let x = -1; x <= 1; x++) {
        for (let y = -1; y <= 1; y++) {
          for (let z = -1; z <= 1; z++) {
            // BoxGeometry material order: +X, -X, +Y, -Y, +Z, -Z
            const materials = [
              x === 1 ? matRed : matInner,
              x === -1 ? matRed : matInner,
              y === 1 ? matCream : matInner,
              y === -1 ? matCream : matInner,
              z === 1 ? matBlue : matInner,
              z === -1 ? matBlue : matInner,
            ];
            const mesh = new THREE.Mesh(cubieGeo, materials);
            mesh.position.set(x, y, z);
            cubeGroup.add(mesh);
            cubies.push(mesh);
          }
        }
      }
    };

    const snapCubieTransform = (cubie) => {
      cubie.position.set(
        Math.round(cubie.position.x),
        Math.round(cubie.position.y),
        Math.round(cubie.position.z)
      );
      // Orthogonalize rotation to nearest 90-degree step
      const euler = new THREE.Euler().setFromQuaternion(cubie.quaternion, 'XYZ');
      const snapAngle = (a) => Math.round(a / (Math.PI / 2)) * (Math.PI / 2);
      cubie.rotation.set(
        snapAngle(euler.x),
        snapAngle(euler.y),
        snapAngle(euler.z)
      );
      cubie.updateMatrix();
    };

    const applyInstantMove = ({ axis, layer, dir }) => {
      const pivot = new THREE.Group();
      cubeGroup.add(pivot);

      const affected = cubies.filter(
        (c) => Math.round(c.position[axis]) === layer
      );
      affected.forEach((c) => pivot.attach(c));
      pivot.rotation[axis] = dir * (Math.PI / 2);
      pivot.updateMatrixWorld(true);

      affected.forEach((c) => {
        cubeGroup.attach(c);
        snapCubieTransform(c);
      });
      cubeGroup.remove(pivot);
    };

    // Animation state
    let activePivot = null;
    let activeMove = null;
    let moveStartTime = 0;
    let solveQueue = [];
    let isAnimatingSolve = false;
    let startDelayTimer = null;
    let betweenMoveTimer = null;
    let disposed = false;

    const MOVE_DURATION = prefersReducedMotion ? 90 : 300;
    const MOVE_GAP = prefersReducedMotion ? 10 : 35;

    const beginNextSolveMove = () => {
      if (disposed) return;
      if (solveQueue.length === 0) {
        isAnimatingSolve = false;
        setIsSolved(true);
        setStatusLabel('Solved');
        return;
      }

      activeMove = solveQueue.shift();
      activePivot = new THREE.Group();
      cubeGroup.add(activePivot);

      const affected = cubies.filter(
        (c) => Math.round(c.position[activeMove.axis]) === activeMove.layer
      );
      affected.forEach((c) => activePivot.attach(c));
      moveStartTime = performance.now();
    };

    const startScrambleAndAutoSolve = () => {
      clearTimeout(startDelayTimer);
      clearTimeout(betweenMoveTimer);

      if (activePivot) {
        [...activePivot.children].forEach((c) => {
          cubeGroup.attach(c);
          snapCubieTransform(c);
        });
        cubeGroup.remove(activePivot);
        activePivot = null;
      }

      activeMove = null;
      isAnimatingSolve = false;
      setIsSolved(false);
      setStatusLabel('Scrambled · Solving in 2s');

      buildSolvedCubies();

      const scramble = generateScrambleMoves(9);
      scramble.forEach(applyInstantMove);

      // Replay scramble moves in reverse to solve back to original state
      solveQueue = [...scramble]
        .reverse()
        .map((m) => ({ ...m, dir: -m.dir }));

      startDelayTimer = setTimeout(() => {
        if (disposed) return;
        isAnimatingSolve = true;
        setStatusLabel('Auto-solving...');
        beginNextSolveMove();
      }, 2000);
    };

    replayFnRef.current = startScrambleAndAutoSolve;
    startScrambleAndAutoSolve();

    // Pointer tracking for subtle mouse-tilt
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.45)));
      targetMouse.x = nx;
      targetMouse.y = ny;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Responsive ResizeObserver
    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      // Pull camera slightly further back on narrow viewports
      camera.position.z = w < 340 ? 10.2 : 9.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Main render loop
    let rafId = 0;
    const baseRotX = 0.46;
    const baseRotY = -0.64;
    const baseRotZ = 0.08;

    const animate = (now) => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);

      // Smooth mouse tilt + gentle idle float
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.06;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.06;

      const t = now * 0.001;
      const floatY = prefersReducedMotion ? 0 : Math.sin(t * 1.35) * 0.08;
      const idleRotY = prefersReducedMotion ? 0 : Math.sin(t * 0.65) * 0.06;

      tiltGroup.position.y = floatY;
      tiltGroup.rotation.x = baseRotX + currentMouse.y * 0.22;
      tiltGroup.rotation.y = baseRotY + currentMouse.x * 0.28 + idleRotY;
      tiltGroup.rotation.z = baseRotZ - currentMouse.x * 0.05;

      // Active layer rotation
      if (isAnimatingSolve && activePivot && activeMove) {
        const elapsed = now - moveStartTime;
        const rawProgress = Math.min(1, elapsed / MOVE_DURATION);
        const eased = easeInOutCubic(rawProgress);

        activePivot.rotation[activeMove.axis] =
          activeMove.dir * (Math.PI / 2) * eased;

        if (rawProgress >= 1) {
          activePivot.rotation[activeMove.axis] =
            activeMove.dir * (Math.PI / 2);
          activePivot.updateMatrixWorld(true);

          const children = [...activePivot.children];
          children.forEach((c) => {
            cubeGroup.attach(c);
            snapCubieTransform(c);
          });
          cubeGroup.remove(activePivot);
          activePivot = null;
          activeMove = null;

          betweenMoveTimer = setTimeout(beginNextSolveMove, MOVE_GAP);
        }
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(startDelayTimer);
      clearTimeout(betweenMoveTimer);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      cubieGeo.dispose();
      texRed.dispose();
      texBlue.dispose();
      texCream.dispose();
      matInner.dispose();
      matRed.dispose();
      matBlue.dispose();
      matCream.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-2xl bg-[#0F1115] ${className}`}
    >
      <div className="relative flex w-full flex-col items-center gap-3 lg:flex-row lg:items-center lg:justify-center lg:gap-4">
        {/* 3D Cube Viewport */}
        <div
          ref={mountRef}
          className="h-[270px] w-[270px] shrink-0 cursor-grab active:cursor-grabbing sm:h-[310px] sm:w-[310px]"
          aria-label="Interactive 3D Rubik's cube animation"
        />

        {/* Greeting fade-in next to the cube when solved */}
        {showGreeting && (
          <div
            className={`pointer-events-none shrink-0 flex flex-col items-center text-center transition-all duration-700 ease-out lg:items-start lg:text-left ${
              isSolved
                ? 'translate-y-0 opacity-100'
                : 'translate-y-3 opacity-0'
            }`}
            aria-live="polite"
          >
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5B83D]">
              // cube solved
            </span>
            <p className="mt-1.5 whitespace-nowrap font-sans text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Hello, I&apos;m Ha-Mim
            </p>
          </div>
        )}
      </div>

      {/* Subtle status & replay pill */}
      <div className="mt-2 flex items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#161A22] px-3 py-1 font-mono text-[11px] text-slate-400">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isSolved ? 'bg-emerald-400' : 'bg-[#F5B83D] animate-pulse'
            }`}
          />
          {statusLabel}
        </span>
        {isSolved && (
          <button
            type="button"
            onClick={() => replayFnRef.current?.()}
            className="rounded-full border border-[#F5B83D]/30 bg-[#161A22] px-3 py-1 font-mono text-[11px] text-[#F5B83D] transition hover:border-[#F5B83D] hover:bg-[#F5B83D]/10"
          >
            Replay
          </button>
        )}
      </div>
    </div>
  );
}
