// Animated hero background (navy and crimson). Fills its positioned parent.
import { useEffect, useRef } from "react";

export default function HeroBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d", { alpha: false });
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, visible = true;

    let W = 0;
    let H = 0;
    let DPR = 1;

    // Seamless 12-second loop period (in ms) so waves/pulses cycle smoothly
    const LOOP_MS = 12000;
    const TWO_PI = Math.PI * 2;

    // Subtle pointer parallax
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    // Atmospheric dust motes / bokeh particles
    let particles = [];
    // Traveling grid light pulses
    let gridPulses = [];

    function initScene() {
      DPR = Math.min(window.devicePixelRatio || 1, 1.5);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.floor(W * DPR);
      canvas.height = Math.floor(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      // Seed depth-layered bokeh & micro-particles
      const count = Math.min(85, Math.max(40, Math.floor((W * H) / 19000)));
      particles = Array.from({ length: count }, (_, i) => {
        const depth = Math.random(); // 0 = far, 1 = near
        const isCrimson = i % 3 === 0;
        const isBlue = i % 3 === 1;
        return {
          baseX: Math.random(),
          baseY: Math.random(),
          phase: Math.random() * TWO_PI,
          driftX: (Math.random() - 0.5) * 0.045 * (0.4 + depth),
          driftY: (Math.random() * 0.055 + 0.015) * (0.4 + depth),
          r: depth > 0.8 ? Math.random() * 2.8 + 1.4 : Math.random() * 1.4 + 0.45,
          alpha: depth > 0.8 ? Math.random() * 0.16 + 0.06 : Math.random() * 0.28 + 0.08,
          depth,
          color: isCrimson
            ? '225, 29, 72'
            : isBlue
            ? '59, 130, 246'
            : '226, 232, 240',
        };
      });

      // Seed subtle grid light pulses
      gridPulses = Array.from({ length: 7 }, (_, i) => ({
        lane: i,
        speed: 0.5 + (i % 3) * 0.25,
        offset: Math.random(),
        isCrimson: i % 2 === 0,
      }));
    }

    function drawBackgroundGradient() {
      const grad = ctx.createLinearGradient(0, 0, W * 0.85, H);
      grad.addColorStop(0, '#05070e');
      grad.addColorStop(0.52, '#070b16');
      grad.addColorStop(1, '#090e1d');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    function drawVolumetricBeams(angle) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // Soft ambient sapphire glow (right-center drifting smoothly)
      const bx = W * (0.68 + Math.sin(angle) * 0.07) + pointer.x * 18;
      const by = H * (0.44 + Math.cos(angle) * 0.06) + pointer.y * 12;
      const blueOrb = ctx.createRadialGradient(bx, by, 0, bx, by, Math.max(W, H) * 0.52);
      blueOrb.addColorStop(0, 'rgba(37, 99, 235, 0.22)');
      blueOrb.addColorStop(0.45, 'rgba(30, 64, 175, 0.11)');
      blueOrb.addColorStop(1, 'rgba(5, 7, 14, 0)');
      ctx.fillStyle = blueOrb;
      ctx.fillRect(0, 0, W, H);

      // Soft ambient anodized crimson glow (upper-left / diagonal drifting)
      const rx = W * (0.3 + Math.cos(angle) * 0.08) - pointer.x * 14;
      const ry = H * (0.32 + Math.sin(angle * 2) * 0.05) - pointer.y * 10;
      const redOrb = ctx.createRadialGradient(rx, ry, 0, rx, ry, Math.max(W, H) * 0.44);
      redOrb.addColorStop(0, 'rgba(225, 29, 72, 0.16)');
      redOrb.addColorStop(0.48, 'rgba(159, 18, 57, 0.08)');
      redOrb.addColorStop(1, 'rgba(5, 7, 14, 0)');
      ctx.fillStyle = redOrb;
      ctx.fillRect(0, 0, W, H);

      // Deep counter-balance bottom-right crimson mist
      const r2x = W * (0.82 + Math.sin(angle + 1.4) * 0.05);
      const r2y = H * (0.8 + Math.cos(angle + 1.4) * 0.04);
      const redMist = ctx.createRadialGradient(r2x, r2y, 0, r2x, r2y, Math.max(W, H) * 0.36);
      redMist.addColorStop(0, 'rgba(159, 18, 57, 0.12)');
      redMist.addColorStop(1, 'rgba(5, 7, 14, 0)');
      ctx.fillStyle = redMist;
      ctx.fillRect(0, 0, W, H);

      // Diagonal volumetric light beams
      const beams = [
        { xBase: 0.18, width: 0.24, tilt: 0.36, color: 'rgba(225, 29, 72, 0.055)', phase: 0 },
        { xBase: 0.56, width: 0.3, tilt: 0.32, color: 'rgba(37, 99, 235, 0.068)', phase: 1.8 },
        { xBase: 0.78, width: 0.18, tilt: 0.28, color: 'rgba(30, 64, 175, 0.052)', phase: 3.6 },
      ];

      for (let i = 0; i < beams.length; i++) {
        const b = beams[i];
        const drift = Math.sin(angle + b.phase) * W * 0.05;
        const startX = W * b.xBase + drift;
        const beamW = W * b.width;
        const slant = H * b.tilt;

        const g = ctx.createLinearGradient(startX, 0, startX + slant, H);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(0.28, b.color);
        g.addColorStop(0.68, b.color);
        g.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(startX - beamW * 0.5, -20);
        ctx.lineTo(startX + beamW * 0.5, -20);
        ctx.lineTo(startX + slant + beamW * 0.8, H + 20);
        ctx.lineTo(startX + slant - beamW * 0.4, H + 20);
        ctx.closePath();
        ctx.fill();
      }

      // Soft aurora-like horizontal silk ribbons
      const waves = [
        { y: 0.42, amp: 28, thick: 120, color: 'rgba(37, 99, 235, 0.055)', shift: 0 },
        { y: 0.52, amp: 22, thick: 96, color: 'rgba(225, 29, 72, 0.042)', shift: 2.1 },
      ];
      waves.forEach((w) => {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 40) {
          const nx = x / W;
          const wy =
            H * w.y +
            Math.sin(nx * TWO_PI * 1.15 + angle + w.shift) * w.amp +
            Math.cos(nx * TWO_PI * 0.65 - angle) * (w.amp * 0.55);
          if (x === 0) ctx.moveTo(x, wy);
          else ctx.lineTo(x, wy);
        }
        ctx.lineWidth = w.thick;
        ctx.lineCap = 'round';
        ctx.strokeStyle = w.color;
        ctx.filter = 'blur(36px)';
        ctx.stroke();
        ctx.filter = 'none';
      });

      ctx.restore();
    }

    function drawPerspectiveGrid(tNorm) {
      const horizonY = H * 0.52 + pointer.y * 8;
      const vanishX = W * 0.5 + pointer.x * 20;
      const floorH = H - horizonY;

      ctx.save();

      // Vertical perspective rays fading smoothly from horizon
      const cols = 18;
      for (let i = -cols; i <= cols; i++) {
        const spread = i / cols;
        const bottomX = vanishX + spread * W * 1.45;
        const grad = ctx.createLinearGradient(vanishX, horizonY, bottomX, H);
        grad.addColorStop(0, 'rgba(148, 163, 184, 0)');
        grad.addColorStop(0.28, 'rgba(148, 163, 184, 0.048)');
        grad.addColorStop(1, 'rgba(148, 163, 184, 0.012)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(vanishX, horizonY);
        ctx.lineTo(bottomX, H);
        ctx.stroke();
      }

      // Horizontal depth lines scrolling gently toward camera
      const rows = 14;
      for (let r = 0; r < rows; r++) {
        const p = (r + (tNorm * 2) % 1) / rows;
        const depth = Math.pow(p, 2.35);
        const y = horizonY + depth * floorH;
        const alpha = Math.sin(p * Math.PI) * 0.065;
        ctx.strokeStyle = `rgba(148, 163, 184, ${alpha.toFixed(4)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Subtle glowing pulses traveling along perspective lines
      ctx.globalCompositeOperation = 'screen';
      gridPulses.forEach((gp) => {
        const spread = ((gp.lane - 3) / 4) * 0.95;
        const progress = (tNorm * gp.speed + gp.offset) % 1;
        const d0 = Math.pow(Math.max(0, progress - 0.14), 2.1);
        const d1 = Math.pow(progress, 2.1);

        const x0 = vanishX + spread * W * 1.45 * d0;
        const y0 = horizonY + floorH * d0;
        const x1 = vanishX + spread * W * 1.45 * d1;
        const y1 = horizonY + floorH * d1;

        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        const rgb = gp.isCrimson ? '225, 29, 72' : '59, 130, 246';
        g.addColorStop(0, `rgba(${rgb}, 0)`);
        g.addColorStop(1, `rgba(${rgb}, 0.34)`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      });

      // Soft horizon haze so the grid dissolves seamlessly
      const haze = ctx.createLinearGradient(0, horizonY - 24, 0, horizonY + 84);
      haze.addColorStop(0, 'rgba(7, 11, 22, 0)');
      haze.addColorStop(0.35, 'rgba(7, 11, 22, 0.55)');
      haze.addColorStop(1, 'rgba(7, 11, 22, 0)');
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = haze;
      ctx.fillRect(0, horizonY - 24, W, 108);

      ctx.restore();
    }

    function drawParticles(angle) {
      const positions = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const px =
          ((p.baseX + Math.sin(angle + p.phase) * p.driftX + 1) % 1) * W +
          pointer.x * (p.depth * 24 - 8);
        const py =
          ((p.baseY - Math.sin(angle * 0.5 + p.phase) * p.driftY + 1) % 1) * H +
          pointer.y * (p.depth * 18 - 6);

        positions.push({ x: px, y: py, p });

        // Soft out-of-focus bokeh halo for near particles
        if (p.depth > 0.78) {
          const halo = ctx.createRadialGradient(px, py, 0, px, py, p.r * 5.2);
          halo.addColorStop(0, `rgba(${p.color}, ${(p.alpha * 0.9).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${p.color}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(px, py, p.r * 5.2, 0, TWO_PI);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${p.color}, ${p.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, TWO_PI);
          ctx.fill();
        }
      }

      // Occasional faint connecting fiber-optic lines between nearby particles
      ctx.lineWidth = 0.7;
      for (let i = 0; i < positions.length; i++) {
        for (let j = i + 1; j < positions.length; j++) {
          const a = positions[i];
          const b = positions[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 118) {
            const lineAlpha = (1 - dist / 118) * 0.085;
            ctx.strokeStyle = `rgba(148, 163, 184, ${lineAlpha.toFixed(4)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    }

    function drawVignette() {
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.48, Math.min(W, H) * 0.28, W * 0.5, H * 0.5, Math.max(W, H) * 0.76);
      vig.addColorStop(0, 'rgba(5, 7, 14, 0)');
      vig.addColorStop(1, 'rgba(3, 5, 10, 0.52)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }

    function render(now) {
      // Smooth damped pointer interpolation
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      const tNorm = (now % LOOP_MS) / LOOP_MS;
      const angle = tNorm * TWO_PI;

      drawBackgroundGradient();
      drawVolumetricBeams(angle);
      drawPerspectiveGrid(tNorm);
      drawParticles(angle);
      drawVignette();

      if (!still && visible) frame = requestAnimationFrame(render);
    }

    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / W - 0.5) * 2;
      pointer.ty = ((e.clientY - r.top) / H - 0.5) * 2;
    };
    window.addEventListener("mousemove", move);

    const restart = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(render); };
    const resize = new ResizeObserver(() => { initScene(); restart(); });
    resize.observe(canvas);
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) restart();
    });
    watch.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <canvas ref={ref} aria-hidden="true"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />
  );
}
