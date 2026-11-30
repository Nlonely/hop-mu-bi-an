import { memo, useEffect, useRef } from 'react';

const H = 124;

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

const SKINS = ['#f3cfb3', '#ecc09d', '#e4b28a', '#f5d4b8'];
const SHIRTS = ['#10b981', '#f59e0b', '#0ea5e9', '#ef4444', '#8b5cf6', '#ec4899'];
const PANTS = ['#1e3a5f', '#334155', '#422006', '#1e293b'];
const HAIR = ['#292524', '#451a03', '#57534e', '#1c1917'];

/* Draw detailed chibi Vietnamese villager with optional conical hat (nón lá) & rice pole */
function drawVillager(ctx, x, y, s, skin, shirt, pants, walk, dir, opts = {}) {
  const { sit = false, hat = true, carryRice = false, hairIdx = 0 } = opts;
  const u = (v) => v * s;
  const hair = HAIR[hairIdx % HAIR.length];

  ctx.save();
  ctx.translate(x, y);

  // Soft ground shadow
  ctx.fillStyle = 'rgba(28, 25, 23, 0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 1, u(7.5), u(2.4), 0, 0, Math.PI * 2);
  ctx.fill();

  if (dir < 0) ctx.scale(-1, 1);

  // Legs
  ctx.fillStyle = pants;
  ctx.beginPath();
  ctx.roundRect(-u(4), -u(6.5) + (sit ? 0 : walk * u(2.1)), u(3.4), u(5.8), u(1.4));
  ctx.roundRect(u(0.6), -u(6.5) + (sit ? 0 : -walk * u(2.1)), u(3.4), u(5.8), u(1.4));
  ctx.fill();

  // Shoes
  ctx.fillStyle = '#451a03';
  ctx.fillRect(-u(4.3), -u(1.6) + (sit ? 0 : walk * u(1.6)), u(4.2), u(1.8));
  ctx.fillRect(u(0.4), -u(1.6) + (sit ? 0 : -walk * u(1.6)), u(4.2), u(1.8));

  // Torso (áo bà ba / farmer shirt)
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.roundRect(-u(6.5), -u(16.5), u(13), u(11), u(3.2));
  ctx.fill();
  // Collar & waist sash
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fillRect(-u(1.2), -u(16.5), u(2.4), u(3.5));
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(-u(6.5), -u(7.5), u(13), u(1.6));

  // Carrying bamboo pole with rice baskets (gánh lúa)
  if (carryRice) {
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.moveTo(-u(16), -u(15));
    ctx.quadraticCurveTo(0, -u(17.5), u(16), -u(15));
    ctx.stroke();
    // Hanging ropes + golden rice baskets
    [-14.5, 14.5].forEach((bx) => {
      ctx.strokeStyle = 'rgba(120,53,15,0.75)';
      ctx.lineWidth = u(0.75);
      ctx.beginPath();
      ctx.moveTo(u(bx), -u(15));
      ctx.lineTo(u(bx - 2.6), -u(7));
      ctx.moveTo(u(bx), -u(15));
      ctx.lineTo(u(bx + 2.6), -u(7));
      ctx.stroke();
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.roundRect(u(bx - 3.6), -u(7.5), u(7.2), u(4.2), u(1.6));
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(u(bx), -u(7.5), u(3.2), Math.PI, 0);
      ctx.fill();
    });
  }

  // Arms
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(-u(9.4), -u(15.2) + (sit ? u(1) : walk * u(2)), u(3.6), u(8.2), u(1.8));
  ctx.roundRect(u(5.8), -u(15.2) + (sit ? u(1) : -walk * u(2)), u(3.6), u(8.2), u(1.8));
  ctx.fill();

  // Head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.roundRect(-u(5.4), -u(24), u(10.8), u(9.6), u(3.4));
  ctx.fill();

  // Hair
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.roundRect(-u(5.8), -u(24.6), u(11.6), u(4.2), u(2.8));
  ctx.fill();

  // Eyes + sparkle + rosy cheeks + smile
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(-u(2.6), -u(19.6), u(1.8), u(2.2));
  ctx.fillRect(u(1.4), -u(19.6), u(1.8), u(2.2));
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-u(2.3), -u(19.3), u(0.7), u(0.7));
  ctx.fillRect(u(1.7), -u(19.3), u(0.7), u(0.7));
  ctx.fillStyle = 'rgba(244, 114, 182, 0.42)';
  ctx.beginPath();
  ctx.arc(-u(3.6), -u(17.2), u(1.1), 0, Math.PI * 2);
  ctx.arc(u(3.6), -u(17.2), u(1.1), 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#9a3412';
  ctx.lineWidth = u(0.8);
  ctx.beginPath();
  ctx.arc(0, -u(16.8), u(1.4), 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // Vietnamese conical hat (Nón lá)
  if (hat) {
    ctx.fillStyle = '#fde68a';
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = u(0.9);
    ctx.beginPath();
    ctx.moveTo(0, -u(30.5));
    ctx.lineTo(-u(9.5), -u(22.6));
    ctx.lineTo(u(9.5), -u(22.6));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Red chin strap hint
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = u(0.6);
    ctx.beginPath();
    ctx.moveTo(-u(4.5), -u(22.6));
    ctx.quadraticCurveTo(0, -u(14.5), u(4.5), -u(22.6));
    ctx.stroke();
  }

  ctx.restore();
}

/* Detailed Vietnamese tile-roof countryside house + haystack + bamboo */
function drawVillageScenery(ctx, W, groundY, t) {
  // Bamboo grove on the left
  const bambooX = W * 0.07;
  for (let i = 0; i < 4; i++) {
    const bx = bambooX + i * 7;
    const sway = Math.sin(t / 700 + i) * 3;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(21, 128, 61, 0.78)' : 'rgba(22, 163, 74, 0.68)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(bx, groundY);
    ctx.quadraticCurveTo(bx + sway * 0.5, groundY - 26, bx + sway, groundY - 50 - (i % 2) * 8);
    ctx.stroke();
    // Leaves
    ctx.fillStyle = 'rgba(74, 222, 128, 0.75)';
    ctx.beginPath();
    ctx.ellipse(bx + sway + 5, groundY - 42 - (i % 2) * 8, 6, 2.2, 0.3, 0, Math.PI * 2);
    ctx.ellipse(bx + sway - 5, groundY - 36, 5.5, 2, -0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Countryside house on the left-center
  const hx = W * 0.16;
  // Smoke curls from roof
  for (let i = 0; i < 3; i++) {
    const prog = ((t / 2400) + i * 0.33) % 1;
    ctx.fillStyle = `rgba(255, 255, 255, ${(1 - prog) * 0.42})`;
    ctx.beginPath();
    ctx.arc(hx + 34 + Math.sin(t / 500 + i) * 4 + prog * 10, groundY - 40 - prog * 28, 3 + prog * 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // House body
  ctx.fillStyle = 'rgba(254, 243, 199, 0.9)';
  ctx.beginPath();
  ctx.roundRect(hx, groundY - 26, 42, 26, 2);
  ctx.fill();
  // Curved red terracotta roof
  ctx.fillStyle = '#c2410c';
  ctx.beginPath();
  ctx.moveTo(hx - 6, groundY - 25);
  ctx.quadraticCurveTo(hx + 21, groundY - 44, hx + 48, groundY - 25);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#9a3412';
  ctx.fillRect(hx - 6, groundY - 26, 54, 2.5);
  // Door & warm glowing window
  ctx.fillStyle = '#78350f';
  ctx.fillRect(hx + 8, groundY - 14, 9, 14);
  ctx.fillStyle = '#fde047';
  ctx.fillRect(hx + 24, groundY - 17, 10, 9);
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 1;
  ctx.strokeRect(hx + 24, groundY - 17, 10, 9);

  // Golden haystack (cây rơm) next to house
  const hayX = hx + 58;
  ctx.fillStyle = '#eab308';
  ctx.beginPath();
  ctx.moveTo(hayX - 10, groundY);
  ctx.lineTo(hayX - 8, groundY - 14);
  ctx.lineTo(hayX, groundY - 24);
  ctx.lineTo(hayX + 8, groundY - 14);
  ctx.lineTo(hayX + 10, groundY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Fluttering countryside kite (cánh diều) on the right
  const kx = W * 0.84 + Math.sin(t / 900) * 14;
  const ky = 26 + Math.cos(t / 700) * 6;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(W * 0.78, groundY - 12);
  ctx.quadraticCurveTo(W * 0.81, groundY - 48, kx, ky);
  ctx.stroke();
  ctx.save();
  ctx.translate(kx, ky);
  ctx.rotate(Math.sin(t / 600) * 0.16);
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.lineTo(9, 0);
  ctx.lineTo(0, 11);
  ctx.lineTo(-9, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.lineTo(9, 0);
  ctx.lineTo(0, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function BottomVillage({ active = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);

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
    const groundY = H - 20;

    const chars = Array.from({ length: 6 }, (_, i) => ({
      x: (W() / 6) * i + 40,
      speed: 0.35 + Math.random() * 0.45,
      dir: i % 2 === 0 ? 1 : -1,
      s: 0.92 + Math.random() * 0.25,
      skin: SKINS[i % SKINS.length],
      shirt: SHIRTS[i % SHIRTS.length],
      pants: PANTS[i % PANTS.length],
      hair: i,
      hat: i !== 2,
      carryRice: i === 1 || i === 4,
      mode: i === 3 ? 'chat' : 'walk',
      timer: 4 + Math.random() * 5,
      phase: Math.random() * 6,
    }));

    let raf;
    let lastT = 0;
    const FRAME = 1000 / 30;

    const update = () => {
      for (const c of chars) {
        c.timer -= 0.033;
        if (c.timer <= 0) {
          const roll = Math.random();
          if (roll < 0.56) {
            c.mode = 'walk';
            c.dir = Math.random() > 0.5 ? 1 : -1;
          } else if (roll < 0.78) {
            c.mode = 'chat';
          } else {
            c.mode = 'fire';
          }
          c.timer = 5 + Math.random() * 6;
        }
        if (c.mode === 'walk') {
          c.x += c.speed * c.dir * 32 * 0.033;
          if (c.x < 28) { c.x = 28; c.dir = 1; }
          if (c.x > W() - 28) { c.x = W() - 28; c.dir = -1; }
        }
      }
    };

    const draw = (t) => {
      update();
      const width = W();
      ctx.clearRect(0, 0, width, H);

      // Soft horizon paddy grass rim
      const grad = ctx.createLinearGradient(0, groundY - 4, 0, H);
      grad.addColorStop(0, 'rgba(132, 204, 22, 0.45)');
      grad.addColorStop(0.35, 'rgba(120, 80, 32, 0.55)');
      grad.addColorStop(1, 'rgba(69, 39, 15, 0.78)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, groundY, width, H - groundY);

      // Sunlit grass top edge
      ctx.fillStyle = 'rgba(254, 240, 138, 0.48)';
      ctx.fillRect(0, groundY, width, 2);

      // Swaying foreground rice tufts along the dike
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.65)';
      ctx.lineWidth = 1.6;
      for (let gx = 16; gx < width; gx += 28) {
        const sw = Math.sin(t / 420 + gx * 0.05) * 3;
        ctx.beginPath();
        ctx.moveTo(gx, groundY);
        ctx.quadraticCurveTo(gx + sw, groundY - 7, gx + sw * 1.4, groundY - 12);
        ctx.stroke();
      }

      drawVillageScenery(ctx, width, groundY, t);

      // Villagers
      for (const c of chars) {
        const walkPhase = c.mode === 'walk' ? Math.sin(t / 130 + c.phase) : 0;
        if (c.mode === 'fire') {
          drawVillager(ctx, c.x - 15, groundY, c.s, c.skin, c.shirt, c.pants, 0, 1, { sit: true, hat: c.hat, hairIdx: c.hair });
          drawVillager(ctx, c.x + 15, groundY, c.s, SKINS[(c.hair + 1) % SKINS.length], SHIRTS[(c.hair + 2) % SHIRTS.length], c.pants, 0, -1, { sit: true, hat: true, hairIdx: c.hair + 1 });
          const flick = Math.sin(t / 85 + c.phase) * 2;
          ctx.fillStyle = 'rgba(251, 146, 60, 0.92)';
          ctx.beginPath();
          ctx.moveTo(c.x - 5, groundY);
          ctx.quadraticCurveTo(c.x, groundY - 18 + flick, c.x + 5, groundY);
          ctx.fill();
          ctx.fillStyle = 'rgba(254, 240, 138, 0.95)';
          ctx.beginPath();
          ctx.moveTo(c.x - 2.5, groundY);
          ctx.quadraticCurveTo(c.x, groundY - 11 + flick, c.x + 2.5, groundY);
          ctx.fill();
        } else if (c.mode === 'chat') {
          drawVillager(ctx, c.x - 12, groundY, c.s, c.skin, c.shirt, c.pants, 0, 1, { hat: c.hat, hairIdx: c.hair });
          drawVillager(ctx, c.x + 12, groundY, c.s, SKINS[(c.hair + 2) % SKINS.length], SHIRTS[(c.hair + 3) % SHIRTS.length], c.pants, 0, -1, { hat: false, hairIdx: c.hair + 2 });
          const bx = c.x;
          const by = groundY - 40;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
          ctx.beginPath();
          ctx.roundRect(bx - 15, by - 10, 30, 19, 9);
          ctx.fill();
          const dot = Math.floor(t / 280) % 3;
          for (let d = 0; d < 3; d++) {
            ctx.fillStyle = d === dot ? '#d97706' : 'rgba(217, 119, 6, 0.35)';
            ctx.beginPath();
            ctx.arc(bx - 6 + d * 6, by - 0.5, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          drawVillager(ctx, c.x, groundY, c.s, c.skin, c.shirt, c.pants, walkPhase, c.dir, {
            hat: c.hat,
            carryRice: c.carryRice,
            hairIdx: c.hair,
          });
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
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20">
      <canvas ref={canvasRef} className="block w-full" />
    </div>
  );
}

export default memo(BottomVillage);
