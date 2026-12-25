(function () {
  var root = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
          if (needSelect) needSelect.value = item.need;
        };
      }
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
        if (needSelect) needSelect.value = "WhatsApp or n8n Workflow Automation";
        if (detailsField && !detailsField.value.trim()) {
          detailsField.value = "We spend roughly " + hoursRange.value + " hours/week on manual follow-ups & data tasks and want to automate it.";
        }
      });
    }
  }

  // ---------- Interactive EN / HI preview toggle on Showcase card ----------
  var langBtn = document.getElementById("langPreviewBtn");
  var pHead = document.getElementById("previewHeading");
  var pSub = document.getElementById("previewSub");
  if (langBtn && pHead && pSub) {
    var isHindi = false;
    langBtn.addEventListener("click", function () {
      isHindi = !isHindi;
      if (isHindi) {
        pHead.textContent = "भारी-भरकम ट्रक बॉडी और टिपर";
        pSub.textContent = "इंग्लिश और हिंदी भाषा स्विच, प्रोडक्ट कैटलॉग और सीधे WhatsApp/कॉल पूछताछ के साथ।";
      } else {
        pHead.textContent = "Heavy-Duty Truck Bodies & Tippers";
        pSub.textContent = "Multi-page B2B showcase with instant English & Hindi switching, product specs & direct enquiry flow.";
      }
    });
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

    document.querySelectorAll(".rv").forEach(function (el) {
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        once: true,
        onEnter: function () { el.classList.add("in"); }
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
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px" });
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add("in"); });
    }
  }

  // Smooth anchor navigation
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -72 });
      } else {
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      }
    });
  });
})();
