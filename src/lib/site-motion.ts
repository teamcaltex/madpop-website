import Lenis from "lenis";
import { MotionScope, burst, haptic } from "./motion-scope";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

function reveals(scope: MotionScope, reduced: boolean) {
  if (reduced) {
    scope.all(".rv,.sp").forEach((element) => element.classList.add("in"));
    return;
  }
  const shown = new WeakMap<Element, boolean>();
  const observer = scope.observe(
    new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, intersectionRatio }) => {
          const on = shown.get(target) === true;
          if (!on && intersectionRatio >= 0.12) {
            target.classList.add("in");
            shown.set(target, true);
          } else if (on && intersectionRatio <= 0.02) {
            target.classList.remove("in");
            shown.set(target, false);
          }
        });
      },
      {
        threshold: [0, 0.02, 0.06, 0.12, 0.25, 0.5, 1],
        rootMargin: "0px 0px -6% 0px",
      },
    ),
  );
  const selector =
    ".tags,h1,.fresh,.ul,.crisp,.flaky,.bl,.bm,.br,.eb,section h2,section .lead,.card,.loc,.rate,.rvw,.cheese,.vsn,.bq,.slg,.ft,.hcd,.ph2,.st2,.popall,.chips,.ph,.pops,.num,.fdr,details,section .q,section>.w>p,.band .pill,footer .g>div,footer>.w>p,#visit .mapw,section.fran .fran-a,section.endcta>a.pill,#reviews .rvlink";
  scope.all(selector).forEach((element, index) => {
    if (element.closest("#signature")) return;
    element.classList.add("rv");
    element.style.setProperty("--d", `${(index % 4) * 0.09}s`);
    observer.observe(element);
  });
  // Keep headings readable until their reveal observer has been initialized.
  scope.root.setAttribute("data-motion", "");
  scope.add(() => scope.root.removeAttribute("data-motion"));
  const birthday = scope.root.querySelector(".bday");
  if (birthday) {
    const once = scope.observe(
      new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            birthday.classList.add("in");
            once.disconnect();
          }
        },
        { threshold: 0.18 },
      ),
    );
    once.observe(birthday);
  }
}

function counters(scope: MotionScope, reduced: boolean) {
  if (reduced) return;
  const observer = scope.observe(
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement,
            rating = element.classList.contains("big");
          const value = rating ? 4.9 : Number(element.dataset.n),
            suffix = element.dataset.s ?? "",
            start = performance.now();
          observer.unobserve(element);
          const draw = (time: number) => {
            const progress = Math.min(
                1,
                (time - start) / (rating ? 1400 : 1300),
              ),
              current = value * (1 - Math.pow(1 - progress, 3));
            element.textContent =
              (rating ? current.toFixed(1) : Math.round(current).toString()) +
              suffix;
            if (progress < 1) scope.frame(draw);
          };
          scope.frame(draw);
        });
      },
      { threshold: 0.6 },
    ),
  );
  scope.all(".mn[data-n],.rate .big").forEach((element) => {
    const original = element.textContent;
    element.textContent =
      (element.classList.contains("big") ? "0.0" : "0") +
      (element.dataset.s ?? "");
    observer.observe(element);
    scope.add(() => {
      element.textContent = original;
    });
  });
}

function fitBrand(scope: MotionScope) {
  let alive = true;
  const fit = () => {
    if (!alive) return;
    const canvas = document.createElement("canvas").getContext("2d");
    if (!canvas) return;
    const family = getComputedStyle(document.documentElement).getPropertyValue(
      "--font-anton",
    );
    canvas.font = `200px ${family}`;
    const cap = canvas.measureText("M").actualBoundingBoxAscent;
    if (cap > 20)
      scope
        .all<SVGElement & HTMLElement>("#ht,#ft")
        .forEach((element) =>
          element.setAttribute("font-size", ((246 * 200) / cap).toFixed(1)),
        );
  };
  void document.fonts.ready.then(fit);
  scope.add(() => {
    alive = false;
  });
}

function particles(scope: MotionScope, reduced: boolean) {
  if (reduced) return;
  scope.all(".hero>.fx,.dban .fx").forEach((container) => {
    for (let index = 0; index < 16; index++) {
      const particle = document.createElement("span"),
        size = 10 + Math.random() * 14;
      particle.className = "fk";
      particle.style.cssText = `left:${Math.random() * 96}%;width:${size}px;height:${size}px;animation-duration:${10 + Math.random() * 10}s;animation-delay:-${Math.random() * 18}s`;
      container.appendChild(particle);
      scope.add(() => particle.remove());
    }
  });
  scope.all("#corn .card,#product .card").forEach((card) => {
    const tap = (event: PointerEvent) => {
      if (matchMedia("(max-width:820px)").matches) {
        burst(card, event.clientX, event.clientY);
        haptic(10);
      }
    };
    card.addEventListener("pointerdown", tap);
    scope.add(() => {
      card.removeEventListener("pointerdown", tap);
      card.querySelectorAll(".kb").forEach((particle) => particle.remove());
    });
  });
  scope.all(".popall .pa").forEach((button) => {
    const tap = () => {
      button.classList.remove("tap");
      void button.offsetWidth;
      button.classList.add("tap");
      scope.timeout(() => button.classList.remove("tap"), 600);
    };
    button.addEventListener("click", tap);
    scope.add(() => button.removeEventListener("click", tap));
  });
}

function scrolling(scope: MotionScope, reduced: boolean, menu: boolean) {
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const lenis =
    !reduced && !matchMedia("(pointer:coarse)").matches
      ? new Lenis({ lerp: 0.065, wheelMultiplier: 0.9, smoothWheel: true })
      : null;
  if (lenis) {
    const tick = (time: number) => {
      lenis.raf(time);
      scope.frame(tick);
    };
    scope.frame(tick);
    scope.add(() => lenis.destroy());
  }
  const click = (event: MouseEvent) => {
    const anchor = (event.target as Element).closest<HTMLAnchorElement>(
      "a[href]",
    );
    if (
      !anchor ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const url = new URL(anchor.href);
    if (
      url.origin !== location.origin ||
      url.pathname !== location.pathname ||
      menu
    )
      return;
    const target = url.hash
      ? scope.root.querySelector<HTMLElement>(
          `#${CSS.escape(decodeURIComponent(url.hash.slice(1)))}`,
        )
      : document.body;
    if (!target) return;
    event.preventDefault();
    if (lenis)
      lenis.scrollTo(target === document.body ? 0 : target, {
        offset: target === document.body ? 0 : -70,
        duration: 1.6,
      });
    else if (target === document.body)
      window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
    else target.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
  };
  // Run before Link's handler so same-page anchors retain the original smooth scroll.
  document.addEventListener("click", click, { capture: true });
  scope.add(() =>
    document.removeEventListener("click", click, { capture: true }),
  );
  const header = scope.root.querySelector("header"),
    bar = scope.root.querySelector<HTMLElement>("#bar"),
    pop = scope.root.querySelector<HTMLElement>(".pop"),
    h1 = scope.root.querySelector<HTMLElement>(".hero h1"),
    pops = scope.root.querySelector<HTMLElement>(".pops"),
    rows = scope.all(".pops .pr"),
    tabs = scope.root.querySelector<HTMLElement>(".dt");
  const parallax = scope.all(".dpg [data-par]"),
    words = scope.all(".dpg [data-bw]");
  let pending = false,
    my = 0;
  const update = () => {
    pending = false;
    const y = scrollY,
      height = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${height > 0 ? y / height : 0})`;
    header?.classList.toggle("sc", y > 20);
    if (pop) {
      if (!reduced && innerWidth > 820)
        pop.style.setProperty("--py", `${y * 0.05 - my * 14}px`);
      else {
        // Desktop parallax must not survive a resize into the mobile flow.
        pop.style.removeProperty("--px");
        pop.style.removeProperty("--py");
      }
    }
    if (pops && !reduced) {
      const rect = pops.getBoundingClientRect(),
        progress = clamp(
          (innerHeight - rect.top) / (innerHeight + rect.height),
        );
      rows.forEach((row, index) => {
        row.style.transform = `translateX(${index % 2 ? -60 + progress * 60 : -progress * 60}vw)`;
      });
    }
    if (tabs) {
      const top = parseFloat(getComputedStyle(tabs).top);
      tabs.classList.toggle(
        "is-pinned",
        menu &&
          y > 0 &&
          Math.abs(tabs.getBoundingClientRect().top - top) <= 1.5,
      );
    }
    if (!reduced && menu) {
      parallax.forEach((element) => {
        if (!element.getClientRects().length) return;
        const rect = element.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > innerHeight + 200) return;
        const distance = rect.top + rect.height / 2 - innerHeight / 2;
        element.style.translate = `0 ${Math.max(-34, Math.min(34, -distance * Number(element.dataset.par))).toFixed(1)}px`;
      });
      words.forEach((element) => {
        const parent = element.parentElement?.parentElement;
        if (!parent?.getClientRects().length) return;
        const rect = parent.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > innerHeight) return;
        const progress = (innerHeight - rect.top) / (innerHeight + rect.height);
        element.style.transform = `translateX(${Number(element.dataset.bw) < 0 ? -progress * 45 : -45 + progress * 45}vw)`;
      });
    }
  };
  const request = () => {
    if (!pending) {
      pending = true;
      scope.frame(update);
    }
  };
  scope.on("scroll", request, { passive: true });
  scope.on("resize", request, { passive: true });
  window.addEventListener("madpop:panel", request);
  scope.add(() => window.removeEventListener("madpop:panel", request));
  update();
  if (fine && !reduced) {
    const cursor = scope.root.querySelector<HTMLElement>("#cur");
    let cx = 0,
      cy = 0,
      tx = 0,
      ty = 0,
      cursorFrame = false;
    const drawCursor = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      if (cursor) cursor.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.1) scope.frame(drawCursor);
      else cursorFrame = false;
    };
    scope.on("pointermove", (event) => {
      tx = event.clientX;
      ty = event.clientY;
      cursor?.classList.add("on");
      if (!cursorFrame) {
        cursorFrame = true;
        scope.frame(drawCursor);
      }
      const mx = event.clientX / innerWidth - 0.5;
      my = event.clientY / innerHeight - 0.5;
      if (pop && innerWidth > 820) {
        pop.style.setProperty("--px", `${-mx * 30}px`);
        pop.style.setProperty("--py", `${scrollY * 0.05 - my * 14}px`);
      }
      h1?.style.setProperty("--hx", `${-mx * 12}`);
    });
    const over = (event: PointerEvent) =>
      cursor?.classList.toggle(
        "h",
        !!(event.target as Element).closest("a,button,summary,.card,.loc"),
      );
    const leave = () => cursor?.classList.remove("on");
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerleave", leave);
    scope.add(() => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
    });
    scope.all("#product .card,#corn .card,#hc .card").forEach((card) => {
      const move = (event: PointerEvent) => {
        const rect = card.getBoundingClientRect(),
          x = (event.clientX - rect.left) / rect.width,
          y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--ry2", `${(x - 0.5) * 12}deg`);
        card.style.setProperty("--rx", `${(0.5 - y) * 12}deg`);
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
      };
      const reset = () => {
        card.style.setProperty("--ry2", "0deg");
        card.style.setProperty("--rx", "0deg");
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", reset);
      scope.add(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", reset);
      });
    });
  }
  const focusObserver = scope.observe(
    new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) =>
          entry.target.classList.toggle("focus", entry.isIntersecting),
        ),
      { rootMargin: "-36% 0px -36% 0px" },
    ),
  );
  scope
    .all("#product .card,#corn .card")
    .forEach((card) => focusObserver.observe(card));
}

function signature(scope: MotionScope) {
  const section = scope.root.querySelector<HTMLElement>("#signature"),
    header = scope.root.querySelector("header");
  if (!section || !header) return;
  const run = section.querySelector<HTMLElement>(".sig-run")!,
    pin = section.querySelector<HTMLElement>(".sig-pin")!,
    first = section.querySelector<HTMLElement>(".sig-flavour")!;
  const motion = matchMedia(
    "(prefers-reduced-motion:no-preference) and (min-height:540px)",
  );
  let pending = false,
    top = 0,
    previous = -1;
  const smooth = (value: number) => {
    value = clamp(value);
    return value * value * (3 - 2 * value);
  };
  const draw = () => {
    pending = false;
    if (!motion.matches || !run.getClientRects().length) return;
    const distance = Math.max(1, run.offsetHeight - pin.offsetHeight),
      progress = clamp((top - run.getBoundingClientRect().top) / distance);
    if (progress === previous) return;
    previous = progress;
    const t = clamp((progress - 0.17) / 0.66),
      reveal = smooth((t - 0.34) / 0.32),
      shift = Math.min(82, innerWidth * 0.045),
      off = innerWidth * 1.05;
    section.style.setProperty(
      "--sig-from",
      `${-shift * smooth(t / 0.66) - (off - shift) * smooth((t - 0.66) / 0.34)}px`,
    );
    section.style.setProperty(
      "--sig-to",
      `${shift * (1 - smooth((t - 0.34) / 0.66)) + (off - shift) * (1 - smooth(t / 0.34))}px`,
    );
    section.style.setProperty("--sig-first-alpha", `${1 - reveal}`);
    section.style.setProperty("--sig-next-alpha", `${reveal}`);
    section.style.setProperty(
      "--sig-copy-first",
      `${1 - smooth((t - 0.23) / 0.26)}`,
    );
    section.style.setProperty(
      "--sig-copy-next",
      `${smooth((t - 0.51) / 0.25)}`,
    );
    section.dataset.sigStep = reveal < 0.5 ? "1" : "2";
    section.style.setProperty(
      "--sig-first-hit",
      reveal < 0.5 ? "auto" : "none",
    );
    section.style.setProperty("--sig-next-hit", reveal < 0.5 ? "none" : "auto");
  };
  const queue = () => {
    if (!pending) {
      pending = true;
      scope.frame(draw);
    }
  };
  const layout = () => {
    top = Math.ceil(header.getBoundingClientRect().height) + 8;
    section.classList.toggle("sig-scroll", motion.matches);
    section.style.setProperty("--sig-top", `${top}px`);
    previous = -1;
    queue();
  };
  const focus = (event: FocusEvent) => {
    if (!motion.matches || !(event.target as Element).matches(".sig-menu-link"))
      return;
    const isFirst = first.contains(event.target as Node);
    if (isFirst ? previous > 0.17 : previous < 0.83) {
      const start = scrollY + run.getBoundingClientRect().top - top,
        distance = run.offsetHeight - pin.offsetHeight;
      window.scrollTo({
        top: start + distance * (isFirst ? 0.12 : 0.89),
        behavior: "instant",
      });
      draw();
    }
  };
  section.addEventListener("focusin", focus);
  scope.add(() => section.removeEventListener("focusin", focus));
  scope.on("scroll", queue, { passive: true });
  scope.on("resize", layout, { passive: true });
  scope.on("pageshow", layout);
  motion.addEventListener("change", layout);
  scope.add(() => motion.removeEventListener("change", layout));
  scope.observe(new ResizeObserver(layout)).observe(header);
  const title = scope.root.querySelector<HTMLElement>("#signature-title");
  if (title && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
    title.classList.add("sig-title-ready");
    const observer = scope.observe(
      new IntersectionObserver(
        (entries) => {
          if (
            !entries.some(
              (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.2,
            )
          )
            return;
          observer.disconnect();
          scope.frame(() =>
            scope.frame(() => title.classList.add("sig-title-shown")),
          );
        },
        { threshold: 0.2 },
      ),
    );
    observer.observe(title.parentElement!);
  }
  layout();
}

function pauseOffscreen(scope: MotionScope) {
  const animations = new Map<Element, Animation[]>(),
    seen = new WeakSet<Animation>();
  const observer = scope.observe(
    new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) =>
          animations.get(entry.target)?.forEach((animation) => {
            if (entry.isIntersecting) animation.play();
            else animation.pause();
          }),
        ),
      { rootMargin: "120px 0px 120px 0px" },
    ),
  );
  const scan = () =>
    document.getAnimations().forEach((animation) => {
      if (seen.has(animation)) return;
      const effect = animation.effect as KeyframeEffect | null,
        target = effect?.target;
      if (
        !(target instanceof Element) ||
        effect?.getComputedTiming().iterations !== Infinity ||
        !scope.root.contains(target) ||
        target.closest("#intro,header nav,.mbar")
      )
        return;
      seen.add(animation);
      const list = animations.get(target) ?? [];
      list.push(animation);
      animations.set(target, list);
      observer.observe(target);
    });
  scope.timeout(scan, 2200);
  scope.timeout(scan, 5000);
  window.addEventListener("madpop:panel", scan);
  scope.add(() => {
    window.removeEventListener("madpop:panel", scan);
    animations.forEach((list) => list.forEach((animation) => animation.play()));
  });
}

export function initializeMotion(menu: boolean, root: HTMLElement) {
  const scope = new MotionScope(root),
    reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
  scope.timeout(() => document.body.classList.add("ready"), 150);
  reveals(scope, reduced);
  counters(scope, reduced);
  fitBrand(scope);
  particles(scope, reduced);
  scrolling(scope, reduced, menu);
  signature(scope);
  if (!reduced) pauseOffscreen(scope);
  return () => scope.dispose();
}
