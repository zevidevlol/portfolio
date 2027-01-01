/**
 * Motion Choreography (pure native scrolling, zero scroll-hijacking or pin traps).
 */
window.ZEVI = window.ZEVI || {};

(function () {
  let heroAmbientInterval = null;
  let heroInView = true;
  let stackInView = true;
  let stackPausedByUser = false;
  let outerOrbitTween = null;
  let innerOrbitTween = null;
  let dripTween = null;

  function isMotionActive() {
    return document.documentElement.dataset.motion === "on";
  }

  function initTopStripAndProgressCrack() {
    const topStrip = document.querySelector(".top-strip");
    const crackPath = document.querySelector(".progress-crack path");
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    if (topStrip) {
      let lastY = window.scrollY;
      window.addEventListener(
        "scroll",
        () => {
          const y = window.scrollY;
          if (y > 90 && y > lastY + 4) {
            topStrip.classList.add("is-hidden");
          } else if (y < lastY - 4 || y <= 90) {
            topStrip.classList.remove("is-hidden");
          }
          lastY = y;
        },
        { passive: true }
      );
    }

    if (crackPath && gsap && ScrollTrigger) {
      const len = crackPath.getTotalLength();
      gsap.set(crackPath, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(crackPath, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
    }
  }

  function syncAmbientPlayback() {
    const active = isMotionActive() && !document.hidden;
    if (dripTween) {
      if (active && heroInView) dripTween.play();
      else dripTween.pause();
    }
    const orbitActive = active && stackInView && !stackPausedByUser;
    if (outerOrbitTween) {
      if (orbitActive) outerOrbitTween.play();
      else outerOrbitTween.pause();
    }
    if (innerOrbitTween) {
      if (orbitActive) innerOrbitTween.play();
      else innerOrbitTween.pause();
    }
  }

  function initHeroChoreography() {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger) return;

    const hero = document.getElementById("hero");
    const topHalf = document.querySelector(".hero__logo--top");
    const botHalf = document.querySelector(".hero__logo--bot");
    const slashBeam = document.querySelector(".hero__slash-beam");
    const drip = document.querySelector(".hero__drip");
    const cracks = document.querySelectorAll(".hero__crack-path");
    const heroTitle = document.querySelector(".hero__title");
    const heroSub = document.querySelector(".hero__sub");
    const heroCta = document.querySelector(".hero__cta");

    if (!hero || !topHalf || !botHalf) return;

    if (heroTitle && window.SplitText) {
      heroTitle.setAttribute("aria-label", heroTitle.textContent.trim());
      const split = new window.SplitText(heroTitle, { type: "lines" });
      split.lines.forEach((line) => line.setAttribute("aria-hidden", "true"));
      gsap.from(split.lines, {
        yPercent: 55,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "expo.out",
      });
    }

    if (heroSub) {
      gsap.from(heroSub, { y: 16, opacity: 0, duration: 0.65, delay: 0.18, ease: "expo.out" });
    }
    if (heroCta) {
      gsap.from(heroCta.children, { y: 14, opacity: 0, stagger: 0.08, duration: 0.55, delay: 0.28, ease: "expo.out" });
    }

    cracks.forEach((path) => {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, { strokeDashoffset: 0, duration: 1.0, ease: "power2.out", delay: 0.2 });
    });

    if (drip) {
      dripTween = gsap.to(drip, {
        scaleY: 2.1,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    function sweepSlash() {
      if (!slashBeam || !heroInView || document.hidden || !isMotionActive()) return;
      gsap.fromTo(
        slashBeam,
        { scaleX: 0, opacity: 0.95, transformOrigin: "left center" },
        { scaleX: 1, opacity: 0, duration: 0.7, ease: "power4.inOut" }
      );
    }
    setTimeout(sweepSlash, 450);
    heroAmbientInterval = setInterval(sweepSlash, 8000);

    const heroIo = new IntersectionObserver(
      (entries) => {
        heroInView = entries[0]?.isIntersecting ?? true;
        syncAmbientPlayback();
      },
      { threshold: 0.05 }
    );
    heroIo.observe(hero);

    if (window.matchMedia("(pointer: fine)").matches) {
      const monolith = document.querySelector(".hero__monolith");
      const xTop = gsap.quickTo(topHalf, "x", { duration: 0.35, ease: "power2.out" });
      const yTop = gsap.quickTo(topHalf, "y", { duration: 0.35, ease: "power2.out" });
      const xBot = gsap.quickTo(botHalf, "x", { duration: 0.35, ease: "power2.out" });
      const yBot = gsap.quickTo(botHalf, "y", { duration: 0.35, ease: "power2.out" });
      const xMono = monolith ? gsap.quickTo(monolith, "x", { duration: 0.6, ease: "power2.out" }) : null;

      hero.addEventListener("pointermove", (e) => {
        if (!isMotionActive()) return;
        const rect = hero.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        xTop(nx * 6);
        yTop(ny * 4);
        xBot(-nx * 6);
        yBot(-ny * 4);
        if (xMono) xMono(-nx * 18);
      });

      hero.addEventListener("pointerleave", () => {
        xTop(0);
        yTop(0);
        xBot(0);
        yBot(0);
        if (xMono) xMono(0);
      });
    }

    // Natural scroll-linked split (no pin trap!)
    gsap
      .timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
      .to(topHalf, { xPercent: -22, yPercent: -14, opacity: 0.3, ease: "none" }, 0)
      .to(botHalf, { xPercent: 22, yPercent: 14, opacity: 0.3, ease: "none" }, 0)
      .fromTo(slashBeam, { scaleX: 0, opacity: 0.9 }, { scaleX: 1.1, opacity: 0.15, ease: "none" }, 0);
  }

  function initSectionScrollChoreography() {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger) return;

    const dossierSlab = document.querySelector(".dossier__slab");
    const dossierBio = document.querySelector(".dossier__bio");
    const dossierBadge = document.querySelector(".dossier__badge");
    const factStrips = gsap.utils.toArray(".fact-strip");
    const workSection = document.getElementById("work");
    const workBgWord = document.querySelector(".work__bg-word");
    const shards = gsap.utils.toArray(".shard");
    const cutPath = document.querySelector(".process-cutline__path");
    const stations = gsap.utils.toArray(".station");
    const hubLogo = document.querySelector(".contact__hub-logo");

    // 02 Identity: heavy settle + brief 2px shake + badge rotation + bio word brighten
    if (dossierSlab) {
      gsap.from(dossierSlab, {
        y: 52,
        opacity: 0,
        duration: 0.8,
        ease: "expo.out",
        scrollTrigger: { trigger: "#identity", start: "top 80%", once: true },
        onComplete: () => {
          gsap.fromTo(dossierSlab, { x: -2 }, { x: 0, duration: 0.16, repeat: 2, yoyo: true, ease: "power1.inOut" });
        },
      });
    }

    if (dossierBio && window.SplitText) {
      dossierBio.setAttribute("aria-label", dossierBio.textContent.trim());
      const bioSplit = new window.SplitText(dossierBio, { type: "words" });
      bioSplit.words.forEach((w) => w.setAttribute("aria-hidden", "true"));
      gsap.fromTo(
        bioSplit.words,
        { color: "#8a8986" },
        {
          color: "#0b0b0b",
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: "#identity",
            start: "top 75%",
            end: "top 35%",
            scrub: true,
          },
        }
      );
    }

    if (dossierBadge) {
      gsap.to(dossierBadge, {
        rotation: 36,
        ease: "none",
        scrollTrigger: { trigger: "#identity", start: "top bottom", end: "bottom top", scrub: true },
      });
    }

    factStrips.forEach((strip, i) => {
      gsap.from(strip, {
        x: i % 2 === 0 ? -56 : 56,
        opacity: 0,
        duration: 0.65,
        ease: "expo.out",
        scrollTrigger: { trigger: strip, start: "top 88%", once: true },
      });
    });

    // 03 Services hover neighbor nudge + smooth expand transform + SVG glyph animation
    const blades = gsap.utils.toArray(".forge-blade");
    blades.forEach((blade, idx) => {
      const trigger = blade.querySelector(".forge-blade__trigger");
      const panel = blade.querySelector(".forge-blade__panel");
      const glyphShapes = blade.querySelectorAll(
        ".forge-blade__glyph line, .forge-blade__glyph rect, .forge-blade__glyph polygon, .forge-blade__glyph polyline, .forge-blade__glyph path"
      );
      trigger?.addEventListener("click", () => {
        if (!isMotionActive()) return;
        requestAnimationFrame(() => {
          if (blade.getAttribute("data-open") === "true" && panel && !panel.hidden) {
            gsap.fromTo(
              panel,
              { opacity: 0, y: -8 },
              { opacity: 1, y: 0, duration: 0.2, ease: "power2.out", clearProps: "transform" }
            );
            if (glyphShapes.length) {
              gsap.fromTo(
                glyphShapes,
                { opacity: 0, scale: 0.92, transformOrigin: "center" },
                { opacity: 1, scale: 1, duration: 0.22, stagger: 0.03, ease: "power2.out" }
              );
            }
          }
        });
      });
      blade.addEventListener("mouseenter", () => {
        if (!isMotionActive()) return;
        if (blades[idx - 1]) gsap.to(blades[idx - 1], { y: -3, duration: 0.16, ease: "power2.out" });
        if (blades[idx + 1]) gsap.to(blades[idx + 1], { y: 3, duration: 0.16, ease: "power2.out" });
      });
      blade.addEventListener("mouseleave", () => {
        if (blades[idx - 1]) gsap.to(blades[idx - 1], { y: 0, duration: 0.16, ease: "power2.out" });
        if (blades[idx + 1]) gsap.to(blades[idx + 1], { y: 0, duration: 0.16, ease: "power2.out" });
      });
    });

    // 06 FAQ fast ease expand
    document.querySelectorAll(".faq-item").forEach((details) => {
      details.addEventListener("toggle", () => {
        if (!isMotionActive() || !details.open) return;
        const body = details.querySelector("p");
        if (body) {
          gsap.fromTo(
            body,
            { opacity: 0, y: -6 },
            { opacity: 1, y: 0, duration: 0.18, ease: "power2.out", clearProps: "transform" }
          );
        }
      });
    });

    // 04 Work: natural scroll stagger + WORK outline parallax (no pin trap!)
    if (workSection && shards.length) {
      gsap.from(shards, {
        y: 28,
        opacity: 0,
        stagger: 0.07,
        duration: 0.55,
        ease: "power2.out",
        scrollTrigger: { trigger: workSection, start: "top 78%", once: true },
      });
    }
    if (workSection && workBgWord) {
      gsap.to(workBgWord, {
        xPercent: -14,
        ease: "none",
        scrollTrigger: { trigger: workSection, start: "top bottom", end: "bottom top", scrub: true },
      });
    }

    const petDiagramLine = document.querySelector(".shard__diagram polyline");
    if (petDiagramLine) {
      const dLen = petDiagramLine.getTotalLength();
      gsap.set(petDiagramLine, { strokeDasharray: dLen, strokeDashoffset: dLen });
      gsap.to(petDiagramLine, {
        strokeDashoffset: 0,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: { trigger: "#work", start: "top 75%", once: true },
      });
    }

    // 05 Stack Orbit counter-rotating rings (briefly pauses on click, resumes on leave/timeout)
    const stackSection = document.getElementById("stack");
    const orbitStage = document.querySelector(".orbit-stage");
    const stackDetail = document.querySelector(".stack-detail");
    const outerRing = document.querySelector(".orbit-ring--outer");
    const innerRing = document.querySelector(".orbit-ring--inner");

    if (outerRing && innerRing) {
      outerOrbitTween = gsap.to(outerRing, { rotation: 360, duration: 22, repeat: -1, ease: "none" });
      innerOrbitTween = gsap.to(innerRing, { rotation: -360, duration: 16, repeat: -1, ease: "none" });
    }

    function setOrbitPaused(paused) {
      stackPausedByUser = paused;
      syncAmbientPlayback();
    }

    if (stackSection) {
      const stackIo = new IntersectionObserver(
        (entries) => {
          stackInView = entries[0]?.isIntersecting ?? true;
          syncAmbientPlayback();
        },
        { threshold: 0.05 }
      );
      stackIo.observe(stackSection);

      let resumeTimer = null;
      document.querySelectorAll("[data-stack-item]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setOrbitPaused(true);
          clearTimeout(resumeTimer);
          resumeTimer = setTimeout(() => setOrbitPaused(false), 2600);
          if (stackDetail && isMotionActive()) {
            gsap.fromTo(
              stackDetail,
              { opacity: 0.7, x: 8 },
              { opacity: 1, x: 0, duration: 0.18, ease: "power2.out", clearProps: "transform" }
            );
          }
        });
      });

      orbitStage?.addEventListener("mouseleave", () => {
        clearTimeout(resumeTimer);
        setOrbitPaused(false);
      });
    }

    // 06 Process SVG cut line draw + station snap
    if (cutPath) {
      const len = cutPath.getTotalLength();
      gsap.set(cutPath, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(cutPath, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".process-wrap",
          start: "top 78%",
          end: "bottom 58%",
          scrub: 0.4,
          onUpdate: (self) => {
            const p = self.progress;
            stations.forEach((st, idx) => {
              st.classList.toggle("is-reached", p >= idx / stations.length);
            });
          },
        },
      });
    }

    // 07 Contact hub-stacked heavy drop-in + dust shards scatter
    if (hubLogo) {
      const dustShards = gsap.utils.toArray(".dust-shard");
      const dropTl = gsap.timeline({
        scrollTrigger: { trigger: "#contact", start: "top 80%", once: true },
      });
      dropTl.from(hubLogo, {
        y: -56,
        opacity: 0,
        duration: 0.8,
        ease: "expo.out",
      });
      if (dustShards.length) {
        dropTl.fromTo(
          dustShards,
          { opacity: 0, y: -6, scale: 0.5 },
          {
            opacity: 0.85,
            y: 4,
            x: (i) => (i - 2) * 12,
            scale: 1,
            duration: 0.6,
            stagger: 0.04,
            ease: "expo.out",
          },
          0.35
        );
      }
    }
  }

  window.ZEVI.replayReverseSlash = function replayReverseSlash() {
    const slash = document.getElementById("reverse-slash");
    if (!slash || !window.gsap || !isMotionActive()) return;
    window.gsap.fromTo(
      slash,
      { scaleX: 1, opacity: 0.95, transformOrigin: "right center" },
      { scaleX: 0, opacity: 0, duration: 0.55, ease: "power4.inOut" }
    );
  };

  window.ZEVI.initMotion = function initMotion() {
    if (!isMotionActive() || !window.gsap) return;

    window.gsap.registerPlugin(window.ScrollTrigger);
    if (window.SplitText) window.gsap.registerPlugin(window.SplitText);

    document.addEventListener("visibilitychange", syncAmbientPlayback);

    initTopStripAndProgressCrack();
    initHeroChoreography();
    initSectionScrollChoreography();
  };

  window.ZEVI.setMotionEnabled = function setMotionEnabled(enabled) {
    if (!enabled) {
      if (heroAmbientInterval) {
        clearInterval(heroAmbientInterval);
        heroAmbientInterval = null;
      }
      dripTween?.kill();
      outerOrbitTween?.kill();
      innerOrbitTween?.kill();
      if (window.ScrollTrigger) {
        window.ScrollTrigger.getAll().forEach((st) => st.kill());
      }
      if (window.gsap) {
        window.gsap.set("*", { clearProps: "transform,opacity,strokeDashoffset,color" });
      }
    } else {
      window.ZEVI.initMotion();
    }
  };
})();
