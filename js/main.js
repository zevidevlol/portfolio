window.ZEVI = window.ZEVI || {};

(function () {
  let cursorCtrl = null;

  function updateLocalTime() {
    const timeEl = document.querySelector("[data-local-time]");
    if (!timeEl) return;
    try {
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: window.ZEVI.DATA.brand.timezone || "UTC",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZoneName: "short",
      });
      timeEl.textContent = fmt.format(new Date());
    } catch {
      timeEl.textContent = "UTC";
    }
  }

  function initServicesAccordion() {
    const DATA = window.ZEVI.DATA;
    const copyTextWithFallback = window.ZEVI.copyTextWithFallback;
    const blades = Array.from(document.querySelectorAll(".forge-blade"));

    blades.forEach((blade) => {
      const trigger = blade.querySelector(".forge-blade__trigger");
      const panel = blade.querySelector(".forge-blade__panel");
      const stateLabel = blade.querySelector(".forge-blade__state");
      if (!trigger || !panel) return;

      trigger.addEventListener("click", () => {
        const isOpen = blade.getAttribute("data-open") === "true";
        blades.forEach((other) => {
          other.setAttribute("data-open", "false");
          const oTrigger = other.querySelector(".forge-blade__trigger");
          const oPanel = other.querySelector(".forge-blade__panel");
          const oState = other.querySelector(".forge-blade__state");
          oTrigger?.setAttribute("aria-expanded", "false");
          if (oPanel) oPanel.hidden = true;
          if (oState) oState.textContent = "+ OPEN";
        });

        if (!isOpen) {
          blade.setAttribute("data-open", "true");
          trigger.setAttribute("aria-expanded", "true");
          panel.hidden = false;
          if (stateLabel) stateLabel.textContent = "− CLOSE";
        }
      });

      const copyBtn = blade.querySelector("[data-copy-service-brief]");
      const serviceId = blade.getAttribute("data-service-id");
      copyBtn?.addEventListener("click", async () => {
        const svc = DATA.services.find((s) => s.id === serviceId);
        if (!svc) return;
        const ok = await copyTextWithFallback(svc.briefTemplate, null);
        copyBtn.textContent = ok ? "Brief copied" : "Copy failed";
        setTimeout(() => {
          copyBtn.textContent = "Copy commission brief";
        }, 2200);
      });
    });

    DATA.services.forEach((svc) => {
      const priceEl = document.querySelector(`[data-service-price="${svc.id}"]`);
      if (priceEl) {
        priceEl.textContent = svc.price ? svc.price : "Price: quoted per scope";
      }
    });
  }

  function initStackSelector() {
    const DATA = window.ZEVI.DATA;
    const detailName = document.querySelector("[data-stack-name]");
    const detailUsage = document.querySelector("[data-stack-usage]");
    const detailProjects = document.querySelector("[data-stack-projects]");
    const nodes = Array.from(document.querySelectorAll("[data-stack-item]"));

    function selectTech(name) {
      const item = DATA.stack.find((s) => s.name === name);
      if (!item) return;

      nodes.forEach((btn) => {
        const match = btn.getAttribute("data-stack-item") === name;
        btn.setAttribute("aria-pressed", match ? "true" : "false");
        if (btn.classList.contains("tag")) {
          btn.classList.toggle("tag--chalk", match);
        }
      });

      if (detailName) detailName.textContent = item.name;
      if (detailUsage) detailUsage.textContent = item.usage;
      if (detailProjects) {
        detailProjects.innerHTML = "";
        for (const proj of item.projects) {
          const span = document.createElement("span");
          span.className = "tag";
          span.textContent = proj;
          detailProjects.appendChild(span);
        }
      }
    }

    nodes.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectTech(btn.getAttribute("data-stack-item"));
      });
    });
  }

  function initProcessAndFaq() {
    const DATA = window.ZEVI.DATA;
    const paymentEl = document.querySelector("[data-payment-terms]");
    const revisionEl = document.querySelector("[data-revision-policy]");
    if (paymentEl) paymentEl.textContent = DATA.process.paymentTerms;
    if (revisionEl) revisionEl.textContent = DATA.process.revisionPolicy;

    const faqWrap = document.getElementById("faq-list");
    if (faqWrap) {
      const answered = DATA.process.faq.filter((item) => item.answer && item.answer.trim() !== "");
      if (answered.length === 0) {
        faqWrap.closest("[data-faq-section]")?.setAttribute("hidden", "");
      } else {
        faqWrap.innerHTML = "";
        for (const item of answered) {
          const details = document.createElement("details");
          details.className = "faq-item";
          const summary = document.createElement("summary");
          summary.textContent = item.question;
          const p = document.createElement("p");
          p.textContent = item.answer;
          details.append(summary, p);
          faqWrap.appendChild(details);
        }
      }
    }

    const testimonialsSection = document.getElementById("testimonials-section");
    const testimonialsList = document.getElementById("testimonials-list");
    if (testimonialsSection && testimonialsList) {
      const items = DATA.process.testimonials || [];
      testimonialsSection.hidden = items.length === 0;
      if (items.length > 0) {
        testimonialsList.innerHTML = "";
        for (const item of items) {
          const card = document.createElement("blockquote");
          card.className = "testimonial-card";
          const q = document.createElement("p");
          q.className = "testimonial-card__quote";
          q.textContent = `“${item.quote}”`;
          const meta = document.createElement("footer");
          meta.className = "testimonial-card__meta mono";
          meta.textContent = `${item.client} — ${item.context}`;
          card.append(q, meta);
          testimonialsList.appendChild(card);
        }
      }
    }
  }

  function initNavigationChrome() {
    const sections = Array.from(document.querySelectorAll("main > section[data-section-num]"));
    const notches = Array.from(document.querySelectorAll(".blade-notch"));
    const dockNum = document.querySelector("[data-dock-num]");
    const dockName = document.querySelector("[data-dock-name]");
    const dockTrigger = document.querySelector(".bottom-dock__trigger");
    const mobileMenu = document.getElementById("mobile-menu");
    const mobileClose = document.querySelector("[data-mobile-close]");

    function setActiveSection(id, num, label) {
      notches.forEach((n) => {
        n.classList.toggle("is-active", n.getAttribute("href") === `#${id}`);
      });
      if (dockNum) dockNum.textContent = num;
      if (dockName) dockName.textContent = label;
    }

    if ("IntersectionObserver" in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const el = entry.target;
              setActiveSection(
                el.id,
                el.getAttribute("data-section-num") || "01",
                el.getAttribute("data-section-name") || "HERO"
              );
            }
          }
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => observer.observe(sec));
    }

    dockTrigger?.addEventListener("click", () => {
      if (mobileMenu && !mobileMenu.open) mobileMenu.showModal();
    });

    mobileClose?.addEventListener("click", () => mobileMenu?.close());

    mobileMenu?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileMenu.close());
    });
  }

  function initMotionToggleAndMeta() {
    const DATA = window.ZEVI.DATA;
    const statusText = document.querySelector("[data-availability]");
    if (statusText) statusText.textContent = DATA.brand.availability;

    const yearEl = document.querySelector("[data-year]");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motionEnabled = !prefersReduced;
    document.documentElement.dataset.motion = motionEnabled ? "on" : "off";

    document.getElementById("back-to-top")?.addEventListener("click", () => {
      window.ZEVI.replayReverseSlash?.();
      window.scrollTo({ top: 0, behavior: motionEnabled ? "smooth" : "auto" });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMotionToggleAndMeta();
    updateLocalTime();
    setInterval(updateLocalTime, 30000);
    initNavigationChrome();
    initServicesAccordion();
    initStackSelector();
    initProcessAndFaq();
    window.ZEVI.initWork?.();
    window.ZEVI.initBriefAndDoors?.();
    window.ZEVI.initMotion?.();
  });
})();
