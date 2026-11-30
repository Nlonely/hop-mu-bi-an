import { useEffect, useRef } from 'react';

const H = 110;

if (typeof window !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
    if (typeof r === 'number') r = [r, r, r, r];
    const [tl, tr, br, bl] = r;
    this.moveTo(x + tl, y);
    this.lineTo(x + w - tr, y);
    this.arcTo(x + w, y, x + w, y + tr, tr);
    this.lineTo(x + w, y + h - br);
    this.arcTo(x + w, y + h, x + w - br, y + h, br);
    this.lineTo(x + bl, y + h);
    this.arcTo(x, y + h, x, y + h - bl, bl);
    this.lineTo(x, y + tl);
    this.arcTo(x, y, x + tl, y, tl);
    this.closePath();
    return this;
  };
}
const SKINS = ['#e8c39e', '#e8b48a', '#d9a066', '#f0c8a0', '#c98d5e'];
const SHIRTS = ['#22c55e', '#f59e0b', '#3b82f6', '#ef4444', '#8b5cf6', '#0ea5e9', '#f472b6'];
const PANTS = ['#3b82f6', '#22c55e', '#8b5cf6', '#64748b', '#ef4444', '#f59e0b'];

const HAIR = ['#5b3a1e', '#1c1917', '#f59e0b', '#78350f', '#9a3412', '#eab308'];

function drawChar(ctx, x, y, s, skin, shirt, pants, walk, dir, sit = false, hairIdx = 0) {
  const u = (v) => v * s;
  const hair = HAIR[hairIdx % HAIR.length];
  ctx.save();
  ctx.translate(x, y);
  if (dir < 0) ctx.scale(-1, 1);
  // shoes
  ctx.fillStyle = '#3f2d1d';
  ctx.fillRect(-u(4), -u(2), u(5), u(2));
  ctx.fillRect(u(1), -u(2), u(5), u(2));
  // legs
  ctx.fillStyle = pants;
  ctx.fillRect(-u(3), -u(5) + (sit ? 0 : walk * u(2)), u(6), u(4));
  ctx.fillRect(-u(3), -u(5) + (sit ? 0 : -walk * u(2)), u(6), u(4));
  ctx.fillRect(u(3) - u(6), -u(5) + (sit ? 0 : -walk * u(2)), u(6), u(4));
  // body (rounded shirt)
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.roundRect(-u(7), -u(16), u(14), u(12), u(3));
  ctx.fill();
  // body shading
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.beginPath();
  ctx.roundRect(-u(7), -u(6), u(14), u(2), u(2));
  ctx.fill();
  // arms
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(-u(10), -u(15) + (sit ? u(1) : walk * u(2)), u(4.5), u(9), u(2));
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(u(5.5), -u(15) + (sit ? u(1) : -walk * u(2)), u(4.5), u(9), u(2));
  ctx.fill();
  // hands
  ctx.fillStyle = skin;
  ctx.fillRect(-u(9.5), -u(6.5) + (sit ? u(1) : walk * u(2)), u(3.5), u(2));
  ctx.fillRect(u(6), -u(6.5) + (sit ? u(1) : -walk * u(2)), u(3.5), u(2));
  // head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(-u(5.5), -u(23), u(11), u(10), u(3));
  ctx.fill();
  // hair top (little bob)
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.roundRect(-u(6), -u(24), u(12), u(4.5), u(3));
  ctx.fill();
  ctx.fillRect(-u(6), -u(21.5), u(2), u(4));
  ctx.fillRect(u(4), -u(21.5), u(2), u(4));
  // eyes
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(-u(2.5), -u(18.5), u(2), u(2.5));
  ctx.fillRect(u(1.5), -u(18.5), u(2), u(2.5));
  // eye shine
  ctx.fillStyle = '#fff';
  ctx.fillRect(-u(2.2), -u(18.2), u(0.7), u(0.7));
  ctx.fillRect(u(1.8), -u(18.2), u(0.7), u(0.7));
  // cheeks
  ctx.fillStyle = 'rgba(244,114,182,0.35)';
  ctx.fillRect(-u(5), -u(17), u(2), u(1.2));
  ctx.fillRect(u(3.2), -u(17), u(2), u(1.2));
  // mouth
  ctx.fillStyle = '#9a3412';
  ctx.fillRect(-u(1), -u(15.5), u(2), u(0.8));
  ctx.restore();
}

export default function BottomVillage({ active = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const DPR = Math.min(window.devicePixelRatio || 1, 1.25);

    const resize = () => {
      const w = canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth;
      canvas.width = w * DPR;
      canvas.height = H * DPR;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const W = () => canvas.width / DPR;
    const groundY = H - 18;

    const chars = [];
    const N = 7;
    for (let i = 0; i < N; i++) {
      chars.push({
        x: (W() / N) * i + Math.random() * 30,
        speed: 0.4 + Math.random() * 0.6,
        dir: Math.random() > 0.5 ? 1 : -1,
        s: 0.9 + Math.random() * 0.4,
        skin: SKINS[i % SKINS.length],
        shirt: SHIRTS[i % SHIRTS.length],
        pants: PANTS[i % PANTS.length],
        hair: i,
        mode: 'walk',
        timer: 0,
        phase: Math.random() * 6,
      });
    }

    const fire = { x: W() * 0.5, active: false, timer: 0 };

    let raf;
    let lastT = 0;
    const t0 = performance.now();
    const FRAME = 1000 / 30;

    const update = (t) => {
      const elapsed = (t - t0) / 1000;
      for (const c of chars) {
        c.timer -= 0.016;
        if (c.timer <= 0) {
          const roll = Math.random();
          c.mode = 'walk';
          if (roll < 0.45) c.mode = 'walk';
          else if (roll < 0.55) { c.mode = 'fight'; c.fightTimer = 2.2; }
          else if (roll < 0.66) c.mode = 'fire';
          else if (roll < 0.77) c.mode = 'build';
          else c.mode = 'chat';
          c.timer = 4 + Math.random() * 6;
          if (c.mode === 'walk') {
            c.dir = Math.random() > 0.5 ? 1 : -1;
          } else if (c.mode === 'fire') {
            fire.active = true;
            fire.x = c.x;
            fire.timer = 4;
          }
        }
        // always move slowly
        c.x += c.speed * c.dir * 30 * 0.016;
        if (c.x < 15) { c.x = 15; c.dir = 1; }
        if (c.x > W() - 15) { c.x = W() - 15; c.dir = -1; }
        if (c.mode === 'fight' && c.fightTimer != null) {
          c.fightTimer -= 0.016;
          if (c.fightTimer <= 0) c.mode = 'walk';
        }
        if (c.mode !== 'fight' && c.mode !== 'fire' && c.mode !== 'build' && c.mode !== 'chat') {
          const r2 = Math.random();
          if (r2 < 0.3) c.mode = 'chat';
          else if (r2 < 0.45) c.mode = 'build';
        }
        if (fire.active) {
          fire.timer -= 0.016;
          if (fire.timer <= 0) fire.active = false;
        }
      }
    };

    const draw = (t) => {
      update(t);
      ctx.clearRect(0, 0, W(), H);

      // ground strip
      const grad = ctx.createLinearGradient(0, groundY, 0, H);
      grad.addColorStop(0, 'rgba(120, 80, 40, 0.35)');
      grad.addColorStop(1, 'rgba(80, 50, 30, 0.55)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, groundY, W(), H - groundY);
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.fillRect(0, groundY, W(), 2);

      // fire
      if (fire.active) {
        const f = fire.x;
        const flick = Math.sin(t / 90) * 2;
        ctx.fillStyle = 'rgba(251,146,60,0.9)';
        ctx.fillRect(f - 4, groundY - 14 + flick, 8, 14);
        ctx.fillStyle = 'rgba(254,215,170,0.95)';
        ctx.fillRect(f - 2, groundY - 10 + flick, 4, 10);
        ctx.fillStyle = 'rgba(251,191,36,0.5)';
        ctx.beginPath();
        ctx.arc(f, groundY - 16, 14, 0, Math.PI * 2);
        ctx.fill();
      }

      // houses
      let houseX = W() * 0.18;
      ctx.fillStyle = 'rgba(255,248,230,0.5)';
      ctx.fillRect(houseX, groundY - 22, 26, 22);
      ctx.fillStyle = 'rgba(180,83,9,0.6)';
      ctx.beginPath();
      ctx.moveTo(houseX - 3, groundY - 22);
      ctx.lineTo(houseX + 13, groundY - 34);
      ctx.lineTo(houseX + 29, groundY - 22);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(120,53,15,0.6)';
      ctx.fillRect(houseX + 10, groundY - 12, 6, 12);

      // characters
      for (const c of chars) {
        const walkPhase = c.mode === 'walk' ? Math.sin(t / 120 + c.phase) : 0;
        if (c.mode === 'fight') {
          const jitter = Math.sin(t / 40 + c.phase) * 2;
          drawChar(ctx, c.x + jitter, groundY, c.s, c.skin, c.shirt, c.pants, 0.6, c.dir, false, c.hair);
        } else if (c.mode === 'fire') {
          drawChar(ctx, c.x - 14, groundY, c.s, c.skin, c.shirt, c.pants, 0, -1, true, c.hair);
          drawChar(ctx, c.x + 14, groundY, c.s, c.skin, c.shirt, c.pants, 0, 1, true, c.hair);
          // fire drawn under
          const flick = Math.sin(t / 90 + c.phase) * 2;
          ctx.fillStyle = 'rgba(251,146,60,0.9)';
          ctx.fillRect(c.x - 4, groundY - 14 + flick, 8, 14);
          ctx.fillStyle = 'rgba(254,215,170,0.95)';
          ctx.fillRect(c.x - 2, groundY - 10 + flick, 4, 10);
        } else if (c.mode === 'build') {
          drawChar(ctx, c.x, groundY, c.s, c.skin, c.shirt, c.pants, 0, 1, false, c.hair);
          ctx.fillStyle = 'rgba(120,53,15,0.7)';
          ctx.fillRect(c.x + 18, groundY - 14, 12, 14);
          ctx.fillRect(c.x + 15, groundY - 20, 18, 2);
        } else if (c.mode === 'chat') {
          drawChar(ctx, c.x - 12, groundY, c.s, c.skin, c.shirt, c.pants, walkPhase * 0.3, 1, false, c.hair);
          drawChar(ctx, c.x + 12, groundY, c.s, c.skin, c.shirt, c.pants, walkPhase * 0.3, -1, false, c.hair);
          const bx = c.x;
          const by = groundY - 38;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.roundRect(bx - 16, by - 11, 32, 22, 10);
          ctx.fill();
          // bubble tail
          ctx.beginPath();
          ctx.moveTo(bx - 4, by + 11);
          ctx.lineTo(bx - 10, by + 18);
          ctx.lineTo(bx + 3, by + 11);
          ctx.closePath();
          ctx.fill();
          // typing dots
          const d = Math.floor(t / 250) % 3;
          for (let i = 0; i < 3; i++) {
            ctx.fillStyle = i === d ? '#3b82f6' : 'rgba(59,130,246,0.3)';
            ctx.beginPath();
            ctx.arc(bx - 7 + i * 7, by - 1, 2.6, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          drawChar(ctx, c.x, groundY, c.s, c.skin, c.shirt, c.pants, walkPhase, c.dir, false, c.hair);
        }
      }

    };

    const loop = (t) => {
      const now = performance.now();
      if (now - lastT >= FRAME) {
        lastT = now;
        draw(t);
      }
      raf = requestAnimationFrame(loop);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(loop);
    };
    document.addEventListener('visibilitychange', onVisibility);

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30">
      <canvas ref={canvasRef} className="block w-full" />
    </div>
  );
}
