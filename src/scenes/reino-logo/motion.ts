import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Group } from "three";

gsap.registerPlugin(ScrollTrigger);

export function animateLogo(model: Group, canvas: HTMLCanvasElement, invalidate: () => void) {
  const section = canvas.closest("section")!;
  const stage = canvas.closest<HTMLElement>("[data-stage]")!;
  const art = canvas.closest<HTMLElement>("[aria-hidden]")!;
  const pointer = { x: 0, y: 0 };
  const exit = { progress: 0 };
  let visible = true;

  function update() {
    const p = exit.progress;
    model.rotation.set(
      0.245 + pointer.y - p * 0.15,
      -0.49 + pointer.x + p * 0.72,
      0.155 - p * 0.19,
    );
    model.position.y = p * 0.65;
    model.scale.setScalar(1 - p * 0.12);
    art.style.opacity = String(1 - p * p);
    if (visible && !document.hidden) invalidate();
  }

  const context = gsap.context(() => {
    const intro = gsap.timeline({ paused: true, onUpdate: update });
    const pieces = [
      { name: "Rook", x: -0.52, y: 0.08, z: 0.22, turn: -0.38 },
      { name: "RUpper", x: 0.79, y: 0.52, z: 0.36, turn: 0.5 },
      { name: "RLeg", x: 0.39, y: -0.26, z: -0.28, turn: 0.32 },
    ];
    pieces.forEach(({ name, x, y, z, turn }, index) => {
      const part = model.getObjectByName(name)!;
      // Open from the poster pose before the three pieces lock back together.
      const offset = index * 0.09;
      const open = { duration: 0.48, ease: "power2.inOut" };
      const close = { duration: 0.86, ease: "power3.inOut" };
      const { x: homeX, y: homeY } = part.position;
      intro
        .to(part.position, { x: homeX + x, y: homeY + y, z, ...open }, offset)
        .to(part.rotation, { y: turn, z: turn * 0.35, ...open }, offset)
        .to(part.position, { x: homeX, y: homeY, z: 0, ...close }, offset + open.duration)
        .to(part.rotation, { y: 0, z: 0, ...close }, offset + open.duration);
    });

    gsap.to(exit, {
      progress: 1,
      ease: "none",
      onUpdate: update,
      scrollTrigger: {
        trigger: section,
        start: "top 10%",
        end: "bottom 30%",
        scrub: true,
        onUpdate: ({ progress }) => {
          if (progress > 0.08 && intro.isActive()) intro.progress(1).pause();
        },
      },
    });

    const options = { duration: 0.65, ease: "power3.out", onUpdate: update };
    const tiltX = gsap.quickTo(pointer, "x", options);
    const tiltY = gsap.quickTo(pointer, "y", options);
    function move(event: PointerEvent) {
      if (!visible || event.pointerType !== "mouse") return;
      tiltX((event.clientX / window.innerWidth - 0.5) * 0.26);
      tiltY((event.clientY / window.innerHeight - 0.5) * 0.2);
    }
    function reset() {
      tiltX(0);
      tiltY(0);
    }
    function replay() {
      intro.restart();
    }
    function visibility() {
      if (document.hidden || !visible) intro.pause();
      else {
        if (intro.progress() < 1) intro.resume();
        update();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visibility();
    });
    observer.observe(stage);
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", reset);
    stage.addEventListener("replay", replay);
    document.addEventListener("visibilitychange", visibility);
    update();
    if (window.scrollY > 0) intro.progress(1);
    else intro.play();

    return () => {
      observer.disconnect();
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
      stage.removeEventListener("replay", replay);
      document.removeEventListener("visibilitychange", visibility);
      art.style.removeProperty("opacity");
    };
  });

  return () => context.revert();
}
