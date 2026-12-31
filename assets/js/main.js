/* ==========================================================================
   Funngro — New Pages Interactive Engine (Skill Tracks + Case Studies)
   Zero dependencies · Accessible ARIA states · Respects reduced-motion
   ========================================================================== */

(() => {
  "use strict";

  const formatINR = (num) => {
    const rounded = Math.round(num);
    return "₹" + rounded.toLocaleString("en-IN");
  };

  /* ---------- 1. Mobile Navigation Drawer ---------- */
  const menuBtn = document.querySelector("[data-menu-open]");
  const drawer = document.querySelector("[data-nav-drawer]");
  const backdrop = document.querySelector("[data-nav-backdrop]");
  const closeBtn = document.querySelector("[data-menu-close]");

  const setDrawer = (open) => {
    if (!drawer || !backdrop || !menuBtn) return;
    drawer.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
    if (open) {
      closeBtn?.focus();
    } else {
      menuBtn.focus();
    }
  };

  menuBtn?.addEventListener("click", () => setDrawer(true));
  closeBtn?.addEventListener("click", () => setDrawer(false));
  backdrop?.addEventListener("click", () => setDrawer(false));
  drawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  /* ---------- 2. Scroll Reveal (Progressive Enhancement) ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length > 0) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));
    }
  }

  /* ---------- 3. Accessible FAQ Accordions ---------- */
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const list = trigger.closest(".faq-list");

      // Close sibling items cleanly
      list?.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove("is-open");
          openItem.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
        }
      });

      trigger.setAttribute("aria-expanded", String(!expanded));
      item?.classList.toggle("is-open", !expanded);
    });
  });

  /* ---------- 4. Generic Filter Pills ---------- */
  document.querySelectorAll("[data-filter-group]").forEach((bar) => {
    const targetId = bar.getAttribute("data-filter-group");
    const grid = document.getElementById(targetId);
    const countEl = document.querySelector(`[data-filter-count="${targetId}"]`);
    if (!grid) return;

    const buttons = bar.querySelectorAll(".filter-btn");
    const cards = grid.querySelectorAll("[data-category]");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.getAttribute("data-filter");
        buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

        let visible = 0;
        cards.forEach((card) => {
          const cats = (card.getAttribute("data-category") || "").split(" ");
          const match = value === "all" || cats.includes(value);
          card.classList.toggle("is-hidden", !match);
          if (match) visible += 1;
        });

        if (countEl) {
          countEl.textContent = `${visible} shown`;
        }
      });
    });
  });

  /* ---------- 5. Accessible Modal Dialog ---------- */
  const modalBackdrop = document.getElementById("detail-modal");
  let lastTrigger = null;

  const openModal = (payload, triggerEl) => {
    if (!modalBackdrop) return;
    lastTrigger = triggerEl || document.activeElement;

    modalBackdrop.querySelector("[data-modal-tag]").textContent = payload.tag || "";
    modalBackdrop.querySelector("[data-modal-title]").textContent = payload.title || "";
    modalBackdrop.querySelector("[data-modal-summary]").textContent = payload.summary || "";

    const kpiWrap = modalBackdrop.querySelector("[data-modal-kpis]");
    kpiWrap.innerHTML = "";
    (payload.kpis || []).forEach(([label, val]) => {
      const box = document.createElement("div");
      box.className = "modal-kpi";
      const strong = document.createElement("strong");
      strong.textContent = val;
      const span = document.createElement("span");
      span.textContent = label;
      box.append(strong, span);
      kpiWrap.appendChild(box);
    });

    const listTitle = modalBackdrop.querySelector("[data-modal-list-title]");
    listTitle.textContent = payload.listTitle || "What's included";

    const listWrap = modalBackdrop.querySelector("[data-modal-list]");
    listWrap.innerHTML = "";
    (payload.bullets || []).forEach((text) => {
      const li = document.createElement("li");
      li.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
      const txt = document.createElement("span");
      txt.textContent = text;
      li.appendChild(txt);
      listWrap.appendChild(li);
    });

    const cta = modalBackdrop.querySelector("[data-modal-cta]");
    if (cta && payload.ctaText) {
      cta.textContent = payload.ctaText;
      if (payload.ctaHref) {
        cta.setAttribute("href", payload.ctaHref);
      }
      if (payload.prefillObjective) {
        cta.setAttribute("data-prefill-objective", payload.prefillObjective);
      } else {
        cta.removeAttribute("data-prefill-objective");
      }
    }

    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalBackdrop.querySelector("[data-modal-close]")?.focus();
  };

  const closeModal = () => {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  modalBackdrop?.querySelectorAll("[data-modal-close]").forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });
  modalBackdrop?.querySelector("[data-modal-cta]")?.addEventListener("click", (e) => {
    const prefill = e.currentTarget.getAttribute("data-prefill-objective");
    if (prefill) {
      const sel = document.getElementById("brief-objective");
      if (sel) sel.value = prefill;
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modalBackdrop?.classList.contains("is-open")) closeModal();
      else if (drawer?.classList.contains("is-open")) setDrawer(false);
    }
  });

  /* ---------- 6. Page 1: Skill Tracks Data & Earnings Calculator ---------- */
  const trackDetails = {
    "social-media": {
      tag: "Digital Growth Track",
      title: "Social Media Marketing",
      summary:
        "Manage brand promotion tasks, campus shoutouts, community polls, and Instagram/YouTube growth sprints tailored to Gen-Z audiences.",
      kpis: [
        ["Typical task pay", "₹300 – ₹1,800"],
        ["Weekly effort", "4 – 10 hrs"],
        ["Avg. payout rail", "UPI / 24h post-approval"],
      ],
      listTitle: "Core deliverables & skills you build",
      bullets: [
        "Execute verified brand reel shares, story polls, and launch-day amplification briefs.",
        "Draft short hooks, captions, and hashtag sets that drive real CTR and engagement.",
        "Read basic analytics (reach, saves, swipe-ups) to report campaign performance cleanly.",
        "Progress from solo briefs to leading regional Clan amplification cohorts.",
      ],
      ctaText: "Explore live tracks on Funngro ↗",
      ctaHref: "https://www.funngro.com/earn",
      rateMin: 110,
      rateMax: 210,
      avgTask: 650,
    },
    "video-editing": {
      tag: "Creative Track",
      title: "Video Editing & Reels",
      summary:
        "Turn raw brand footage and creator clips into thumb-stopping vertical Reels, YouTube Shorts, and UGC ads using mobile or desktop editors.",
      kpis: [
        ["Typical task pay", "₹450 – ₹2,800"],
        ["Weekly effort", "5 – 12 hrs"],
        ["Starter toolset", "CapCut / Premiere / DaVinci"],
      ],
      listTitle: "Core deliverables & skills you build",
      bullets: [
        "Cut snappy 15–45 second product reels with clean jump cuts, captions, and beat-synced transitions.",
        "Assemble UGC ad variants with multiple 3-second opening hooks for A/B testing.",
        "Format safe-zone overlays and export crisp 1080×1920 H.264 deliverables.",
        "Build a timestamped showreel link that unlocks higher-value D2C retainers.",
      ],
      ctaText: "Explore live tracks on Funngro ↗",
      ctaHref: "https://www.funngro.com/earn",
      rateMin: 155,
      rateMax: 300,
      avgTask: 950,
    },
    "content-writing": {
      tag: "Creative Track",
      title: "Content Writing & UGC Scripts",
      summary:
        "Write sharp product reviews, carousel copy, WhatsApp launch blurbs, blog drafts, and Hinglish/English short-form scripts for real Indian brands.",
      kpis: [
        ["Typical task pay", "₹300 – ₹1,600"],
        ["Weekly effort", "3 – 8 hrs"],
        ["Languages in demand", "English · Hinglish · Hindi"],
      ],
      listTitle: "Core deliverables & skills you build",
      bullets: [
        "Craft clear benefit-first captions, email subject lines, and landing-page microcopy.",
        "Localize campaign scripts into natural Hinglish and regional tones without robotic phrasing.",
        "Structure SEO-friendly outlines with real search intent and readable subheadings.",
        "Compile published clips into a portfolio Notion page for Pro-tier assignments.",
      ],
      ctaText: "Explore live tracks on Funngro ↗",
      ctaHref: "https://www.funngro.com/earn",
      rateMin: 105,
      rateMax: 200,
      avgTask: 580,
    },
    "web-dev": {
      tag: "Tech & Web Track",
      title: "Web, No-Code & App QA",
      summary:
        "Support startups with responsive landing pages, Webflow/Framer updates, bug testing, structured QA checklists, and usability recordings.",
      kpis: [
        ["Typical task pay", "₹600 – ₹5,000"],
        ["Weekly effort", "6 – 15 hrs"],
        ["Best for", "CS students & builders"],
      ],
      listTitle: "Core deliverables & skills you build",
      bullets: [
        "Run structured mobile & desktop QA passes documenting UI glitches, broken links, and load issues.",
        "Build responsive HTML/CSS/JS microsites, waitlists, and SEO-ready event pages.",
        "Audit core usability flows (onboarding, UPI checkout, OTP verification) from a Gen-Z lens.",
        "Ship verified work samples that stand out on college resumes and internship applications.",
      ],
      ctaText: "Explore live tracks on Funngro ↗",
      ctaHref: "https://www.funngro.com/earn",
      rateMin: 195,
      rateMax: 390,
      avgTask: 1450,
    },
    "graphic-design": {
      tag: "Creative Track",
      title: "Graphic Design & Carousels",
      summary:
        "Design crisp social carousels, YouTube thumbnails, pitch deck slides, and festive campaign banners using Canva or Figma.",
      kpis: [
        ["Typical task pay", "₹350 – ₹2,200"],
        ["Weekly effort", "4 – 10 hrs"],
        ["Starter toolset", "Figma / Canva Pro"],
      ],
      listTitle: "Core deliverables & skills you build",
      bullets: [
        "Apply brand color palettes, typography hierarchies, and clean grid alignment.",
        "Design high-CTR thumbnails and 5–7 slide Instagram educational carousels.",
        "Deliver editable Figma/Canva templates plus ready-to-post PNG/WebP exports.",
        "Learn rapid feedback loops with pre-moderated brand design briefs.",
      ],
      ctaText: "Explore live tracks on Funngro ↗",
      ctaHref: "https://www.funngro.com/earn",
      rateMin: 130,
      rateMax: 255,
      avgTask: 780,
    },
    "research-testing": {
      tag: "Research Track",
      title: "Surveys, Sampling & Referrals",
      summary:
        "The fastest zero-experience entry point: complete verified brand surveys, test new consumer apps, try product samples, and share referral campaigns.",
      kpis: [
        ["Typical task pay", "₹150 – ₹800"],
        ["Weekly effort", "2 – 6 hrs"],
        ["Entry barrier", "Zero prior portfolio"],
      ],
      listTitle: "Core deliverables & skills you build",
      bullets: [
        "Provide honest structured product feedback for D2C, fintech, and market research brands.",
        "Complete app onboarding journeys and report friction points clearly.",
        "Share verified referral campaigns with friends responsibly — zero spam rules.",
        "Earn your first UPI payout quickly and unlock higher-paying skill tracks.",
      ],
      ctaText: "Explore live tracks on Funngro ↗",
      ctaHref: "https://www.funngro.com/earn",
      rateMin: 80,
      rateMax: 145,
      avgTask: 320,
    },
  };

  document.querySelectorAll("[data-track-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-track-open");
      const data = trackDetails[key];
      if (data) openModal(data, btn);
    });
  });

  const earnCalc = document.getElementById("earnings-calculator");
  if (earnCalc) {
    const trackSelect = document.getElementById("calc-track");
    const hoursInput = document.getElementById("calc-hours");
    const hoursLabel = document.getElementById("calc-hours-val");
    const tierBtns = earnCalc.querySelectorAll("[data-tier]");
    const outRange = document.getElementById("out-monthly-range");
    const outWeekly = document.getElementById("out-weekly-avg");
    const outTasks = document.getElementById("out-tasks");
    const outTrackName = document.getElementById("out-track-name");
    const outPayout = document.getElementById("out-payout-note");

    const tierMult = {
      starter: { factor: 0.72, label: "Starter", bonus: "Build first 3 approved tasks" },
      creator: { factor: 1.0, label: "Creator", bonus: "Consistent weekly approvals" },
      pro: { factor: 1.38, label: "Pro", bonus: "Priority D2C & tech briefs" },
      clan: { factor: 1.85, label: "Clan Leader", bonus: "Team referral & bonus pool" },
    };

    let activeTier = "creator";

    const updateEarnings = () => {
      const trackKey = trackSelect.value;
      const track = trackDetails[trackKey] || trackDetails["social-media"];
      const hrs = Number(hoursInput.value);
      const mult = tierMult[activeTier].factor;

      hoursLabel.textContent = `${hrs} hrs / week`;

      const weeklyMin = hrs * track.rateMin * mult;
      const weeklyMax = hrs * track.rateMax * mult;
      const monthlyMin = weeklyMin * 4;
      const monthlyMax = weeklyMax * 4;
      const estTasks = Math.max(2, Math.round(((monthlyMin + monthlyMax) / 2) / track.avgTask));

      outRange.textContent = `${formatINR(monthlyMin)} – ${formatINR(monthlyMax)}`;
      outWeekly.textContent = formatINR((weeklyMin + weeklyMax) / 2);
      outTasks.textContent = `~${estTasks} briefs`;
      outTrackName.textContent = `${track.title} · ${tierMult[activeTier].label}`;
      outPayout.textContent = `Illustrative estimate · ${tierMult[activeTier].bonus}`;

      document.querySelectorAll("#tracks-grid .card").forEach((card) => {
        card.classList.toggle("is-highlighted", card.getAttribute("data-track-id") === trackKey);
      });
    };

    tierBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTier = btn.getAttribute("data-tier");
        tierBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        updateEarnings();
      });
    });

    trackSelect.addEventListener("change", updateEarnings);
    hoursInput.addEventListener("input", updateEarnings);
    updateEarnings();
  }

  /* ---------- 7. Page 2: Case Studies Data & Campaign ROI Estimator ---------- */
  const caseDetails = {
    "fintech-kyc": {
      tag: "BFSI & Fintech · Illustrative Benchmark",
      title: "High-Trust App Installs & Account Onboarding",
      summary:
        "Model playbook built for Indian fintech and banking brands targeting college-age and first-time digital earners across Tier 1–3 cities without inflated paid-social CPMs.",
      kpis: [
        ["Effective CPA", "₹48 – ₹75"],
        ["Launch speed", "48 hours"],
        ["Typical volume", "10,000+ actions"],
      ],
      listTitle: "Execution architecture & QA gates",
      bullets: [
        "Pre-screened youth cohort completes guided onboarding with screenshot + OTP timestamp checks.",
        "Zero-bot moderation filters duplicate devices and blocks misleading promotional claims.",
        "Daily pacing dashboard breaks down completions by city tier and creator cohort.",
        "Illustrative benchmark compares against paid-ad averages — final quotes scoped per brief.",
      ],
      ctaText: "Pre-fill this playbook brief ↓",
      ctaHref: "#launch-brief",
      prefillObjective: "cpi",
    },
    "d2c-ugc": {
      tag: "D2C Consumer · Illustrative Benchmark",
      title: "Multi-City UGC Reels & Social Proof Sprint",
      summary:
        "Model campaign for grooming, electronics, and lifestyle D2C brands seeking authentic creator videos in English and Hinglish for organic reach and Meta/YouTube whitelisting.",
      kpis: [
        ["Cost per UGC clip", "₹650 – ₹1,400"],
        ["First batch ETA", "5 days"],
        ["Content formats", "Reels · Shorts · Reviews"],
      ],
      listTitle: "Execution architecture & QA gates",
      bullets: [
        "Standardized shot-list briefs ensure clean lighting, product focus, and natural spoken hooks.",
        "Two-stage editorial review checks brand safety and pronunciation before payout release.",
        "Usage-rights summary clarifies organic repost vs. paid-ad whitelisting scope upfront.",
        "Illustrative benchmark figures reflect model D2C cohort economics.",
      ],
      ctaText: "Pre-fill this playbook brief ↓",
      ctaHref: "#launch-brief",
      prefillObjective: "ugc",
    },
    "research-pulse": {
      tag: "Market Research · Illustrative Benchmark",
      title: "Rapid Gen-Z Pulse Surveys & Concept Testing",
      summary:
        "Model workflow for consumer insights teams validating packaging, pricing elasticity, and app features directly with real students and young adults across India.",
      kpis: [
        ["Cost per response", "₹18 – ₹42"],
        ["1,500 responses", "24 – 36 hours"],
        ["City coverage", "Tier 1, 2 & 3"],
      ],
      listTitle: "Execution architecture & QA gates",
      bullets: [
        "Attention-check questions and minimum-time thresholds filter out low-effort answers.",
        "Balanced quotas across age bands, gender, and region prevent metro-only skew.",
        "Clean CSV + summary snapshot delivered with verbatim open-text sentiment themes.",
        "Illustrative benchmark figures represent typical structured survey specs.",
      ],
      ctaText: "Pre-fill this playbook brief ↓",
      ctaHref: "#launch-brief",
      prefillObjective: "surveys",
    },
    "mobility-campus": {
      tag: "Mobility & Campus · Illustrative Benchmark",
      title: "Hyperlocal Campus Activation & Test-Ride Leads",
      summary:
        "Model campaign combining digital discovery with campus referral leaders across Tier 1 and Tier 2 universities to drive high-intent registrations and event turnouts.",
      kpis: [
        ["Cost per lead", "₹55 – ₹95"],
        ["Campus pods", "120+ cities"],
        ["Lead check", "OTP-verified"],
      ],
      listTitle: "Execution architecture & QA gates",
      bullets: [
        "Clan Leaders run peer-to-peer WhatsApp, club, and hostel awareness waves.",
        "Geo-tagged attendance logs and unique referral links attribute every lead cleanly.",
        "Managed Funngro ops desk coordinates scheduling, FAQs, and winner payouts.",
        "Illustrative benchmark figures — exact CPL depends on city & eligibility criteria.",
      ],
      ctaText: "Pre-fill this playbook brief ↓",
      ctaHref: "#launch-brief",
      prefillObjective: "sampling",
    },
    "d2c-sampling": {
      tag: "FMCG & D2C · Illustrative Benchmark",
      title: "Product Sampling & Verified First-Trial Reviews",
      summary:
        "Model product-trial loop placing physical SKUs with verified young households and capturing honest photo reviews plus repeat-purchase feedback within 10 days.",
      kpis: [
        ["Cost per trial", "₹120 – ₹210"],
        ["Completion rate", "82% – 90%"],
        ["Review turnaround", "7 – 10 days"],
      ],
      listTitle: "Execution architecture & QA gates",
      bullets: [
        "Address & age eligibility verification reduces wasted sample dispatches.",
        "Post-delivery reminder sequences capture authentic unboxing photos and survey scores.",
        "Aggregated rating matrix helps brands spot packaging or taste objections early.",
        "Illustrative benchmark excludes physical manufacturing & shipping costs.",
      ],
      ctaText: "Pre-fill this playbook brief ↓",
      ctaHref: "#launch-brief",
      prefillObjective: "sampling",
    },
    "edtech-launch": {
      tag: "EdTech & Content · Illustrative Benchmark",
      title: "App Beta Testing, QA & Feature Launch Buzz",
      summary:
        "Model launch sprint combining structured bug-hunting checklists with student word-of-mouth buzz ahead of a major app release or seasonal cohort.",
      kpis: [
        ["Cost per QA test", "₹90 – ₹180"],
        ["Launch window", "3 – 5 days"],
        ["Bug reports", "Video + OS logs"],
      ],
      listTitle: "Execution architecture & QA gates",
      bullets: [
        "Testers span entry-level Android to flagship iOS devices across varied network speeds.",
        "Structured reproduction templates eliminate vague bug reports for engineering teams.",
        "Top testers transition smoothly into launch-day micro-influencer review waves.",
        "Illustrative benchmark figures — tailored to test-script length.",
      ],
      ctaText: "Pre-fill this playbook brief ↓",
      ctaHref: "#launch-brief",
      prefillObjective: "cpi",
    },
  };

  document.querySelectorAll("[data-case-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-case-open");
      const data = caseDetails[key];
      if (data) openModal(data, btn);
    });
  });

  const roiCalc = document.getElementById("roi-calculator");
  if (roiCalc) {
    const objSelect = document.getElementById("roi-objective");
    const budgetInput = document.getElementById("roi-budget");
    const budgetLabel = document.getElementById("roi-budget-val");
    const cityBtns = roiCalc.querySelectorAll("[data-city]");

    const outActions = document.getElementById("out-roi-actions");
    const outCpa = document.getElementById("out-roi-cpa");
    const outTurnaround = document.getElementById("out-roi-turnaround");
    const outSavings = document.getElementById("out-roi-savings");
    const barFunngroVal = document.getElementById("bar-funngro-val");
    const barAgencyVal = document.getElementById("bar-agency-val");
    const barFunngro = document.getElementById("bar-funngro");
    const barAgency = document.getElementById("bar-agency");
    const useCalcBtn = document.getElementById("use-estimate-btn");

    const objData = {
      cpi: { label: "Verified App Installs / CPI", cpa: 62, agencyCpa: 138, days: "48–72 hrs", unit: "installs" },
      ugc: { label: "UGC Videos & Reels", cpa: 950, agencyCpa: 2600, days: "5–7 days", unit: "videos" },
      surveys: { label: "Verified Gen-Z Surveys", cpa: 28, agencyCpa: 78, days: "24–48 hrs", unit: "responses" },
      sampling: { label: "Sampling & Campus Leads", cpa: 145, agencyCpa: 310, days: "7–10 days", unit: "trials/leads" },
    };

    const cityFactor = {
      tier1: 1.18,
      all: 1.0,
      tier23: 0.84,
    };

    let activeCity = "all";

    const updateRoi = () => {
      const key = objSelect.value;
      const spec = objData[key] || objData.cpi;
      const budget = Number(budgetInput.value);
      const mult = cityFactor[activeCity];

      const effCpa = Math.round(spec.cpa * mult);
      const agCpa = Math.round(spec.agencyCpa * mult);
      const actions = Math.max(10, Math.round(budget / effCpa));
      const savingsPct = Math.round((1 - effCpa / agCpa) * 100);

      budgetLabel.textContent = formatINR(budget);
      outActions.textContent = `${actions.toLocaleString("en-IN")} ${spec.unit}`;
      outCpa.textContent = formatINR(effCpa);
      outTurnaround.textContent = spec.days;
      outSavings.textContent = `${savingsPct}% lower CPA`;

      barFunngroVal.textContent = `${formatINR(effCpa)} / unit`;
      barAgencyVal.textContent = `${formatINR(agCpa)} / unit`;
      barFunngro.style.width = `${Math.max(18, Math.round((effCpa / agCpa) * 100))}%`;
      barAgency.style.width = "100%";

      if (useCalcBtn) {
        useCalcBtn.setAttribute("data-est-obj", key);
        useCalcBtn.setAttribute("data-est-budget", String(budget));
      }
    };

    cityBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCity = btn.getAttribute("data-city");
        cityBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        updateRoi();
      });
    });

    useCalcBtn?.addEventListener("click", () => {
      const sel = document.getElementById("brief-objective");
      const bud = document.getElementById("brief-budget");
      if (sel) sel.value = useCalcBtn.getAttribute("data-est-obj") || "cpi";
      if (bud) {
        const b = Number(useCalcBtn.getAttribute("data-est-budget") || "100000");
        bud.value = b < 100000 ? "under-1l" : b <= 300000 ? "1l-3l" : b <= 600000 ? "3l-6l" : "6l-plus";
      }
      document.getElementById("brief-name")?.focus({ preventScroll: true });
    });

    objSelect.addEventListener("change", updateRoi);
    budgetInput.addEventListener("input", updateRoi);
    updateRoi();
  }

  /* ---------- 8. Brand Campaign Brief Form Validation ---------- */
  const briefForm = document.getElementById("campaign-brief-form");
  if (briefForm) {
    const successBox = document.getElementById("brief-success");
    const successMeta = document.getElementById("brief-success-meta");

    const setErr = (id, msg) => {
      const el = document.getElementById(id);
      if (el) el.textContent = msg;
    };

    briefForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const name = briefForm.elements["name"].value.trim();
      const email = briefForm.elements["email"].value.trim();
      const company = briefForm.elements["company"].value.trim();
      const objective = briefForm.elements["objective"].value;
      const notes = briefForm.elements["notes"].value.trim();

      setErr("err-name", "");
      setErr("err-email", "");
      setErr("err-company", "");
      setErr("err-notes", "");

      if (name.length < 2) {
        setErr("err-name", "Please enter your full name.");
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setErr("err-email", "Please enter a valid work email address.");
        valid = false;
      }
      if (company.length < 2) {
        setErr("err-company", "Please enter your brand or company name.");
        valid = false;
      }
      if (notes.length < 15) {
        setErr("err-notes", "Share a brief goal (at least 15 characters) so our team can scope accurately.");
        valid = false;
      }

      if (!valid) return;

      const ref = "FG-" + Math.floor(100000 + Math.random() * 899999);
      const objLabel = briefForm.elements["objective"].selectedOptions[0]?.textContent || objective;
      successMeta.textContent = `Reference ${ref} · ${company} (${objLabel}). Note: this demo prototype validates your brief client-side — for live inquiries, email hello@funngro.com.`;
      briefForm.hidden = true;
      successBox.classList.add("is-visible");
      successBox.focus();
    });

    document.getElementById("brief-reset-btn")?.addEventListener("click", () => {
      briefForm.reset();
      briefForm.hidden = false;
      successBox.classList.remove("is-visible");
    });
  }
})();
