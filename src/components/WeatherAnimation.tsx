import { useEffect, useRef } from 'react';
import type { WeatherSceneType, TimeOfDay } from '../utils/weatherHelpers';
import './WeatherAnimation.css';

interface WeatherAnimationProps {
  scene: WeatherSceneType;
  timeOfDay: TimeOfDay;
  label: string;
}

interface CloudPuff {
  dx: number;
  dy: number;
  r: number;
}

interface Cloud {
  x: number;
  y: number;
  speed: number;
  scale: number;
  opacity: number;
  puffs: CloudPuff[];
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  opacity: number;
  thickness: number;
}

interface Splash {
  x: number;
  y: number;
  radius: number;
  opacity: number;
}

interface SnowFlake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  opacity: number;
}

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
}

interface DustMote {
  x: number;
  y: number;
  r: number;
  speedX: number;
  speedY: number;
  phase: number;
}

interface LightningSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
}

function createCloud(width: number, height: number, layer: number): Cloud {
  const puffs: CloudPuff[] = [];
  const puffCount = 6;

  for (let i = 0; i < puffCount; i++) {
    const progress = i / (puffCount - 1) - 0.5;
    puffs.push({
      dx: progress * 95 + (Math.random() - 0.5) * 14,
      dy: Math.abs(progress) * 14 - 8 + (Math.random() - 0.5) * 8,
      r: 26 + (1 - Math.abs(progress)) * 20 + Math.random() * 8,
    });
  }

  return {
    x: Math.random() * (width + 240) - 120,
    y:
      layer === 0
        ? height * (0.16 + Math.random() * 0.18)
        : height * (0.3 + Math.random() * 0.22),
    speed: (layer === 0 ? 0.12 : 0.24) + Math.random() * 0.1,
    scale: (layer === 0 ? 0.85 : 1.15) + Math.random() * 0.25,
    opacity: layer === 0 ? 0.65 : 0.88,
    puffs,
  };
}

function generateLightning(
  startX: number,
  startY: number,
  endY: number
): LightningSegment[] {
  const segments: LightningSegment[] = [];
  let currX = startX;
  let currY = startY;
  const steps = 10;
  const stepY = (endY - startY) / steps;

  for (let i = 0; i < steps; i++) {
    const nextX = currX + (Math.random() - 0.48) * 34;
    const nextY = currY + stepY;
    segments.push({ x1: currX, y1: currY, x2: nextX, y2: nextY, width: 2.4 });

    if (i === 3 || i === 6) {
      let branchX = nextX;
      let branchY = nextY;
      const dir = Math.random() > 0.5 ? 1 : -1;
      for (let b = 0; b < 3; b++) {
        const bNextX = branchX + dir * (14 + Math.random() * 18);
        const bNextY = branchY + stepY * 0.85;
        segments.push({
          x1: branchX,
          y1: branchY,
          x2: bNextX,
          y2: bNextY,
          width: 1.1,
        });
        branchX = bNextX;
        branchY = bNextY;
      }
    }

    currX = nextX;
    currY = nextY;
  }

  return segments;
}

export function WeatherAnimation({
  scene,
  timeOfDay,
  label,
}: WeatherAnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.clientWidth || 700;
    let height = canvas.clientHeight || 140;

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(canvas);

    // Зорі
    const stars: Star[] = [];
    if (
      (timeOfDay === 'night' || timeOfDay === 'evening') &&
      (scene === 'clear' || scene === 'partly-cloudy')
    ) {
      const starCount =
        timeOfDay === 'night'
          ? scene === 'clear'
            ? 55
            : 24
          : scene === 'clear'
          ? 20
          : 10;

      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y:
            timeOfDay === 'evening'
              ? Math.random() * height * 0.45
              : Math.random() * height * 0.78,
          r: 0.6 + Math.random() * 1.4,
          baseAlpha:
            timeOfDay === 'night'
              ? 0.35 + Math.random() * 0.6
              : 0.18 + Math.random() * 0.32,
          twinkleSpeed: 0.02 + Math.random() * 0.04,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    // Хмари
    const clouds: Cloud[] = [];
    if (scene === 'partly-cloudy') {
      for (let i = 0; i < 5; i++) {
        clouds.push(createCloud(width, height, i % 2));
      }
    } else if (scene === 'cloudy') {
      for (let i = 0; i < 8; i++) {
        clouds.push(createCloud(width, height, i % 2));
      }
    } else if (scene === 'rain' || scene === 'thunderstorm') {
      for (let i = 0; i < 8; i++) {
        const c = createCloud(width, height, i % 2);
        c.y = height * (0.06 + Math.random() * 0.2);
        clouds.push(c);
      }
    } else if (scene === 'snow') {
      for (let i = 0; i < 6; i++) {
        const c = createCloud(width, height, 0);
        c.y = height * (0.06 + Math.random() * 0.18);
        clouds.push(c);
      }
    }

    // Дощ
    const rainDrops: RainDrop[] = [];
    const splashes: Splash[] = [];
    if (scene === 'rain' || scene === 'thunderstorm') {
      const count = scene === 'thunderstorm' ? 115 : 90;
      for (let i = 0; i < count; i++) {
        rainDrops.push({
          x: Math.random() * (width + 100),
          y: Math.random() * height,
          len: 12 + Math.random() * 14,
          speed: 8 + Math.random() * 7,
          opacity: 0.25 + Math.random() * 0.5,
          thickness: 0.8 + Math.random() * 1.1,
        });
      }
    }

    // Сніг
    const snowFlakes: SnowFlake[] = [];
    if (scene === 'snow') {
      for (let i = 0; i < 80; i++) {
        snowFlakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1.5 + Math.random() * 3.5,
          speedY: 0.6 + Math.random() * 1.3,
          swayAmp: 0.4 + Math.random() * 0.9,
          swaySpeed: 0.015 + Math.random() * 0.02,
          phase: Math.random() * Math.PI * 2,
          opacity: 0.4 + Math.random() * 0.55,
        });
      }
    }

    // Сонячні пилинки
    const dustMotes: DustMote[] = [];
    if (
      timeOfDay !== 'night' &&
      (scene === 'clear' || scene === 'partly-cloudy')
    ) {
      for (let i = 0; i < 24; i++) {
        dustMotes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1 + Math.random() * 2.2,
          speedX: (Math.random() - 0.5) * 0.25,
          speedY: -0.12 - Math.random() * 0.22,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    let rayAngle = 0;
    let timeTick = 0;
    let lightningTimer = 90;
    let flashOpacity = 0;
    let activeBolt: LightningSegment[] = [];
    let animationFrameId = 0;

    const drawSky = () => {
      const grad = ctx.createLinearGradient(0, 0, width, height);

      if (timeOfDay === 'morning') {
        // Ранок: Прохолодний синій -> Світанкове золото (без рожевого)
        if (scene === 'clear') {
          grad.addColorStop(0, '#0f2b5c');
          grad.addColorStop(0.4, '#255294');
          grad.addColorStop(0.75, '#5b92e5');
          grad.addColorStop(0.92, '#e0a955');
          grad.addColorStop(1, '#fde047');
        } else if (scene === 'partly-cloudy') {
          grad.addColorStop(0, '#132850');
          grad.addColorStop(0.55, '#3b6cb5');
          grad.addColorStop(0.88, '#93bce8');
          grad.addColorStop(1, '#fcd34d');
        } else if (scene === 'cloudy' || scene === 'fog') {
          grad.addColorStop(0, '#2e3a52');
          grad.addColorStop(0.6, '#475569');
          grad.addColorStop(1, '#cbd5e1');
        } else {
          grad.addColorStop(0, '#1e293b');
          grad.addColorStop(0.6, '#334155');
          grad.addColorStop(1, '#475569');
        }
      } else if (timeOfDay === 'day') {
        // День: Насичена блакить
        if (scene === 'clear') {
          grad.addColorStop(0, '#0369a1');
          grad.addColorStop(0.45, '#0284c7');
          grad.addColorStop(0.85, '#38bdf8');
          grad.addColorStop(1, '#bae6fd');
        } else if (scene === 'partly-cloudy') {
          grad.addColorStop(0, '#1d4ed8');
          grad.addColorStop(0.5, '#3b82f6');
          grad.addColorStop(1, '#93c5fd');
        } else if (scene === 'cloudy' || scene === 'fog') {
          grad.addColorStop(0, '#475569');
          grad.addColorStop(0.55, '#64748b');
          grad.addColorStop(1, '#94a3b8');
        } else {
          grad.addColorStop(0, '#1e293b');
          grad.addColorStop(0.55, '#334155');
          grad.addColorStop(1, '#475569');
        }
      } else if (timeOfDay === 'evening') {
        // Вечір: Холодні сутінки, сталево-сині відтінки (без рожевого)
        if (scene === 'clear') {
          grad.addColorStop(0, '#0b132b');
          grad.addColorStop(0.45, '#1c2541');
          grad.addColorStop(0.78, '#334155');
          grad.addColorStop(0.95, '#5c6b73');
          grad.addColorStop(1, '#7a8c99');
        } else if (scene === 'partly-cloudy') {
          grad.addColorStop(0, '#0a1128');
          grad.addColorStop(0.5, '#1b2a4a');
          grad.addColorStop(0.85, '#344966');
          grad.addColorStop(1, '#4b6584');
        } else if (scene === 'cloudy' || scene === 'fog') {
          grad.addColorStop(0, '#1e293b');
          grad.addColorStop(0.55, '#334155');
          grad.addColorStop(1, '#475569');
        } else {
          grad.addColorStop(0, '#0f172a');
          grad.addColorStop(0.55, '#1e1b4b');
          grad.addColorStop(1, '#334155');
        }
      } else {
        // Ніч: Глибокий темно-синій
        if (scene === 'clear') {
          grad.addColorStop(0, '#020617');
          grad.addColorStop(0.55, '#0f172a');
          grad.addColorStop(1, '#1e1b4b');
        } else if (scene === 'partly-cloudy') {
          grad.addColorStop(0, '#090d16');
          grad.addColorStop(0.55, '#172033');
          grad.addColorStop(1, '#26334d');
        } else {
          grad.addColorStop(0, '#020617');
          grad.addColorStop(0.55, '#0f172a');
          grad.addColorStop(1, '#1e293b');
        }
      }

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    };

    const drawStars = () => {
      for (const star of stars) {
        const twinkle =
          0.6 + 0.4 * Math.sin(timeTick * star.twinkleSpeed + star.phase);
        const alpha = star.baseAlpha * twinkle;

        ctx.fillStyle = `rgba(248, 250, 252, ${alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();

        if (star.r > 1.45) {
          ctx.strokeStyle = `rgba(226, 232, 240, ${alpha * 0.65})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(star.x - star.r * 2.4, star.y);
          ctx.lineTo(star.x + star.r * 2.4, star.y);
          ctx.moveTo(star.x, star.y - star.r * 2.4);
          ctx.lineTo(star.x, star.y + star.r * 2.4);
          ctx.stroke();
        }
      }
    };

    const drawMoon = (moonX: number, moonY: number, intensity: number) => {
      const halo = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 105);
      halo.addColorStop(0, `rgba(226, 232, 240, ${0.42 * intensity})`);
      halo.addColorStop(0.35, `rgba(148, 163, 184, ${0.18 * intensity})`);
      halo.addColorStop(1, 'rgba(148, 163, 184, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 105, 0, Math.PI * 2);
      ctx.fill();

      const radius = 19;
      const discGrad = ctx.createRadialGradient(
        moonX - 5,
        moonY - 5,
        2,
        moonX,
        moonY,
        radius
      );
      discGrad.addColorStop(0, '#ffffff');
      discGrad.addColorStop(0.75, '#e2e8f0');
      discGrad.addColorStop(1, '#cbd5e1');

      ctx.fillStyle = discGrad;
      ctx.beginPath();
      ctx.arc(moonX, moonY, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(moonX, moonY, radius, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = 'rgba(148, 163, 184, 0.32)';
      ctx.beginPath();
      ctx.arc(moonX - 6, moonY - 4, 4.5, 0, Math.PI * 2);
      ctx.arc(moonX + 6, moonY + 5, 5.5, 0, Math.PI * 2);
      ctx.arc(moonX + 3, moonY - 8, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawSun = (
      sunX: number,
      sunY: number,
      intensity: number,
      phase: 'morning' | 'day' | 'evening'
    ) => {
      rayAngle += 0.0025;

      const rayColor =
        phase === 'evening'
          ? '161, 181, 201'
          : phase === 'morning'
          ? '253, 216, 105'
          : '254, 240, 138';

      ctx.save();
      ctx.translate(sunX, sunY);
      ctx.rotate(rayAngle);
      const rayCount = 12;
      for (let i = 0; i < rayCount; i++) {
        ctx.rotate((Math.PI * 2) / rayCount);
        const rayGrad = ctx.createLinearGradient(0, 0, 170, 0);
        rayGrad.addColorStop(0, `rgba(${rayColor}, ${0.25 * intensity})`);
        rayGrad.addColorStop(1, `rgba(${rayColor}, 0)`);
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(170, -24);
        ctx.lineTo(170, 24);
        ctx.lineTo(0, 6);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      const halo = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 130);
      if (phase === 'evening') {
        halo.addColorStop(0, `rgba(226, 232, 240, ${0.85 * intensity})`);
        halo.addColorStop(0.3, `rgba(186, 204, 222, ${0.45 * intensity})`);
        halo.addColorStop(0.7, `rgba(148, 163, 184, ${0.12 * intensity})`);
        halo.addColorStop(1, 'rgba(148, 163, 184, 0)');
      } else if (phase === 'morning') {
        halo.addColorStop(0, `rgba(255, 253, 225, ${0.95 * intensity})`);
        halo.addColorStop(0.25, `rgba(253, 216, 105, ${0.62 * intensity})`);
        halo.addColorStop(0.65, `rgba(224, 169, 85, ${0.2 * intensity})`);
        halo.addColorStop(1, 'rgba(224, 169, 85, 0)');
      } else {
        halo.addColorStop(0, `rgba(255, 251, 235, ${0.95 * intensity})`);
        halo.addColorStop(0.22, `rgba(253, 224, 71, ${0.6 * intensity})`);
        halo.addColorStop(0.55, `rgba(251, 191, 36, ${0.2 * intensity})`);
        halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
      }

      ctx.fillStyle =
        phase === 'evening'
          ? '#e2e8f0'
          : phase === 'morning'
          ? '#fef08a'
          : '#fef9c3';
      ctx.beginPath();
      ctx.arc(sunX, sunY, phase === 'day' ? 20 : 21, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawCloud = (cloud: Cloud) => {
      cloud.x += cloud.speed;
      if (cloud.x - 140 > width) {
        cloud.x = -140;
      }

      ctx.save();
      ctx.translate(cloud.x, cloud.y);
      ctx.scale(cloud.scale, cloud.scale);

      const isStormy = scene === 'rain' || scene === 'thunderstorm';

      for (const puff of cloud.puffs) {
        const g = ctx.createRadialGradient(
          puff.dx,
          puff.dy - puff.r * 0.25,
          puff.r * 0.1,
          puff.dx,
          puff.dy,
          puff.r
        );

        if (isStormy || timeOfDay === 'night') {
          const flashBoost = flashOpacity * 0.35;
          g.addColorStop(
            0,
            `rgba(${100 + flashBoost * 120}, ${116 + flashBoost * 120}, ${
              139 + flashBoost * 110
            }, ${cloud.opacity})`
          );
          g.addColorStop(0.65, `rgba(51, 65, 85, ${cloud.opacity * 0.85})`);
          g.addColorStop(1, 'rgba(30, 41, 59, 0)');
        } else if (timeOfDay === 'evening') {
          g.addColorStop(0, `rgba(203, 213, 225, ${cloud.opacity})`);
          g.addColorStop(0.6, `rgba(148, 163, 184, ${cloud.opacity * 0.7})`);
          g.addColorStop(1, 'rgba(71, 85, 105, 0)');
        } else if (timeOfDay === 'morning') {
          g.addColorStop(0, `rgba(255, 253, 235, ${cloud.opacity})`);
          g.addColorStop(0.6, `rgba(244, 218, 164, ${cloud.opacity * 0.72})`);
          g.addColorStop(1, 'rgba(186, 140, 72, 0)');
        } else {
          g.addColorStop(0, `rgba(255, 255, 255, ${cloud.opacity})`);
          g.addColorStop(0.6, `rgba(226, 232, 240, ${cloud.opacity * 0.78})`);
          g.addColorStop(1, 'rgba(148, 163, 184, 0)');
        }

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(puff.dx, puff.dy, puff.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const drawFog = () => {
      for (let layer = 0; layer < 4; layer++) {
        const baseY = height * (0.32 + layer * 0.16);
        const speed = (layer % 2 === 0 ? 1 : -1) * (0.012 + layer * 0.004);
        const alphaBase = timeOfDay === 'night' ? 0.14 : 0.22;
        const fogGrad = ctx.createLinearGradient(0, baseY - 24, 0, baseY + 30);
        fogGrad.addColorStop(0, 'rgba(241, 245, 249, 0)');
        fogGrad.addColorStop(
          0.5,
          `rgba(241, 245, 249, ${alphaBase + layer * 0.05})`
        );
        fogGrad.addColorStop(1, 'rgba(241, 245, 249, 0)');

        ctx.fillStyle = fogGrad;
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 24) {
          const waveY =
            baseY +
            Math.sin(x * 0.012 + timeTick * speed + layer * 1.7) * 10;
          ctx.lineTo(x, waveY);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fill();
      }
    };

    // Варіант 3: Силуети далеких пагорбів із туманом у низинах
    const drawRollingHills = () => {
      const isNight = timeOfDay === 'night';
      const isEvening = timeOfDay === 'evening';
      const isMorning = timeOfDay === 'morning';

      // 1. Дальні пагорби
      let farHillColor = '#121f3d';
      if (isNight) farHillColor = '#060a14';
      else if (isEvening) farHillColor = '#162238';
      else if (isMorning) farHillColor = '#243a61';
      else farHillColor = '#1d416b';

      ctx.fillStyle = farHillColor;
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 12) {
        const hillY =
          height -
          18 +
          Math.sin(x * 0.006) * 9 +
          Math.cos(x * 0.014) * 4;
        ctx.lineTo(x, hillY);
      }
      ctx.lineTo(width, height);
      ctx.fill();

      // Димка/туман між грядами пагорбів
      const mistGrad = ctx.createLinearGradient(0, height - 16, 0, height);
      const mistOpacity = isMorning ? 0.38 : isEvening ? 0.16 : isNight ? 0.12 : 0.2;
      mistGrad.addColorStop(0, `rgba(219, 234, 254, ${mistOpacity})`);
      mistGrad.addColorStop(1, 'rgba(219, 234, 254, 0)');
      ctx.fillStyle = mistGrad;
      ctx.fillRect(0, height - 16, width, 16);

      // 2. Ближчі пагорби (передній план)
      let nearHillColor = '#0b162e';
      if (isNight) nearHillColor = '#03050a';
      else if (isEvening) nearHillColor = '#0e1628';
      else if (isMorning) nearHillColor = '#152445';
      else nearHillColor = '#102a4d';

      ctx.fillStyle = nearHillColor;
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 12) {
        const hillY =
          height -
          11 +
          Math.sin(x * 0.008 + 1.6) * 6 +
          Math.sin(x * 0.018) * 3;
        ctx.lineTo(x, hillY);
      }
      ctx.lineTo(width, height);
      ctx.fill();
    };

    const drawRainAndSplashes = () => {
      ctx.lineCap = 'round';
      for (const drop of rainDrops) {
        drop.x -= drop.speed * 0.22;
        drop.y += drop.speed;

        if (drop.y > height - 6) {
          if (drop.thickness > 1.3 && Math.random() > 0.45) {
            splashes.push({
              x: drop.x,
              y: height - 5,
              radius: 1,
              opacity: 0.55,
            });
          }
          drop.y = -drop.len;
          drop.x = Math.random() * (width + 80);
        }

        const dropGrad = ctx.createLinearGradient(
          drop.x,
          drop.y,
          drop.x - drop.len * 0.22,
          drop.y + drop.len
        );
        dropGrad.addColorStop(0, 'rgba(186, 230, 253, 0)');
        dropGrad.addColorStop(1, `rgba(186, 230, 253, ${drop.opacity})`);

        ctx.strokeStyle = dropGrad;
        ctx.lineWidth = drop.thickness;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - drop.len * 0.22, drop.y + drop.len);
        ctx.stroke();
      }

      for (let i = splashes.length - 1; i >= 0; i--) {
        const s = splashes[i];
        s.radius += 0.45;
        s.opacity -= 0.035;
        if (s.opacity <= 0) {
          splashes.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(186, 230, 253, ${s.opacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(s.x, s.y, s.radius, s.radius * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const drawSnow = () => {
      for (const flake of snowFlakes) {
        flake.phase += flake.swaySpeed;
        flake.x += Math.sin(flake.phase) * flake.swayAmp;
        flake.y += flake.speedY;

        if (flake.y > height + 6) {
          flake.y = -6;
          flake.x = Math.random() * width;
        }

        const g = ctx.createRadialGradient(
          flake.x,
          flake.y,
          0,
          flake.x,
          flake.y,
          flake.r
        );
        g.addColorStop(0, `rgba(255, 255, 255, ${flake.opacity})`);
        g.addColorStop(0.6, `rgba(241, 245, 249, ${flake.opacity * 0.6})`);
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawDustMotes = () => {
      for (const m of dustMotes) {
        m.phase += 0.02;
        m.x += m.speedX + Math.sin(m.phase) * 0.15;
        m.y += m.speedY;
        if (m.y < -5) {
          m.y = height + 5;
          m.x = Math.random() * width;
        }

        const alpha = 0.25 + Math.sin(m.phase) * 0.2;
        ctx.fillStyle = `rgba(254, 249, 195, ${Math.max(0.05, alpha)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawThunderstorm = () => {
      lightningTimer -= 1;
      if (lightningTimer <= 0) {
        lightningTimer = 110 + Math.floor(Math.random() * 140);
        flashOpacity = 0.85;
        const boltX = width * (0.48 + Math.random() * 0.42);
        activeBolt = generateLightning(boltX, height * 0.18, height * 0.95);
      }

      if (flashOpacity > 0.01) {
        ctx.fillStyle = `rgba(224, 231, 255, ${flashOpacity * 0.28})`;
        ctx.fillRect(0, 0, width, height);

        if (flashOpacity > 0.35 && activeBolt.length > 0) {
          ctx.save();
          ctx.shadowColor = '#818cf8';
          ctx.shadowBlur = 14;
          for (const seg of activeBolt) {
            ctx.strokeStyle = `rgba(254, 249, 195, ${flashOpacity})`;
            ctx.lineWidth = seg.width;
            ctx.beginPath();
            ctx.moveTo(seg.x1, seg.y1);
            ctx.lineTo(seg.x2, seg.y2);
            ctx.stroke();
          }
          ctx.restore();
        }

        flashOpacity *= 0.86;
      }
    };

    const renderCelestial = (intensity: number) => {
      if (timeOfDay === 'morning') {
        drawSun(width * 0.83, height * 0.62, intensity, 'morning');
        drawDustMotes();
      } else if (timeOfDay === 'day') {
        drawSun(width * 0.82, height * 0.3, intensity, 'day');
        drawDustMotes();
      } else if (timeOfDay === 'evening') {
        drawStars();
        drawSun(width * 0.83, height * 0.66, intensity * 0.9, 'evening');
        drawDustMotes();
      } else {
        drawStars();
        drawMoon(width * 0.82, height * 0.36, intensity);
      }
    };

    const render = () => {
      timeTick += 1;
      ctx.clearRect(0, 0, width, height);

      drawSky();

      if (scene === 'clear') {
        renderCelestial(1);
      } else if (scene === 'partly-cloudy') {
        renderCelestial(0.85);
        clouds.forEach(drawCloud);
      } else if (scene === 'cloudy') {
        clouds.forEach(drawCloud);
      } else if (scene === 'fog') {
        drawFog();
      } else if (scene === 'rain') {
        clouds.forEach(drawCloud);
      } else if (scene === 'snow') {
        clouds.forEach(drawCloud);
      } else if (scene === 'thunderstorm') {
        drawThunderstorm();
        clouds.forEach(drawCloud);
      }

      // Малюємо пагорби та димку на горизонті
      drawRollingHills();

      // Опади поверх пагорбів
      if (scene === 'rain' || scene === 'thunderstorm') {
        drawRainAndSplashes();
      } else if (scene === 'snow') {
        drawSnow();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [scene, timeOfDay]);

  return (
    <canvas
      ref={canvasRef}
      className="weather-animation-canvas"
      role="img"
      aria-label={label}
    />
  );
}