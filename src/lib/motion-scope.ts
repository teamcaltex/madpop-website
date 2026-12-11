/** A lifecycle owner for imperative animation work; every resource is disposed on navigation. */
export class MotionScope {
  constructor(readonly root: HTMLElement) {}
  all<T extends Element = HTMLElement>(selector: string) {
    return [...this.root.querySelectorAll<T>(selector)];
  }

  private cleanups: (() => void)[] = [];
  private frames = new Set<number>();
  private disposed = false;
  add(cleanup: () => void) {
    this.cleanups.push(cleanup);
  }
  on<K extends keyof WindowEventMap>(
    event: K,
    listener: (event: WindowEventMap[K]) => void,
    options?: AddEventListenerOptions,
  ) {
    window.addEventListener(event, listener, options);
    this.add(() => window.removeEventListener(event, listener, options));
  }
  frame(callback: FrameRequestCallback) {
    if (this.disposed) return 0;
    const id = requestAnimationFrame((time) => {
      this.frames.delete(id);
      if (!this.disposed) callback(time);
    });
    this.frames.add(id);
    return id;
  }
  timeout(callback: () => void, delay: number) {
    const id = window.setTimeout(() => {
      if (!this.disposed) callback();
    }, delay);
    this.add(() => clearTimeout(id));
  }
  observe(observer: IntersectionObserver | ResizeObserver) {
    this.add(() => observer.disconnect());
    return observer;
  }
  dispose() {
    this.disposed = true;
    this.frames.forEach(cancelAnimationFrame);
    this.cleanups.reverse().forEach((cleanup) => cleanup());
  }
}

export function burst(
  element: HTMLElement,
  clientX: number,
  clientY: number,
  count = 9,
) {
  const rect = element.getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("span"),
      angle = (Math.PI * 2 * i) / count + Math.random() * 0.5,
      distance = 50 + Math.random() * 55;
    particle.className = "kb";
    particle.setAttribute("aria-hidden", "true");
    particle.style.cssText = `left:${clientX - rect.left + element.scrollLeft}px;top:${clientY - rect.top}px;--dx:${Math.cos(angle) * distance}px;--dy:${Math.sin(angle) * distance}px;--r:${Math.random() * 360}deg`;
    element.appendChild(particle);
    particle.addEventListener("animationend", () => particle.remove(), {
      once: true,
    });
  }
}

/** Match the preview's optional feedback on supported mobile browsers. */
export function haptic(duration: number) {
  try {
    navigator.vibrate?.(duration);
  } catch {
    // Some browsers expose the API but disable it for the current device.
  }
}
