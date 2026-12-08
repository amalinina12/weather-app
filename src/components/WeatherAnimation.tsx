import { useEffect, useRef } from 'react';
import type { WeatherSceneType } from '../utils/weatherHelpers';
import './WeatherAnimation.css';

interface WeatherAnimationProps {
  scene: WeatherSceneType;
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
  dark: boolean;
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
  maxRadius: number;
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

function createCloud(width: number, height: number, dark: boolean, layer: number): Cloud {
  const puffCount = 6;
  const puffs: CloudPuff[] = [];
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
    y: layer === 0 ? height * (0.2 + Math.random() * 0.22) : height * (0.35 + Math.random() * 0.28),
    speed: (layer === 0 ? 0.14 : 0.28) + Math.random() * 0.12,
    scale: (layer === 0 ? 0.85 : 1.15) + Math.random() * 0.25,
    opacity: layer === 0 ? 0.65 : 0.88,
    dark,
    puffs,
  };
}

function generateLightning(startX: number, startY: number, endY: number): LightningSegment[] {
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
        segments.push({ x1: branchX, y1: branchY, x2: bNextX, y2: bNextY, width: 1.1 });
        branchX = bNextX;
        branchY = bNextY;
      }
    }

    currX = nextX;
    currY = nextY;
  }

  return segments;
}

export function WeatherAnimation({ scene, label }: WeatherAnimationProps) {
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

    const clouds: Cloud[] = [];
    if (scene === 'partly-cloudy') {
      for (let i = 0; i < 5; i++) {
        clouds.push(createCloud(width, height, false, i % 2));
      }
    } else if (scene === 'cloudy') {
      for (let i = 0; i < 8; i++) {
        clouds.push(createCloud(width, height, false, i % 2));
      }
    } else if (scene === 'rain' || scene === 'thunderstorm') {
      for (let i = 0; i < 8; i++) {
        const c = createCloud(width, height, true, i % 2);
        c.y = height * (0.08 + Math.random() * 0.22);
        clouds.push(c);
      }
    } else if (scene === 'snow') {
      for (let i = 0; i < 6; i++) {
        const c = createCloud(width, height, false, 0);
        c.y = height * (0.08 + Math.random() * 0.2);
        clouds.push(c);
      }
    }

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

    const dustMotes: DustMote[] = [];
    if (scene === 'clear' || scene === 'partly-cloudy') {
      for (let i = 0; i < 28; i++) {
        dustMotes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1 + Math.random() * 2.2,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: -0.15 - Math.random() * 0.25,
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

      if (scene === 'clear') {
        grad.addColorStop(0, '#0c4a6e');
        grad.addColorStop(0.45, '#0284c7');
        grad.addColorStop(0.85, '#38bdf8');
        grad.addColorStop(1, '#bae6fd');
      } else if (scene === 'partly-cloudy') {
        grad.addColorStop(0, '#1e3a8a');
        grad.addColorStop(0.5, '#2563eb');
        grad.addColorStop(1, '#7dd3fc');
      } else if (scene === 'cloudy') {
        grad.addColorStop(0, '#334155');
        grad.addColorStop(0.55, '#475569');
        grad.addColorStop(1, '#64748b');
      } else if (scene === 'fog') {
        grad.addColorStop(0, '#475569');
        grad.addColorStop(0.5, '#64748b');
        grad.addColorStop(1, '#94a3b8');
      } else if (scene === 'rain') {
        grad.addColorStop(0, '#0f172a');
        grad.addColorStop(0.55, '#1e293b');
        grad.addColorStop(1, '#334155');
      } else if (scene === 'snow') {
        grad.addColorStop(0, '#1e293b');
        grad.addColorStop(0.55, '#334155');
        grad.addColorStop(1, '#475569');
      } else {
        grad.addColorStop(0, '#090d16');
        grad.addColorStop(0.5, '#17153b');
        grad.addColorStop(1, '#1e293b');
      }

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    };

    const drawSun = (sunX: number, sunY: number, intensity: number) => {
      rayAngle += 0.0025;

      ctx.save();
      ctx.translate(sunX, sunY);
      ctx.rotate(rayAngle);
      const rayCount = 12;
      for (let i = 0; i < rayCount; i++) {
        ctx.rotate((Math.PI * 2) / rayCount);
        const rayGrad = ctx.createLinearGradient(0, 0, 170, 0);
        rayGrad.addColorStop(0, `rgba(254, 240, 138, ${0.24 * intensity})`);
        rayGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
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

      const halo = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 125);
      halo.addColorStop(0, `rgba(255, 251, 235, ${0.95 * intensity})`);
      halo.addColorStop(0.22, `rgba(253, 224, 71, ${0.6 * intensity})`);
      halo.addColorStop(0.55, `rgba(251, 191, 36, ${0.2 * intensity})`);
      halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 125, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fef9c3';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 20, 0, Math.PI * 2);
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

      for (const puff of cloud.puffs) {
        const g = ctx.createRadialGradient(
          puff.dx,
          puff.dy - puff.r * 0.25,
          puff.r * 0.1,
          puff.dx,
          puff.dy,
          puff.r
        );

        if (cloud.dark) {
          const flashBoost = flashOpacity * 0.35;
          g.addColorStop(0, `rgba(${100 + flashBoost * 120}, ${116 + flashBoost * 120}, ${139 + flashBoost * 110}, ${cloud.opacity})`);
          g.addColorStop(0.65, `rgba(51, 65, 85, ${cloud.opacity * 0.85})`);
          g.addColorStop(1, 'rgba(30, 41, 59, 0)');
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
        const baseY = height * (0.32 + layer * 0.18);
        const speed = (layer % 2 === 0 ? 1 : -1) * (0.012 + layer * 0.004);
        const fogGrad = ctx.createLinearGradient(0, baseY - 26, 0, baseY + 34);
        fogGrad.addColorStop(0, 'rgba(241, 245, 249, 0)');
        fogGrad.addColorStop(0.5, `rgba(241, 245, 249, ${0.22 + layer * 0.06})`);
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

    const drawRainAndSplashes = () => {
      ctx.lineCap = 'round';
      for (const drop of rainDrops) {
        drop.x -= drop.speed * 0.22;
        drop.y += drop.speed;

        if (drop.y > height) {
          if (drop.thickness > 1.3 && Math.random() > 0.45) {
            splashes.push({
              x: drop.x,
              y: height - 3,
              radius: 1,
              maxRadius: 7 + Math.random() * 5,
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

    const render = () => {
      timeTick += 1;
      ctx.clearRect(0, 0, width, height);

      drawSky();

      if (scene === 'clear') {
        drawSun(width * 0.82, height * 0.38, 1);
        drawDustMotes();
      } else if (scene === 'partly-cloudy') {
        drawSun(width * 0.84, height * 0.32, 0.85);
        clouds.forEach(drawCloud);
        drawDustMotes();
      } else if (scene === 'cloudy') {
        clouds.forEach(drawCloud);
      } else if (scene === 'fog') {
        drawFog();
      } else if (scene === 'rain') {
        drawRainAndSplashes();
        clouds.forEach(drawCloud);
      } else if (scene === 'snow') {
        drawSnow();
        clouds.forEach(drawCloud);
      } else if (scene === 'thunderstorm') {
        drawThunderstorm();
        drawRainAndSplashes();
        clouds.forEach(drawCloud);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [scene]);

  return (
    <canvas
      ref={canvasRef}
      className="weather-animation-canvas"
      role="img"
      aria-label={label}
    />
  );
}