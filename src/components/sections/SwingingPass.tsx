"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./ProfilePass.module.css";

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));
const radians = (degrees: string) => parseFloat(degrees) * Math.PI / 180;
const tiltRatio = .87;

type Grip = {
  id: number;
  startX: number;
  startY: number;
  offsetX: number;
  offsetY: number;
  angle: number;
  time: number;
};

export function SwingingPass({ label, children }: { label: string; children: ReactNode }) {
  const badgeRef = useRef<HTMLButtonElement>(null);
  const strapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const badge = badgeRef.current!;
    const strap = strapRef.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Measure the stationary wrapper, even when catching a swinging card.
    function measure() {
      const box = badge.parentElement!.getBoundingClientRect();
      const hero = badge.closest("section")!.getBoundingClientRect();
      const css = getComputedStyle(badge);
      const tilt = radians(css.getPropertyValue("--rest-tilt"));
      const rope = radians(css.getPropertyValue("--strap-tilt"));
      const length = box.top - hero.top + box.height / 2;
      const clasp = parseFloat(getComputedStyle(strap).bottom) - box.height / 2;
      const slack = length - clasp * Math.cos(tilt);
      // Leave space for the corners of the tilted badge near the viewport edges.
      const margin = box.height * .12;
      return {
        length, clasp, tilt,
        centerX: box.left + box.width / 2,
        centerY: box.top + box.height / 2,
        anchor: clasp * Math.sin(tilt) + slack * Math.tan(rope),
        lift: Math.min(slack * .65, length * .32),
        left: clamp(box.left - hero.left - margin, 0, length * .78),
        right: clamp(hero.right - box.right - margin, 0, length * .78),
      };
    }

    let geometry = measure();
    let x = 0, y = 0, angle = 0, speed = 0, stretch = 0, radialSpeed = 0;
    let frame = 0, lastFrame = 0;
    let drag: Grip | null = null;
    let moved = false;

    function paint() {
      const { length, clasp, tilt, anchor } = geometry;
      const rotation = tilt - angle * tiltRatio;
      // Aim the strap from the rotating metal clasp at the fixed top attachment.
      const strapAngle = Math.atan2(anchor - x - clasp * Math.sin(rotation),
        length + y - clasp * Math.cos(rotation));
      badge.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotation}rad)`;
      strap.style.transform = `translateX(-50%) rotate(${strapAngle - rotation}rad)`;
    }

    function reset() {
      cancelAnimationFrame(frame);
      if (drag && badge.hasPointerCapture(drag.id)) badge.releasePointerCapture(drag.id);
      drag = null;
      x = y = angle = speed = stretch = radialSpeed = 0;
      badge.style.removeProperty("transform");
      strap.style.removeProperty("transform");
    }

    function tick(now: number) {
      const { length, left, right, lift } = geometry;
      // Integrate a damped pendulum with a shorter spring motion along the strap.
      // Small time steps keep the release stable on slow or high-refresh displays.
      let remaining = Math.min((now - lastFrame) / 1000, .05);
      lastFrame = now;
      while (remaining > 0) {
        const dt = Math.min(remaining, 1 / 120);
        radialSpeed += (-150 * stretch - 12 * radialSpeed) * dt;
        stretch += radialSpeed * dt;
        const radius = length + stretch;
        speed += (-12500 / radius * Math.sin(angle) - 2.6 * speed) * dt;
        angle += speed * dt;
        x = radius * Math.sin(angle);
        y = radius * Math.cos(angle) - length;
        if (x < -left || x > right || y < -lift) {
          x = clamp(x, -left, right);
          y = Math.max(y, -lift);
          angle = Math.atan2(x, length + y);
          stretch = Math.hypot(x, length + y) - length;
          if (x * speed > 0) speed *= -.25;
          if (radialSpeed < 0) radialSpeed = 0;
        }
        remaining -= dt;
      }
      if (Math.hypot(x, y) < .35 && Math.abs(speed) < .006 && Math.abs(radialSpeed) < 1) {
        reset();
        return;
      }
      paint();
      frame = requestAnimationFrame(tick);
    }

    function release() {
      if (reduced.matches) return reset();
      lastFrame = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function grab(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0 || drag) return;
      cancelAnimationFrame(frame);
      geometry = measure();
      badge.setPointerCapture(event.pointerId);
      drag = {
        id: event.pointerId, startX: event.clientX, startY: event.clientY,
        offsetX: event.clientX - geometry.centerX - x,
        offsetY: event.clientY - geometry.centerY - y,
        angle, time: event.timeStamp,
      };
      speed = radialSpeed = 0;
      moved = false;
    }

    function move(event: PointerEvent) {
      if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (!moved && Math.hypot(dx, dy) < 3) return;
      moved = true;
      const { length, left, right, lift, centerX, centerY } = geometry;
      // Rotation changes the grip's offset from the center. Refine the angle
      // and position together so the grabbed corner stays under the pointer.
      let nextAngle = angle;
      for (let i = 0; i < 4; i++) {
        const turn = (drag.angle - nextAngle) * tiltRatio;
        const gripX = drag.offsetX * Math.cos(turn) - drag.offsetY * Math.sin(turn);
        const gripY = drag.offsetX * Math.sin(turn) + drag.offsetY * Math.cos(turn);
        x = clamp(event.clientX - centerX - gripX, -left, right);
        y = clamp(event.clientY - centerY - gripY, -lift, length * .2);
        nextAngle = Math.atan2(x, length + y);
      }
      const nextStretch = Math.hypot(x, length + y) - length;
      const dt = Math.max(.004, (event.timeStamp - drag.time) / 1000);
      const weight = 1 - Math.exp(-dt * 32);
      speed += (clamp((nextAngle - angle) / dt, -4, 4) - speed) * weight;
      radialSpeed += (clamp((nextStretch - stretch) / dt, -length, length) - radialSpeed) * weight;
      angle = nextAngle;
      stretch = nextStretch;
      drag.time = event.timeStamp;
      paint();
    }

    function drop(event: PointerEvent) {
      if (!drag || drag.id !== event.pointerId) return;
      // Holding the pass still before release should remove any flick velocity.
      const momentum = Math.exp(-Math.max(0, event.timeStamp - drag.time - 16) / 55);
      speed *= momentum;
      radialSpeed *= momentum;
      drag = null;
      release();
    }

    function nudge(event: MouseEvent) {
      if (drag || (event.detail && moved) || reduced.matches) return;
      cancelAnimationFrame(frame);
      geometry = measure();
      speed = -1.4;
      release();
    }

    const events = new AbortController();
    const { signal } = events;
    badge.addEventListener("pointerdown", grab, { signal });
    badge.addEventListener("pointermove", move, { signal });
    badge.addEventListener("pointerup", drop, { signal });
    badge.addEventListener("pointercancel", drop, { signal });
    badge.addEventListener("lostpointercapture", drop, { signal });
    badge.addEventListener("click", nudge, { signal });
    window.addEventListener("resize", reset, { signal });
    window.addEventListener("blur", reset, { signal });
    reduced.addEventListener("change", reset, { signal });
    return () => {
      events.abort();
      reset();
    };
  }, []);

  return (
    <figure className={styles.pass}>
      <button ref={badgeRef} type="button" className={styles.badge}
        aria-label={`${label}. Drag or press to swing the badge.`}>
        <span ref={strapRef} className={styles.strap} />
        {children}
      </button>
    </figure>
  );
}
