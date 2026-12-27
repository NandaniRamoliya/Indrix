(function () {
  var root = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function pulseSwap(el) {
    if (!el || reduced) return;
    el.classList.remove("swap-anim");
    void el.offsetWidth;
    el.classList.add("swap-anim");
  }

  // ---------- Light / dark mode ----------
  var themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var cur = root.getAttribute("data-theme") || "dark";
      var next = cur === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("indrix.theme", next); } catch (e) {}
    });
  }

  // ---------- Mobile menu ----------
  var menuBtn = document.getElementById("menuBtn");
  var links = document.getElementById("navLinks");
  if (menuBtn && links) {
    var setMenu = function (open) {
      links.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    };
    menuBtn.addEventListener("click", function () { setMenu(!links.classList.contains("open")); });
    links.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  }

  // ---------- Hero Interactive Workflow Switcher ----------
  var simData = {
    ai: { in: "Company PDFs & Catalogue", mid: "RAG + LLM Agent (MCP)", out: "24/7 Instant Answers" },
    wa: { in: "Customer WhatsApp Chat", mid: "WhatsApp API + n8n", out: "Bookings, Orders & Alerts" },
    scrape: { in: "Google Maps & Web Pages", mid: "Playwright + Python", out: "Clean Sheet, CSV or SQL" },
    web: { in: "Business Goals & Brand", mid: "FastAPI + Web UI", out: "High-Converting Live Site" }
  };
  var simTabs = document.querySelectorAll(".sim-tab");
  var simIn = document.getElementById("simIn");
  var simMid = document.getElementById("simMid");
  var simOut = document.getElementById("simOut");
  var simFlow = document.getElementById("simFlow");

  simTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var d = simData[btn.getAttribute("data-sim")];
      if (!d) return;
      simTabs.forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      if (simIn) simIn.textContent = d.in;
      if (simMid) simMid.textContent = d.mid;
      if (simOut) simOut.textContent = d.out;
      pulseSwap(simFlow);
    });
  });

  // ---------- Interactive Capabilities Studio Inspector ----------
  var capData = [
    {
      tag: "AI & LLMS",
      title: "AI Agents & Custom Chatbots (RAG)",
      desc: "We build private AI assistants that read your company PDFs, pricing sheets and SOPs — answering customers accurately and triggering real actions through MCP tools without inventing answers.",
      deliver: [
        "Document Q&A over your catalogues, manuals and policies",
        "Lead-qualifying chat and WhatsApp assistant",
        "OpenAI, Claude or Gemini integration with tool-calling"
      ],
      chips: ["AI Agents", "RAG & Embeddings", "OpenAI / Claude / Gemini", "MCP Protocol"],
      cta: "Build an AI Agent →",
      need: "AI Agent / Custom Chatbot (RAG)"
    },
    {
      tag: "AUTOMATION",
      title: "WhatsApp & n8n Workflow Automation",
      desc: "Connect WhatsApp, Google Sheets, CRMs and email so orders, appointment bookings, reminders and lead follow-ups run 24/7 with zero manual copy-paste.",
      deliver: [
        "Official WhatsApp Business Cloud API bots & reminders",
        "n8n multi-app automation flows and webhook triggers",
        "Google Sheets, Telegram and CRM synchronization"
      ],
      chips: ["WhatsApp Cloud API", "n8n Workflows", "Telegram Bots", "Google Sheets Sync"],
      cta: "Automate My Workflow →",
      need: "WhatsApp or n8n Workflow Automation"
    },
    {
      tag: "SCRAPING & DATA",
      title: "Web Scraping & Lead Data Pipelines",
      desc: "Pull clean business leads, Google Maps listings, product catalogues and pricing tables automatically into structured Excel, CSV, JSON or database feeds.",
      deliver: [
        "Playwright and Selenium automated data collection",
        "Deduplicated, verified lead sheets ready for outreach",
        "Scheduled website monitoring and data enrichment"
      ],
      chips: ["Python", "Playwright", "Selenium", "Apify & Apollo", "Google Maps Data"],
      cta: "Build a Data Pipeline →",
      need: "Web Scraping / Lead Extraction"
    },
    {
      tag: "WEB & MOBILE",
      title: "Business Websites, Dashboards & Flutter UI",
      desc: "Fast, mobile-first business websites (English, Hindi, Gujarati), internal client portals and Flutter screens engineered to convert visitors into WhatsApp enquiries and calls.",
      deliver: [
        "Responsive company & product websites with SEO basics",
        "Multi-language switching and Google Analytics (GA4)",
        "Flutter mobile UI views and custom admin dashboards"
      ],
      chips: ["HTML5 / CSS3 / JS", "React / Preact", "Flutter & Dart", "Cloudflare Pages"],
      cta: "Build a Website →",
      need: "Custom Business Website or Dashboard"
    },
    {
      tag: "MACHINE LEARNING",
      title: "Machine Learning & Document Classification",
      desc: "Custom ML models trained on your domain data for automated classification, security/malware detection, scoring and predictive analytics.",
      deliver: [
        "Data cleaning, EDA and feature engineering",
        "Classification and detection models (e.g. PDF analysis)",
        "Hosted behind fast APIs ready for production use"
      ],
      chips: ["Scikit-Learn", "Pandas & NumPy", "EDA & Matplotlib", "Model Tuning"],
      cta: "Discuss an ML Model →",
      need: "Machine Learning / Data Analysis"
    },
    {
      tag: "BACKEND & APIS",
      title: "FastAPI Backends, Databases & Payments",
      desc: "Clean, fast server backends connecting your apps, databases and payment gateways reliably under real customer traffic.",
      deliver: [
        "Python FastAPI, Flask and Node.js Express REST APIs",
        "Razorpay & UPI payment links with webhook verification",
        "SQL, SQLite and Supabase database architecture"
      ],
      chips: ["FastAPI & Flask", "Node.js", "SQL / SQLite / Supabase", "Razorpay / UPI"],
      cta: "Build a Backend API →",
      need: "FastAPI Backend / Payment Integration"
    }
  ];

  var capBtns = document.querySelectorAll(".cap-item");
  var insTag = document.getElementById("insTag");
  var insTitle = document.getElementById("insTitle");
  var insDesc = document.getElementById("insDesc");
  var insDeliver = document.getElementById("insDeliver");
  var insChips = document.getElementById("insChips");
  var insCta = document.getElementById("insCta");
  var capInspector = document.getElementById("capInspector");
  var needSelect = document.querySelector('#contactForm select[name="need"]');

  capBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = capData[Number(btn.getAttribute("data-cap"))];
      if (!item) return;
      capBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      if (insTag) insTag.textContent = item.tag;
      if (insTitle) insTitle.textContent = item.title;
      if (insDesc) insDesc.textContent = item.desc;
      if (insDeliver) {
        insDeliver.innerHTML = item.deliver.map(function (d) { return "<li>" + d + "</li>"; }).join("");
      }
      if (insChips) {
        insChips.innerHTML = item.chips.map(function (c) { return "<li>" + c + "</li>"; }).join("");
      }
      if (insCta) {
        insCta.textContent = item.cta;
        insCta.onclick = function () {
          if (needSelect) {
            needSelect.value = item.need;
            needSelect.dispatchEvent(new Event("change"));
          }
        };
      }
      pulseSwap(capInspector);
    });
  });

  // ---------- Interactive Time-Saved Estimator ----------
  var hoursRange = document.getElementById("hoursRange");
  var hoursLabel = document.getElementById("hoursLabel");
  var hoursSaved = document.getElementById("hoursSaved");
  var daysSaved = document.getElementById("daysSaved");
  var roiCta = document.getElementById("roiCta");
  var detailsField = document.querySelector('#contactForm textarea[name="details"]');

  if (hoursRange) {
    var updateRoi = function () {
      var hrs = Number(hoursRange.value) || 15;
      var monthly = Math.round(hrs * 4 * 0.8);
      var days = Math.max(1, Math.round(monthly / 8));
      if (hoursLabel) hoursLabel.textContent = hrs + " hrs / week";
      if (hoursSaved) hoursSaved.textContent = "~" + monthly + " hrs";
      if (daysSaved) daysSaved.textContent = "~" + days + " days";
      if (roiCta) roiCta.textContent = "Automate these " + hrs + " hrs/wk →";
    };
    hoursRange.addEventListener("input", updateRoi);
    updateRoi();
    if (roiCta) {
      roiCta.addEventListener("click", function () {
        if (needSelect) {
          needSelect.value = "WhatsApp or n8n Workflow Automation";
          needSelect.dispatchEvent(new Event("change"));
        }
        if (detailsField && !detailsField.value.trim()) {
          detailsField.value = "We spend roughly " + hoursRange.value + " hours/week on manual follow-ups & data tasks and want to automate it.";
        }
      });
    }
  }

  // ---------- Interactive EN / HI preview toggle + R&D Lab switcher (#work) ----------
  var langBtn = document.getElementById("langPreviewBtn");
  var browserStage = document.getElementById("browserStage");
  var pEye = document.getElementById("previewEyebrow");
  var pHead = document.getElementById("previewHeading");
  var pSub = document.getElementById("previewSub");
  var pPills = document.getElementById("previewPills");
  if (langBtn && pHead && pSub) {
    var isHindi = false;
    langBtn.addEventListener("click", function () {
      isHindi = !isHindi;
      langBtn.textContent = isHindi ? "HI / EN" : "EN / HI";
      if (isHindi) {
        if (pEye) pEye.textContent = "निर्माण · स्थापना 1984 · हिम्मतनगर";
        pHead.textContent = "भारी-भरकम ट्रक बॉडी और टिपर";
        pSub.textContent = "इंग्लिश और हिंदी भाषा स्विच, प्रोडक्ट कैटलॉग और सीधे WhatsApp/कॉल पूछताछ के साथ।";
        if (pPills) pPills.innerHTML = "<span>टिपर</span><span>डम्पर</span><span>ट्रेलर</span><span>WhatsApp पूछताछ</span>";
      } else {
        if (pEye) pEye.textContent = "MANUFACTURING · EST. 1984 · HIMATNAGAR";
        pHead.textContent = "Heavy-Duty Truck Bodies & Tippers";
        pSub.textContent = "Multi-page B2B showcase with instant English & Hindi switching, product specs & direct enquiry flow.";
        if (pPills) pPills.innerHTML = "<span>Tippers</span><span>Dumpers</span><span>Trailers</span><span>WhatsApp Enquiry</span>";
      }
      pulseSwap(browserStage);
    });
  }

  var labData = {
    pinpage: "<b>PinPage</b> — Fast-launch multi-section websites generated and customised for local Indian businesses.",
    replix: "<b>Replix</b> — WhatsApp Business automation & smart customer follow-up flows being hardened for SMEs.",
    orbit: "<b>Orbit</b> — Internal AI research workspace connecting company docs, scraped leads & agent tools."
  };
  var labPills = document.querySelectorAll(".lab-pill");
  var labReadout = document.getElementById("labReadout");
  labPills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      var html = labData[pill.getAttribute("data-lab")];
      if (!html) return;
      labPills.forEach(function (p) { p.classList.remove("active"); p.setAttribute("aria-selected", "false"); });
      pill.classList.add("active");
      pill.setAttribute("aria-selected", "true");
      if (labReadout) {
        labReadout.innerHTML = html;
        pulseSwap(labReadout);
      }
    });
  });

  // ---------- Software Development Model Choices + Process Stage Inspector (#process) ----------
  var procModels = {
    fixed: {
      note: "<b>Fixed-Scope:</b> Best for business websites, dashboards &amp; defined tools — scope locked upfront, straight into production build.",
      label: "FIXED-SCOPE",
      steps: [
        { title: "Requirement Lock", short: "Confirm pages, languages, integrations and exact deliverables before writing code.", desc: "We document your exact pages, features, languages and API needs in one short scope note so expectations and timeline stay clear from day one.", out: "Written scope, fixed timeline & clear milestone plan" },
        { title: "Structure & Wireframe", short: "Approve layout and flow cleanly upfront so zero dev hours go into guesswork.", desc: "You review page hierarchy, copy placement and CTA routes before full engineering starts — eliminating wasted rework or throwaway prototypes.", out: "Approved page structure, copy layout & design direction" },
        { title: "Build & QA Testing", short: "Clean production code tested across mobile screens, SEO, analytics and links.", desc: "We build responsive UI, fast loading assets, SEO metadata, analytics tags and contact workflows directly in production code.", out: "Tested responsive build verified across desktop and mobile" },
        { title: "Launch & Handover", short: "Deployment to your custom domain or cloud plus ongoing support when needed.", desc: "Clean deployment to Cloudflare Pages, Netlify or your server, domain verification, and direct support whenever updates are needed.", out: "Live domain launch, analytics active & clean source repo" }
      ]
    },
    agile: {
      note: "<b>Agile Sprints:</b> Best for RAG AI agents, FastAPI backends &amp; custom web apps — shipped iteratively module-by-module in weekly sprints.",
      label: "AGILE SPRINTS",
      steps: [
        { title: "Architecture & Data Map", short: "Define schemas, LLM/RAG sources, API endpoints and guardrails upfront.", desc: "We map your PDFs, databases, auth flows and model/API boundaries first so every sprint builds onto a clean foundation.", out: "System architecture, API contract & data schema" },
        { title: "Sprint Backlog Plan", short: "Prioritise core features into weekly usable releases instead of disposable demos.", desc: "Rather than spending engineering time on separate throwaway prototypes, Sprint 1 builds the highest-value real module directly.", out: "Weekly sprint plan ordered by business impact" },
        { title: "Iterative Sprint Builds", short: "Working API, AI pipeline and UI modules reviewed at each sprint check-in.", desc: "You review real progress at every milestone and refine behavior early while each layer — backend, RAG & UI — comes together.", out: "Verified working milestones ready to test in staging" },
        { title: "Hardening & Deployment", short: "Load checks, fallback guards, logging and cloud rollout for live traffic.", desc: "We verify edge cases, API rate limits, error fallbacks and analytics before opening the system to your team and customers.", out: "Production deployment + ongoing sprint support option" }
      ]
    },
    workflow: {
      note: "<b>Workflow Blueprint:</b> Best for WhatsApp API, n8n flows &amp; data pipelines — map triggers and sheet schemas on paper before wiring APIs.",
      label: "WORKFLOW BLUEPRINT",
      steps: [
        { title: "Bottleneck Mapping", short: "Pinpoint the repetitive messages, sheet updates or scraping tasks costing hours.", desc: "We review your current WhatsApp enquiries, CRM sheets or target websites to isolate exactly what triggers automation and what output you need.", out: "Trigger list, source/target fields & automation goal" },
        { title: "Flow & API Blueprint", short: "Approve the workflow diagram and data fields in 15 minutes before coding.", desc: "Every webhook route, WhatsApp template, retry path and sheet column is mapped cleanly upfront so nothing gets built twice.", out: "Approved automation flowchart & payload specification" },
        { title: "Integration & Dry Run", short: "Wire WhatsApp Cloud API, n8n nodes or Playwright scrapers with test runs.", desc: "We connect webhooks, deduplication checks and fallback handling cleanly and verify outputs against real sample payloads.", out: "End-to-end tested workflow with clean sheet/CRM output" },
        { title: "Live Cutover & Alerts", short: "Switch on 24/7 execution with clean error alerts and simple handover.", desc: "Your workflow goes live with failure notifications and clear runbooks so your team never goes back to manual copy-paste.", out: "Live 24/7 automation + error alerts & documentation" }
      ]
    },
    mvp: {
      note: "<b>MVP Lean Build:</b> Best for first product launches — ship the essential user flow directly to production and validate with real users.",
      label: "MVP LEAN BUILD",
      steps: [
        { title: "Core Scope Filter", short: "Trim non-essential extras and isolate the one workflow users actually need first.", desc: "We help separate must-have v1 functionality from later-stage ideas so you launch in weeks instead of stalling in endless planning.", out: "Focused v1 feature list & realistic launch target" },
        { title: "Lean System Spec", short: "Simple database and UI plan designed cleanly so future v2 features plug right in.", desc: "Skip throwaway mock prototypes — we lock a lean, extensible data model and clean interface ready to build straight away.", out: "Lean data model, user flow & UI structure" },
        { title: "Direct MVP Engineering", short: "Build core backend, UI and payment/auth flow cleanly into real launch-ready code.", desc: "Every component is engineered cleanly for real users from day one — authentication, database, core workflow and deployment.", out: "Launch-ready v1 web app built without bloated overhead" },
        { title: "Launch & Usage Review", short: "Go live with analytics wired up so v2 priorities come from real user behaviour.", desc: "Deploy to production, monitor real user signups and feedback via analytics, and plan the next iteration on proven demand.", out: "Live product URL, analytics events & v2 roadmap" }
      ]
    }
  };

  var modelBtns = document.querySelectorAll(".model-btn");
  var procModelNote = document.getElementById("procModelNote");
  var procStepsEl = document.getElementById("processSteps");
  var stepCards = document.querySelectorAll(".step-card");
  var procStage = document.getElementById("processStage");
  var procTag = document.getElementById("procTag");
  var procTitle = document.getElementById("procTitle");
  var procDesc = document.getElementById("procDesc");
  var procOut = document.getElementById("procOut");
  var curModelKey = "fixed";
  var curStepIdx = 0;

  function renderProcess(animateCards, animateStage) {
    var model = procModels[curModelKey] || procModels.fixed;
    var step = model.steps[curStepIdx] || model.steps[0];
    if (animateCards) {
      if (procModelNote) {
        procModelNote.innerHTML = model.note;
        pulseSwap(procModelNote);
      }
      stepCards.forEach(function (card, i) {
        var s = model.steps[i];
        if (!s) return;
        var h3 = card.querySelector("h3");
        var p = card.querySelector("p");
        if (h3) h3.textContent = s.title;
        if (p) p.textContent = s.short;
      });
      pulseSwap(procStepsEl);
    }
    stepCards.forEach(function (c, i) {
      var on = i === curStepIdx;
      c.classList.toggle("active", on);
      c.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (procTag) procTag.textContent = "STAGE 0" + (curStepIdx + 1) + " · " + model.label;
    if (procTitle) procTitle.textContent = step.title;
    if (procDesc) procDesc.textContent = step.desc;
    if (procOut) procOut.textContent = step.out;
    if (animateStage) pulseSwap(procStage);
  }

  modelBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-model");
      if (!procModels[key] || key === curModelKey) return;
      curModelKey = key;
      modelBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      renderProcess(true, true);
    });
  });

  stepCards.forEach(function (btn) {
    btn.addEventListener("click", function () {
      curStepIdx = Number(btn.getAttribute("data-step")) || 0;
      renderProcess(false, true);
    });
  });

  // ---------- Interactive Company Values Readout (#about) ----------
  var valNotes = [
    "<b>In practice:</b> Every system starts with one measurable target — faster replies, cleaner lead sheets, or direct WhatsApp enquiries.",
    "<b>In practice:</b> No inflated promises or bloated retainers — if a simple workflow solves your problem better than heavy AI, we tell you upfront.",
    "<b>In practice:</b> Zero sales middlemen — your requirements go straight to the engineer designing your APIs, agents and UI.",
    "<b>In practice:</b> Scoped cleanly in transparent milestones built for startups, manufacturers and growing teams in India and abroad."
  ];
  var valBtns = document.querySelectorAll(".val-btn");
  var valReadout = document.getElementById("valReadout");
  valBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var html = valNotes[Number(btn.getAttribute("data-val"))];
      if (!html) return;
      valBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      if (valReadout) {
        valReadout.innerHTML = html;
        pulseSwap(valReadout);
      }
    });
  });

  // ---------- Contact form + Live Brief Track Preview (#contact) ----------
  var briefMetaMap = {
    "AI Agent / Custom Chatbot (RAG)": "RAG architecture & scope · Best to share: sample PDF, FAQ or website link",
    "WhatsApp or n8n Workflow Automation": "Live webhook + sheet test · Best to share: repetitive step to automate",
    "Web Scraping / Lead Extraction": "Clean sample CSV first · Best to share: target site or lead criteria",
    "Custom Business Website or Dashboard": "Fast mobile-first UI · Best to share: your business summary & languages",
    "Machine Learning / Data Analysis": "Dataset feasibility check · Best to share: what you want scored or classified",
    "FastAPI Backend / Payment Integration": "Endpoint & schema plan · Best to share: app flow & database/payment needs",
    "Something else": "15-minute scope check · Tell us your workflow bottleneck in plain words"
  };
  var briefLive = document.getElementById("briefLive");
  var briefTitle = document.getElementById("briefTitle");
  var briefMeta = document.getElementById("briefMeta");
  if (needSelect && briefTitle && briefMeta) {
    var syncBrief = function (animate) {
      var val = needSelect.value;
      briefTitle.textContent = val;
      briefMeta.textContent = briefMetaMap[val] || briefMetaMap["Something else"];
      if (animate) pulseSwap(briefLive);
    };
    needSelect.addEventListener("change", function () { syncBrief(true); });
    syncBrief(false);
  }

  // ---------- Contact form (WhatsApp / email) ----------
  var form = document.getElementById("contactForm");
  if (form) {
    var WHATSAPP = form.getAttribute("data-whatsapp");
    var EMAIL = form.getAttribute("data-email");
    var message = function () {
      var f = form.elements;
      var lines = ["Hi Indrix! I'd like to talk about a project.", "", "Name: " + f.name.value.trim()];
      if (f.business.value.trim()) lines.push("Business: " + f.business.value.trim());
      lines.push("I need: " + f.need.value);
      lines.push("", f.details.value.trim());
      return lines.join("\n");
    };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message()), "_blank", "noopener");
    });
    var emailBtn = document.getElementById("emailBtn");
    if (emailBtn) {
      emailBtn.addEventListener("click", function () {
        if (!form.reportValidity()) return;
        location.href = "mailto:" + EMAIL +
          "?subject=" + encodeURIComponent("Project enquiry from " + form.elements.name.value.trim()) +
          "&body=" + encodeURIComponent(message());
      });
    }
  }

  // ---------- Preloader + Titan-inspired 3D Flip Hero Reveal ----------
  var preloader = document.getElementById("preloader");
  var countEl = document.getElementById("preloaderCount");
  var fillEl = document.getElementById("preloaderFill");
  var heroAnimated = false;

  function playHeroIntro() {
    if (heroAnimated || reduced || typeof gsap === "undefined") return;
    heroAnimated = true;
    gsap.from("#heroFlip .flip-word", {
      rotateX: -85,
      y: 18,
      opacity: 0,
      duration: 0.78,
      stagger: 0.1,
      ease: "power3.out"
    });
    gsap.from(".hero-center .stamp, .hero-lead, .hero-center .cta, .live-sim", {
      y: 20,
      opacity: 0,
      duration: 0.7,
      delay: 0.15,
      stagger: 0.08,
      ease: "power3.out"
    });
  }

  if (preloader && !reduced) {
    var progress = 0;
    var timer = setInterval(function () {
      progress = Math.min(100, progress + (progress < 70 ? 16 : 10));
      if (countEl) countEl.textContent = String(progress).padStart(2, "0");
      if (fillEl) fillEl.style.width = progress + "%";
      if (progress >= 100) {
        clearInterval(timer);
        setTimeout(function () {
          preloader.classList.add("done");
          playHeroIntro();
        }, 100);
      }
    }, 24);
  } else if (preloader) {
    preloader.classList.add("done");
  }

  // ---------- Hero Interactive Constellation Network Canvas ----------
  var hero = document.getElementById("top");
  var canvas = document.getElementById("heroCanvas");
  if (canvas && hero && !reduced) {
    var ctx = canvas.getContext("2d");
    var nodes = [];
    var pointer = { x: -999, y: -999 };
    var w = 0, h = 0, dpr = 1;

    function initNodes() {
      nodes = [];
      var count = w < 700 ? 18 : 34;
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45
        });
      }
    }

    function resizeCanvas() {
      var r = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!nodes.length) initNodes();
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    hero.addEventListener("pointermove", function (e) {
      var r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    }, { passive: true });
    hero.addEventListener("pointerleave", function () { pointer.x = -999; pointer.y = -999; });

    (function drawConstellation() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        var dp = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        if (dp < 160) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = "rgba(138, 0, 255, " + (0.42 * (1 - dp / 160)) + ")";
          ctx.lineWidth = 1.3;
          ctx.stroke();
        }

        for (var j = i + 1; j < nodes.length; j++) {
          var m = nodes[j];
          var d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = "rgba(185, 138, 255, " + (0.16 * (1 - d / 130)) + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(185, 138, 255, 0.45)";
        ctx.fill();
      }
      requestAnimationFrame(drawConstellation);
    })();
  }

  // ---------- Slide-Up Word Transitions Across Section Headings ----------
  var wordHeadings = Array.prototype.slice.call(document.querySelectorAll(".head h2, .contact-side h2"));
  wordHeadings.forEach(function (h) {
    var wordIndex = 0;
    var nodes = Array.prototype.slice.call(h.childNodes);
    var frag = document.createDocumentFragment();
    nodes.forEach(function (node) {
      if (node.nodeType === 3) {
        var parts = node.textContent.split(/(\s+)/);
        parts.forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            var mask = document.createElement("span");
            mask.className = "word-mask";
            var up = document.createElement("span");
            up.className = "word-up";
            up.style.setProperty("--wi", String(wordIndex++));
            up.textContent = part;
            mask.appendChild(up);
            frag.appendChild(mask);
          }
        });
      } else if (node.nodeType === 1) {
        var mask = document.createElement("span");
        mask.className = "word-mask";
        var up = document.createElement("span");
        up.className = "word-up";
        up.style.setProperty("--wi", String(wordIndex++));
        up.appendChild(node.cloneNode(true));
        mask.appendChild(up);
        frag.appendChild(mask);
      }
    });
    h.textContent = "";
    h.appendChild(frag);
    if (reduced) h.classList.add("words-in");
  });

  // ---------- Lenis smooth scroll + GSAP ScrollTrigger ----------
  var lenis = null;
  if (!reduced && typeof Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.1,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true
    });
  }

  if (!reduced && typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }

    // Scroll-scrubbed process progress rail
    var processFill = document.getElementById("processFill");
    var processBand = document.getElementById("process");
    if (processFill && processBand) {
      gsap.to(processFill, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: processBand,
          start: "top 75%",
          end: "bottom 70%",
          scrub: true
        }
      });
    }

    // Subtle GSAP card entrance staggers across sections
    [".steps li", ".purpose-card", ".featured-work", ".roi-box", ".contact-grid"].forEach(function (sel) {
      var els = document.querySelectorAll(sel);
      if (!els.length) return;
      gsap.from(els, {
        y: 22,
        scale: 0.985,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: els[0],
          start: "top 88%",
          once: true
        }
      });
    });

    document.querySelectorAll(".rv").forEach(function (el) {
      ScrollTrigger.create({
        trigger: el,
        start: el.classList.contains("foot-monument") ? "top 96%" : "top 90%",
        once: true,
        onEnter: function () {
          el.classList.add("in");
          if (el.matches(".head, .contact-grid")) {
            el.querySelectorAll(".head h2, .contact-side h2").forEach(function (h) { h.classList.add("words-in"); });
            if (el.tagName === "H2") el.classList.add("words-in");
          }
        }
      });
    });
    wordHeadings.forEach(function (h) {
      ScrollTrigger.create({
        trigger: h,
        start: "top 96%",
        once: true,
        onEnter: function () { h.classList.add("words-in"); }
      });
    });
  } else {
    if (lenis) {
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    }
    var items = document.querySelectorAll(".rv");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            en.target.querySelectorAll("h2, h3").forEach(function (h) { h.classList.add("words-in"); });
            if (en.target.matches("h2, h3")) en.target.classList.add("words-in");
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: "0px 0px -4% 0px" });
      items.forEach(function (el) { io.observe(el); });
      wordHeadings.forEach(function (h) { io.observe(h); });
    } else {
      items.forEach(function (el) { el.classList.add("in"); });
      wordHeadings.forEach(function (h) { h.classList.add("words-in"); });
    }
  }

  // ---------- Stacked Curtain Sticky Positions (matches Hero -> Capabilities feel on every section) ----------
  var stickySheets = Array.prototype.slice.call(document.querySelectorAll(".sheet-pin"));
  var allSheets = Array.prototype.slice.call(document.querySelectorAll("main > .sheet"));

  function updateSheetStack() {
    if (!allSheets.length) return;
    var desktop = window.innerWidth > 900 && !reduced;
    document.body.classList.add("sheet-unpinned");
    allSheets.forEach(function (sec) {
      sec.dataset.flowTop = String(sec.offsetTop);
    });
    if (desktop) {
      var vh = window.innerHeight;
      stickySheets.forEach(function (sec) {
        var h = sec.offsetHeight;
        sec.style.top = (h <= vh - 72 ? 72 : Math.round(vh - h)) + "px";
      });
    } else {
      stickySheets.forEach(function (sec) {
        sec.style.top = "";
      });
    }
    document.body.classList.remove("sheet-unpinned");
  }

  var sheetRaf = null;
  function scheduleSheetUpdate() {
    if (sheetRaf) return;
    sheetRaf = requestAnimationFrame(function () {
      sheetRaf = null;
      updateSheetStack();
      if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
    });
  }
  updateSheetStack();
  window.addEventListener("resize", scheduleSheetUpdate, { passive: true });
  if ("ResizeObserver" in window && stickySheets.length) {
    var sheetRO = new ResizeObserver(scheduleSheetUpdate);
    stickySheets.forEach(function (sec) { sheetRO.observe(sec); });
  }

  // ---------- Scroll-Spy Active Nav Highlight ----------
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll('.links a:not(.btn)[href^="#"]'));
  var spyTargets = spyLinks.map(function (a) {
    return { link: a, el: document.querySelector(a.getAttribute("href")) };
  }).filter(function (item) { return item.el; });

  if (spyTargets.length) {
    var spyTicking = false;
    var updateNavSpy = function () {
      spyTicking = false;
      var offset = 150;
      var y = window.scrollY;
      var activeId = "";
      var atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        activeId = spyTargets[spyTargets.length - 1].el.id;
      } else {
        for (var i = 0; i < spyTargets.length; i++) {
          var sec = spyTargets[i].el;
          var topY = sec.dataset.flowTop ? Number(sec.dataset.flowTop) : (sec.getBoundingClientRect().top + y);
          if (y + offset >= topY) {
            activeId = sec.id;
          }
        }
      }
      spyTargets.forEach(function (item) {
        var on = item.el.id === activeId;
        item.link.classList.toggle("active", on);
        if (on) item.link.setAttribute("aria-current", "location");
        else item.link.removeAttribute("aria-current");
      });
    };
    var scheduleNavSpy = function () {
      if (!spyTicking) {
        spyTicking = true;
        requestAnimationFrame(updateNavSpy);
      }
    };
    window.addEventListener("scroll", scheduleNavSpy, { passive: true });
    window.addEventListener("resize", scheduleNavSpy, { passive: true });
    if (lenis) lenis.on("scroll", scheduleNavSpy);
    updateNavSpy();
  }

  // Smooth anchor navigation (uses un-pinned flowTop so sticky sheets always jump cleanly)
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var destY = target.dataset.flowTop ? Math.max(0, Number(target.dataset.flowTop) - 70) : target;
      if (lenis) {
        lenis.scrollTo(destY, typeof destY === "number" ? undefined : { offset: -72 });
      } else if (typeof destY === "number") {
        window.scrollTo({ top: destY, behavior: reduced ? "auto" : "smooth" });
      } else {
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      }
    });
  });
})();
