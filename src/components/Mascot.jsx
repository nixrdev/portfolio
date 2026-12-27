import { useEffect, useRef } from "react";
import CursorEyes from "./CursorEyes";

const IDLE_DELAY = 2000;
const CURSOR_GAP = 24;
const VIEWPORT_PADDING = 9;
const MAX_HOP_DISTANCE = 180;
const CURSOR_TOLERANCE = 12;
const FLIGHT_START = 0.14;
const FLIGHT_END = 0.78;

function lookAtCursor(eyes, pointer) {
  eyes.forEach((eye) => {
    const pupil = eye.firstElementChild;
    if (!pointer) {
      pupil.style.transform = "translate3d(0, 0, 0)";
      return;
    }

    const bounds = eye.getBoundingClientRect();
    const deltaX = pointer.x - (bounds.left + bounds.width / 2);
    const deltaY = pointer.y - (bounds.top + bounds.height / 2);
    const distance = Math.hypot(deltaX, deltaY) || 1;
    const horizontalTravel = Math.max(0, (eye.clientWidth - pupil.offsetWidth) / 2 - 0.5);
    const verticalTravel = Math.max(0, (eye.clientHeight - pupil.offsetHeight) / 2 - 0.5);
    const strength = Math.min(distance / 20, 1);
    const x = (deltaX / distance) * horizontalTravel * strength;
    const y = (deltaY / distance) * verticalTravel * strength;

    pupil.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });
}

function cursorDestination(pointer, width, height) {
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  const right = pointer.x + CURSOR_GAP;
  const below = pointer.y + CURSOR_GAP;
  const x = right + width <= viewportWidth - VIEWPORT_PADDING
    ? right
    : pointer.x - width - CURSOR_GAP;
  const y = below + height <= viewportHeight - VIEWPORT_PADDING
    ? below
    : pointer.y - height - CURSOR_GAP;

  return {
    x: Math.max(VIEWPORT_PADDING, Math.min(x, viewportWidth - width - VIEWPORT_PADDING)),
    y: Math.max(VIEWPORT_PADDING, Math.min(y, viewportHeight - height - VIEWPORT_PADDING)),
  };
}

export default function Mascot() {
  const homeRef = useRef(null);
  const mascotRef = useRef(null);

  useEffect(() => {
    const home = homeRef.current;
    const mascot = mascotRef.current;
    const eyes = mascot.querySelectorAll(".cursor-eye");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pointer = null;
    let position = null;
    let hop = null;
    let animationFrame = null;
    let settledAt = null;

    const dock = () => {
      if (animationFrame !== null) cancelAnimationFrame(animationFrame);
      animationFrame = null;
      position = null;
      hop = null;
      settledAt = null;
      mascot.classList.remove("mascot-roaming");
      delete mascot.dataset.hopPose;
      mascot.style.removeProperty("transform");
      lookAtCursor(eyes, pointer);
    };

    const stop = () => {
      pointer = null;
      dock();
    };

    const animate = (now) => {
      if (!hop) {
        if (settledAt !== null && now - settledAt >= IDLE_DELAY) pointer = null;
        const homeBounds = home.getBoundingClientRect();
        const target = pointer
          ? cursorDestination(pointer, homeBounds.width, homeBounds.height)
          : { x: homeBounds.left, y: homeBounds.top };
        const deltaX = target.x - position.x;
        const deltaY = target.y - position.y;
        const distance = Math.hypot(deltaX, deltaY);

        if (distance < (pointer ? CURSOR_TOLERANCE : 2)) {
          if (!pointer) {
            dock();
            return;
          }
          settledAt ??= now;
          delete mascot.dataset.hopPose;
          lookAtCursor(eyes, pointer);
          animationFrame = requestAnimationFrame(animate);
          return;
        }

        settledAt = null;
        const step = Math.min(distance, MAX_HOP_DISTANCE);
        hop = {
          from: { ...position },
          to: {
            x: position.x + deltaX * step / distance,
            y: position.y + deltaY * step / distance,
          },
          startedAt: now,
          duration: 360 + 200 * step / MAX_HOP_DISTANCE,
          height: Math.min(16, Math.max(4, step / 12)),
          lean: 5 * deltaX / distance,
        };
      }

      const progress = Math.min((now - hop.startedAt) / hop.duration, 1);
      const flight = Math.max(0, Math.min((progress - FLIGHT_START) / (FLIGHT_END - FLIGHT_START), 1));
      const travel = flight * flight * (3 - 2 * flight);
      const lift = Math.sin(Math.PI * flight);
      position.x = hop.from.x + (hop.to.x - hop.from.x) * travel;
      position.y = hop.from.y + (hop.to.y - hop.from.y) * travel;

      let pose = "airborne";
      if (progress < FLIGHT_START) pose = "crouch";
      else if (flight < 0.25) pose = "takeoff";
      else if (progress >= 0.9) pose = "rest";
      else if (progress >= FLIGHT_END) pose = "landing";

      if (mascot.dataset.hopPose !== pose) mascot.dataset.hopPose = pose;
      mascot.style.transform = `translate3d(${position.x}px, ${Math.max(0, position.y - hop.height * lift)}px, 0) rotate(${hop.lean * lift}deg)`;
      lookAtCursor(eyes, pointer);
      if (progress === 1) hop = null;
      animationFrame = requestAnimationFrame(animate);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType !== "mouse" || reducedMotion.matches || document.hidden) return;
      pointer = { x: event.clientX, y: event.clientY };
      settledAt = null;

      if (!position) {
        const bounds = home.getBoundingClientRect();
        position = { x: bounds.left, y: bounds.top };
        mascot.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
        mascot.classList.add("mascot-roaming");
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const returnHome = () => {
      pointer = null;
      if (!position) lookAtCursor(eyes, null);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) stop();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", returnHome);
    window.addEventListener("blur", stop);
    window.addEventListener("resize", stop);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotion.addEventListener("change", stop);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", returnHome);
      window.removeEventListener("blur", stop);
      window.removeEventListener("resize", stop);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotion.removeEventListener("change", stop);
      stop();
    };
  }, []);

  return (
    <span className="mascot-intro" role="img" aria-label="Tony, the portfolio mascot who chases your cursor">
      <span ref={homeRef} className="mascot-home" aria-hidden="true">
        <span ref={mascotRef} className="portfolio-mascot">
          <span className="mascot-body">
            <span className="mascot-collar" />
            <span className="mascot-ear mascot-ear-left" />
            <span className="mascot-ear mascot-ear-right" />
            <span className="mascot-head">
              <CursorEyes />
              <span className="mascot-muzzle">
                <span className="mascot-nose" />
              </span>
            </span>
            <span className="mascot-paw mascot-paw-left" />
            <span className="mascot-paw mascot-paw-right" />
          </span>
        </span>
      </span>
      <span aria-hidden="true" className="mascot-note pointer-events-none select-none items-center gap-1 whitespace-nowrap font-note text-3xl font-normal leading-none normal-case text-[var(--hero-gradient-via)] sm:text-4xl">
        <svg className="h-6 w-8 shrink-0" viewBox="0 0 38 26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M35 5C27 19 14 21 3 10M3 10l10 1M3 10l2 9" />
        </svg>
        <span className="-rotate-6">he&apos;s Tony</span>
      </span>
    </span>
  );
}
