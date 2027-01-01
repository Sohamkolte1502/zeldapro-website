import { useEffect, useRef, useState } from "react";
import "../styles/word-shapes.css";
import {
  TUBE_SHAPES,
  WS_IDLE_MS,
  WS_MORPH_MS,
  WS_POINTS,
  WS_STRANDS,
  WS_MAX_RADIUS,
  breathRadius,
  computeStrandPositions,
  easeInOutCubic,
  lerpPositions,
  lerpRgb,
  projectPoint,
} from "./wordShapesTube";

const ITEMS = [
  {
    word: "Intelligence",
    color: "#1d4ed8",
    rgb: [29, 78, 216],
    tags: ["AI", "Data", "Insights"],
  },
  {
    word: "Innovation",
    color: "#c81e3a",
    rgb: [200, 30, 58],
    tags: ["Agentic AI", "Products", "Cloud"],
  },
  {
    word: "Impact",
    color: "#0b1a44",
    rgb: [11, 26, 68],
    tags: ["Efficiency", "Scale", "Outcomes"],
  },
];

const PHASES = [0, 2.1, 4.2];
const INK_RGB = [26, 26, 26];
const TAG_OFFSETS = [
  [-135, -60],
  [115, -55],
  [15, 85],
];
const TAU = Math.PI * 2;

const BUF_DISPLAY = new Float32Array(WS_STRANDS * WS_POINTS * 3);
computeStrandPositions(TUBE_SHAPES[0], WS_MAX_RADIUS * 0.6, 0, BUF_DISPLAY);

function darkenRgb([r, g, b], f = 0.62) {
  return [Math.round(r * f), Math.round(g * f), Math.round(b * f)];
}

function easeOutQuad(t) {
  return 1 - (1 - t) * (1 - t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function tagOffsetScale(listEl) {
  if (!listEl) return 1;
  const w = listEl.getBoundingClientRect().width;
  return Math.min(1, Math.max(0.42, (w - 24) / 360));
}

export default function WordShapes() {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const wordRefs = useRef([]);
  const labelRefs = useRef([]);
  const tagRefs = useRef([]);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const targetShape = useRef(0);
  const morphRef = useRef({
    from: new Float32Array(WS_STRANDS * WS_POINTS * 3),
    fromRgb: [...ITEMS[0].rgb],
    targetIndex: 0,
    startMs: 0,
    morphing: false,
    displayRgb: [...ITEMS[0].rgb],
  });

  const wordMotionRef = useRef({
    pos: PHASES.map(() => ({ x: 0, y: 0 })),
    vel: PHASES.map(() => ({ x: 0, y: 0 })),
    anchor: PHASES.map(() => ({ x: 0, y: 0 })),
    colorMix: PHASES.map(() => 0),
    colorActive: 0,
    hovered: -1,
    hoverStart: 0,
    hoverLeave: 0,
    tagsShown: -1,
    tagsLeave: 0,
    touchMode: false,
    tagScale: 1,
  });

  useEffect(() => {
    if (held) return undefined;
    const id = window.setInterval(() => {
      setActive((a) => {
        const next = (a + 1) % ITEMS.length;
        targetShape.current = next;
        return next;
      });
    }, WS_IDLE_MS);
    return () => window.clearInterval(id);
  }, [held]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const targetBuf = new Float32Array(WS_STRANDS * WS_POINTS * 3);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const requestMorph = (shapeIdx, now) => {
      const m = morphRef.current;
      if (m.targetIndex === shapeIdx && !m.morphing) return;
      m.from.set(BUF_DISPLAY);
      m.fromRgb = [...m.displayRgb];
      m.targetIndex = shapeIdx;
      m.startMs = now;
      m.morphing = true;
    };

    const draw = (now) => {
      if (targetShape.current !== morphRef.current.targetIndex) {
        requestMorph(targetShape.current, now);
      }

      const m = morphRef.current;
      const shapeIdx = m.targetIndex;
      const radius = breathRadius(now, reduced);
      const rotY = reduced ? 0.55 : now * 0.00014;
      computeStrandPositions(TUBE_SHAPES[shapeIdx], radius, rotY, targetBuf);

      if (m.morphing) {
        const morphT = Math.min(1, (now - m.startMs) / WS_MORPH_MS);
        const e = easeInOutCubic(morphT);
        lerpPositions(m.from, targetBuf, e, BUF_DISPLAY);
        m.displayRgb = lerpRgb(m.fromRgb, ITEMS[shapeIdx].rgb, e);
        if (morphT >= 1) m.morphing = false;
      } else {
        BUF_DISPLAY.set(targetBuf);
        m.displayRgb = [...ITEMS[shapeIdx].rgb];
      }

      ctx.clearRect(0, 0, width, height);
      const lineW = 1 / dpr;

      for (let k = 0; k < WS_STRANDS; k++) {
        const isLead = k === 0;
        const alpha = isLead ? 1 : 0.6;
        const rgb = isLead ? darkenRgb(m.displayRgb) : m.displayRgb;
        ctx.strokeStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})`;
        ctx.lineWidth = lineW;
        ctx.beginPath();
        for (let i = 0; i < WS_POINTS; i++) {
          const idx = (k * WS_POINTS + i) * 3;
          const [px, py] = projectPoint(
            BUF_DISPLAY[idx],
            BUF_DISPLAY[idx + 1],
            BUF_DISPLAY[idx + 2],
            width,
            height,
          );
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      if (visible) frame = requestAnimationFrame(draw);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) frame = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const mark = document.querySelector(".ws-mark");
    if (!mark) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const update = () => {
      if (reduced) {
        mark.style.setProperty("--draw", "1");
        return;
      }
      const vh = window.innerHeight;
      const p = (vh * 0.95 - mark.getBoundingClientRect().top) / (vh * 0.65);
      mark.style.setProperty("--draw", Math.min(1, Math.max(0.1, p)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true, capture: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, { capture: true });
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const wm = wordMotionRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse =
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(hover: none)").matches;
    wm.touchMode = coarse;

    let frame = 0;
    let last = performance.now();
    let cursor = { x: 0, y: 0, inStage: false };

    const measureAnchors = () => {
      const stageRect = stage.getBoundingClientRect();
      wm.tagScale = tagOffsetScale(stage.querySelector(".ws-list"));
      wordRefs.current.forEach((el, i) => {
        if (!el) return;
        const saved = el.style.transform;
        el.style.transform = "translate3d(0px, 0px, 0)";
        const r = el.getBoundingClientRect();
        el.style.transform = saved;
        wm.anchor[i] = {
          x: r.left + r.width / 2 - stageRect.left,
          y: r.top + r.height / 2 - stageRect.top,
        };
      });
    };

    const setHover = (index, now) => {
      if (wm.hovered === index) return;
      wm.hovered = index;
      if (index >= 0) {
        wm.hoverStart = now;
        wm.tagsShown = index;
        wm.tagsLeave = 0;
        wm.colorActive = index;
        targetShape.current = index;
        setActive(index);
        setHeld(true);
      } else {
        wm.hoverLeave = now;
        wm.tagsLeave = now;
      }
    };

    const hitTest = (x, y) => {
      for (let i = wordRefs.current.length - 1; i >= 0; i--) {
        const el = wordRefs.current[i];
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return i;
      }
      return -1;
    };

    const onMove = (e) => {
      if (coarse) return;
      const stageRect = stage.getBoundingClientRect();
      cursor.x = e.clientX - stageRect.left;
      cursor.y = e.clientY - stageRect.top;
      cursor.inStage = true;
      const hit = hitTest(e.clientX, e.clientY);
      if (hit >= 0) setHover(hit, performance.now());
      else if (wm.hovered >= 0) setHover(-1, performance.now());
    };

    const onLeave = () => {
      cursor.inStage = false;
      setHeld(false);
      if (wm.hovered >= 0) setHover(-1, performance.now());
    };

    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const sec = now / 1000;

      for (let i = 0; i < ITEMS.length; i++) {
        let idleX = 0;
        let idleY = 0;
        if (!reduced) {
          idleX = 14 * Math.sin((TAU * sec) / 16 + PHASES[i]);
          idleY = 14 * Math.cos((TAU * sec) / 19 + PHASES[i]);
        }

        let pushX = 0;
        let pushY = 0;
        if (!reduced && !coarse && cursor.inStage) {
          const ax = wm.anchor[i].x;
          const ay = wm.anchor[i].y;
          const dx = ax - cursor.x;
          const dy = ay - cursor.y;
          const d = Math.hypot(dx, dy);
          if (d > 0) {
            const f = Math.max(0, 1 - d / 350) ** 2;
            pushX = (dx / d) * 45 * f;
            pushY = (dy / d) * 45 * f;
          }
        }

        const tx = idleX + pushX;
        const ty = idleY + pushY;
        const p = wm.pos[i];
        const v = wm.vel[i];
        v.x += ((tx - p.x) * 120 - v.x * 16) * dt;
        v.y += ((ty - p.y) * 120 - v.y * 16) * dt;
        p.x += v.x * dt;
        p.y += v.y * dt;

        const el = wordRefs.current[i];
        if (el) el.style.transform = `translate3d(${p.x}px,${p.y}px,0)`;

        const targetMix = i === wm.colorActive ? 1 : 0;
        const colorSpeed = dt / 0.3;
        wm.colorMix[i] = lerp(wm.colorMix[i], targetMix, Math.min(1, colorSpeed));
        const mix = wm.colorMix[i];
        const rgb = ITEMS[i].rgb;
        const cr = Math.round(lerp(INK_RGB[0], rgb[0], mix));
        const cg = Math.round(lerp(INK_RGB[1], rgb[1], mix));
        const cb = Math.round(lerp(INK_RGB[2], rgb[2], mix));
        const label = labelRefs.current[i];
        if (label) label.style.color = `rgb(${cr},${cg},${cb})`;

        const tagRow = wm.tagsShown === i;
        if (tagRow && wm.tagsLeave && now - wm.tagsLeave >= 200) {
          wm.tagsShown = -1;
          wm.tagsLeave = 0;
        }

        for (let t = 0; t < 3; t++) {
          const tagEl = tagRefs.current[i]?.[t];
          if (!tagEl) continue;
          const [ox, oy] = TAG_OFFSETS[t];
          const sx = ox * wm.tagScale;
          const sy = oy * wm.tagScale;
          const len = Math.hypot(sx, sy) || 1;
          const ux = sx / len;
          const uy = sy / len;

          let opacity = 0;
          let slide = 8;

          if (tagRow) {
            if (wm.tagsLeave > 0) {
              const out = Math.min(1, (now - wm.tagsLeave) / 200);
              opacity = 1 - out;
              slide = 0;
            } else {
              const delay = t * 80;
              const prog = Math.min(1, Math.max(0, (now - wm.hoverStart - delay) / 300));
              const e = easeOutQuad(prog);
              opacity = e;
              slide = 8 * (1 - e);
            }
          }

          const px = sx - ux * slide;
          const py = sy - uy * slide;
          tagEl.style.opacity = String(opacity);
          tagEl.style.transform = `translate(calc(-50% + ${px}px), calc(-50% + ${py}px))`;
        }
      }

      frame = requestAnimationFrame(loop);
    };

    measureAnchors();
    const ro = new ResizeObserver(measureAnchors);
    ro.observe(stage);
    stage.addEventListener("mousemove", onMove);
    stage.addEventListener("mouseleave", onLeave);

    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      stage.removeEventListener("mousemove", onMove);
      stage.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const pick = (i) => {
    targetShape.current = i;
    setActive(i);
    setHeld(true);
    const wm = wordMotionRef.current;
    const now = performance.now();
    wm.colorActive = i;
    wm.hovered = i;
    wm.tagsShown = i;
    wm.hoverStart = now;
    wm.tagsLeave = 0;
  };

  return (
    <div className="ws">
      <h2>
        Technology with
        <br />
        <span className="ws-mark">
          purpose
          <svg viewBox="0 0 224 40" aria-hidden="true">
            <path pathLength="1" d="M4 30 C 62 17, 140 7, 220 3" />
            <path pathLength="1" d="M11 36 C 32 30, 56 23, 82 17" />
          </svg>
        </span>
      </h2>
      <p>
        Zeldapro is an AI and technology company. From first idea to running system, we turn
        technology into measurable business value.
      </p>
      <div className="ws-stage" ref={stageRef}>
        <canvas ref={canvasRef} aria-hidden="true" />
        <div className="ws-list">
          {ITEMS.map(({ word, tags }, i) => (
            <div
              key={word}
              className="ws-word"
              ref={(el) => {
                wordRefs.current[i] = el;
              }}
            >
              <button
                type="button"
                className="ws-word__hit"
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                onClick={() => pick(i)}
              >
                <b
                  className="ws-word__label"
                  ref={(el) => {
                    labelRefs.current[i] = el;
                  }}
                >
                  {word}
                </b>
              </button>
              {tags.map((t, ti) => (
                <span
                  key={t}
                  className="ws-word__tag"
                  ref={(el) => {
                    if (!tagRefs.current[i]) tagRefs.current[i] = [];
                    tagRefs.current[i][ti] = el;
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}