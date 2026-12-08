(() => {
  "use strict";
  document.documentElement.classList.add("js");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- Custody line: one carbon thread from the hero signature to the demo signature ---------- */
  const svg = $(".thread");
  const NS = "http://www.w3.org/2000/svg";
  let threadTop = 0, threadLen = 0, spurs = [];
  const layoutThread = () => {
    if (!svg) return;
    const anchors = $$("[data-custody]");
    const docH = document.documentElement.scrollHeight;
    svg.setAttribute("height", docH);
    svg.style.height = docH + "px";
    const gx = innerWidth > 900 ? Math.max(14, Math.min(40, innerWidth * 0.018)) : 8;
    const pts = anchors.map((a) => {
      const r = a.getBoundingClientRect();
      let y = r.top + scrollY;
      if (a.classList.contains("signline")) y = r.bottom + scrollY - 1;
      else if (a.classList.contains("ledger")) y += innerWidth > 1100 ? 46 : 0;
      else y += Math.min(22, r.height / 2);
      return { x: r.left - 2, y };
    });
    if (!pts.length) return;
    threadTop = pts[0].y;
    let bottom = threadTop;
    const g = $(".thread-spurs", svg); g.innerHTML = "";
    spurs = pts.map((p, i) => {
      const grp = document.createElementNS(NS, "g");
      const path = document.createElementNS(NS, "path");
      let d2 = `M${gx} ${p.y} H${p.x}`;
      if (p.x - gx > 160) {
        // right-column anchor: run through the section's empty top margin, then drop down the column gap
        const sec = anchors[i].closest("section");
        const yT = sec ? sec.getBoundingClientRect().top + scrollY + 44 : p.y;
        const xg = p.x - 18;
        d2 = `M${gx} ${yT} H${xg} V${p.y} H${p.x}`;
        bottom = Math.max(bottom, yT);
      } else bottom = Math.max(bottom, p.y);
      path.setAttribute("d", d2);
      path.setAttribute("pathLength", "1");
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", p.x); c.setAttribute("cy", p.y); c.setAttribute("r", 5);
      grp.append(path, c); g.append(grp);
      return { el: grp, y: p.y };
    });
    // the spine ends exactly where its last branch leaves it
    const d = `M${gx} ${threadTop} V${bottom}`;
    threadLen = bottom - threadTop;
    $(".thread-track", svg).setAttribute("d", d);
    const line = $(".thread-line", svg);
    line.setAttribute("d", d);
    line.style.strokeDasharray = `${threadLen} ${threadLen}`;
    drawThread();
  };
  const drawThread = () => {
    if (!svg || !threadLen) return;
    const head = reduce ? Infinity : scrollY + innerHeight * 0.72;
    const done = Math.max(0, Math.min(threadLen, head - threadTop));
    $(".thread-line", svg).style.strokeDashoffset = threadLen - done;
    spurs.forEach((sp) => sp.el.classList.toggle("on", head >= sp.y));
  };
  addEventListener("scroll", drawThread, { passive: true });
  addEventListener("resize", layoutThread);
  addEventListener("load", layoutThread);
  if ("ResizeObserver" in window) new ResizeObserver(() => layoutThread()).observe(document.body);
  layoutThread();

  /* ---------- Active tab in the masthead ---------- */
  const tabs = $$(".tabs a");
  const tabTargets = tabs.map((a) => $(a.getAttribute("href")));
  const tabIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      tabs.forEach((a) => a.removeAttribute("aria-current"));
      const i = tabTargets.indexOf(e.target);
      if (i > -1) tabs[i].setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  tabTargets.forEach((t) => t && tabIO.observe(t));

  /* ---------- Hero: a live run. Open the page, check every ad, capture the match, file it ---------- */
  const CR = {
    northwind: { brand: "Northwind Coffee", line: "Warm up.", sub: "Holiday Blend is back for winter.", cta: "Shop the blend", bg: "#4b2616", fg: "#f6e7cf", acc: "#c8763a" },
    fjord: { brand: "Fjord Air", line: "Fly north for less.", sub: "Winter fares to Bergen and Tromsø.", cta: "Find a fare", bg: "#0e3b5c", fg: "#eaf4fb", acc: "#4fa3d9" },
    brightline: { brand: "Brightline Mobile", line: "5G that keeps up.", sub: "Switch in five minutes, keep your number.", cta: "Switch now", bg: "#1c1c1c", fg: "#f2f2f2", acc: "#ff5a36" },
    pinecrest: { brand: "Pinecrest Homes", line: "Room to grow.", sub: "New townhouses by the river.", cta: "Book a viewing", bg: "#e8efe4", fg: "#1d3a2a", acc: "#8cb88f" },
    halden: { brand: "Halden Motors", line: "Snow ready.", sub: "All-wheel drive, standard this winter.", cta: "Book a test drive", bg: "#0f2433", fg: "#e8f1f6", acc: "#e0a63a" },
    orbit: { brand: "Orbit", line: "Stream the whole season.", sub: "Every match and every replay in one app.", cta: "Start watching", bg: "#2b1a5e", fg: "#f1ecff", acc: "#7b5cff" },
    lumen: { brand: "Lumen Bank", line: "Rates up.", sub: "Your savings, working harder this winter.", cta: "See the rate", bg: "#e9f0e6", fg: "#12392a", acc: "#3c8a5c" },
    velo: { brand: "Velo Bikes", line: "Ride all winter.", sub: "Studded tyres fitted free in December.", cta: "Find a store", bg: "#f3e9d2", fg: "#3a2a12", acc: "#d9822b" }
  };
  const samples = [
    {
      no: "0412-118", advertiser: "Northwind Coffee Co.", order: "Q4 Holiday Blend", creative: "300×250 · Warm up",
      url: "dailyharbor.example/city/ferry-terminal", when: "07 Dec · 06:14", filed: "Vault / Northwind / Q4 Holiday Blend", time: "06:14",
      theme: "harbor", mast: "The Daily Harbor", nav: "City · Business · Sport · Culture · Weather", section: "City",
      headline: "Ferry terminal opens two weeks ahead of schedule", byline: "By Mara Lind · 6 min read",
      p: ["Commuters on the north shore boarded the first crossing at dawn on Monday, after crews finished the new terminal well before the winter timetable.",
          "The port authority said the extra berths will cut waiting times during the holiday rush, when ridership usually doubles.",
          "A second phase, with covered bike parking and a café, is due to open in the spring.",
          "Residents of the island villages welcomed the news, though some asked for later sailings on weekends."],
      list: ["Harbor tunnel closes for night works", "Winter market returns to the old quay", "Council backs new cycle lanes", "Storm warning lifted for the coast"],
      slots: [["fjord", "728×90"], ["brightline", "300×250"], ["northwind", "300×250"]], target: 2
    },
    {
      no: "0412-131", advertiser: "Halden Motors", order: "Winter Drive 2026", creative: "300×250 · Snow ready",
      url: "ridgetimes.example/outdoors/pass-reopens", when: "07 Dec · 06:16", filed: "Vault / Halden / Winter Drive 2026", time: "06:16",
      theme: "ridge", mast: "The Ridge Times", nav: "News · Outdoors · Roads · Opinion", section: "Outdoors",
      headline: "Mountain pass reopens after the first big snowfall", byline: "By Tomas Berg · 4 min read",
      p: ["Plows worked through the night to clear the upper switchbacks, and the pass reopened to traffic shortly after sunrise.",
          "Officials asked drivers to carry chains until the weekend, when temperatures are expected to rise again.",
          "The ski lifts at the summit will open on Friday if the forecast holds.",
          "Bus services over the pass resume on the normal winter timetable from Wednesday."],
      list: ["Avalanche risk eases in the north valley", "New hut opens on the ridge trail", "Road salt shortage ends", "Five winter walks for short days"],
      slots: [["orbit", "728×90"], ["halden", "300×250"], ["pinecrest", "300×250"]], target: 1
    },
    {
      no: "0412-157", advertiser: "Lumen Bank", order: "Save Smarter Q4", creative: "728×90 · Rates up",
      url: "kitchenweekly.example/recipes/winter-soups", when: "07 Dec · 06:21", filed: "Vault / Lumen / Save Smarter Q4", time: "06:21",
      theme: "kitchen", mast: "Kitchen Weekly", nav: "Recipes · Baking · Quick dinners · Guides", section: "Recipes",
      headline: "Six winter soups that freeze beautifully", byline: "By Ana Ruiz · 8 min read",
      p: ["Make a double batch on Sunday and you will have lunch sorted for the week.",
          "Our test kitchen picked the six that kept their texture best after a month in the freezer, from a smoky lentil to a bright tomato and fennel.",
          "Cool each soup quickly, freeze it flat in bags and label it with the date.",
          "Reheat gently and add fresh herbs at the end, never before freezing."],
      list: ["The only pancake recipe you need", "Ten-minute weeknight noodles", "How to rescue a split sauce", "Cookies for the holiday tin"],
      slots: [["lumen", "728×90"], ["velo", "300×250"], ["brightline", "300×250"]], target: 0
    }
  ];

  const stage = $("#stage");
  if (stage) {
    const view = $(".b-view", stage), page = $(".page", stage), finder = $(".finder", stage), tag = $(".finder-tag", stage);
    const flash = $(".flash", stage), frame = $(".shot-frame", stage), statusEl = $("[data-f='status'] span", stage);
    const slotsEl = $$("[data-slot]", page);
    let cur = 0, token = 0, paused = false, s = 1, ty = 0, lastLock = null;

    const crHTML = (c) => `<div class="cr" style="--bg:${c.bg};--fg:${c.fg};--acc:${c.acc}"><span class="cr-brand">${c.brand}</span><span class="cr-line">${c.line}</span><span class="cr-sub">${c.sub}</span><span class="cr-cta">${c.cta}</span></div>`;
    const set = (k, v) => $$(`[data-f="${k}"]`, stage).forEach((el) => (el.textContent = v));
    const fill = (d) => {
      ["no", "advertiser", "order", "creative", "when", "filed", "mast", "nav", "section", "headline", "byline", "url"].forEach((k) => set(k, d[k]));
      d.p.forEach((t, i) => set("p" + i, t));
      $("[data-f='list']", stage).innerHTML = d.list.map((t) => `<li>${t}</li>`).join("");
      page.dataset.theme = d.theme;
      slotsEl.forEach((el, i) => (el.innerHTML = crHTML(CR[d.slots[i][0]])));
    };
    const fit = () => { s = view.clientWidth / 640; page.style.setProperty("--s", s); };
    const scrollTo = (y) => { ty = -Math.max(0, y); page.style.setProperty("--ty", ty + "px"); };
    const rectOf = (el) => ({ x: el.offsetLeft * s, y: el.offsetTop * s + ty, w: el.offsetWidth * s, h: el.offsetHeight * s });
    const aim = (r) => {
      finder.style.setProperty("--fx", r.x + "px"); finder.style.setProperty("--fy", r.y + "px");
      finder.style.setProperty("--fw", r.w + "px"); finder.style.setProperty("--fh", r.h + "px");
      finder.classList.toggle("is-below", r.y < 36);
      finder.classList.toggle("is-right", r.x + r.w / 2 > view.clientWidth / 2);
    };
    const status = (t) => (statusEl.textContent = t);
    const wait = (ms, tok) => new Promise((res, rej) => {
      const tick = () => {
        if (tok !== token) return rej("cancel");
        if (paused || document.hidden) return setTimeout(tick, 200);
        res();
      };
      setTimeout(tick, ms);
    });
    const snapshot = () => {
      const W = view.clientWidth, H = view.clientHeight, f = frame.clientWidth / W;
      frame.style.height = Math.round(H * f) + "px";
      const clone = page.cloneNode(true);
      clone.style.setProperty("--s", s * f); clone.style.setProperty("--ty", ty * f + "px");
      frame.innerHTML = ""; frame.append(clone);
      if (lastLock) {
        const g = document.createElement("span"); g.className = "finder-ghost";
        Object.assign(g.style, { left: lastLock.x * f - 2 + "px", top: lastLock.y * f - 2 + "px", width: lastLock.w * f + 4 + "px", height: lastLock.h * f + 4 + "px" });
        frame.append(g);
      }
    };
    const ensureVisible = async (el, tok) => {
      const H = view.clientHeight, r = rectOf(el);
      if (r.y < 20 || r.y + r.h > H - 24) {
        const want = el.offsetTop * s - H * 0.28;
        scrollTo(want); await wait(reduce ? 0 : 1150, tok);
      }
    };
    const prepFields = () => $$(".v", stage).forEach((el, i) => { el.style.setProperty("--n", Math.max(6, el.textContent.length)); el.style.setProperty("--d", (0.2 + i * 0.22).toFixed(2) + "s"); });

    const showFinal = (d) => {
      fill(d); fit(); scrollTo(0);
      const el = slotsEl[d.target];
      const H = view.clientHeight, r0 = rectOf(el);
      if (r0.y + r0.h > H - 24) scrollTo(el.offsetTop * s - H * 0.28);
      lastLock = rectOf(el); aim(lastLock);
      finder.className = "finder is-lock"; tag.textContent = `Match · ${CR[d.slots[d.target][0]].brand} · ${d.slots[d.target][1]}`;
      stage.className = "stage is-scanning";
      status(`Filed · ${d.time}`);
      snapshot();
    };

    const runOnce = async (tok) => {
      const d = samples[cur];
      stage.className = "stage is-running is-loading is-busy";
      finder.className = "finder"; lastLock = null;
      fill(d); fit(); scrollTo(0);
      status("Opening page…");
      await wait(900, tok);
      status("Loading ads…");
      const crs = $$(".cr", page);
      for (const c of crs) { await wait(380, tok); c.classList.add("is-in"); }
      stage.classList.remove("is-loading");
      crs.forEach((c) => c.classList.remove("is-in"));
      await wait(300, tok);
      status(`Checking ${slotsEl.length} ads`);
      aim(rectOf(slotsEl[0]));
      stage.classList.add("is-scanning");
      for (let i = 0; i < slotsEl.length; i++) {
        const [key, size] = d.slots[i];
        await ensureVisible(slotsEl[i], tok);
        finder.className = "finder";
        aim(rectOf(slotsEl[i]));
        tag.textContent = `Checking ${size} · ${CR[key].brand}`;
        await wait(950, tok);
        if (i === d.target) {
          finder.classList.add("is-lock");
          tag.textContent = `Match · ${CR[key].brand} · ${size}`;
          lastLock = rectOf(slotsEl[i]);
          status("Match found");
          await wait(900, tok);
          break;
        }
        finder.classList.add("is-no");
        tag.textContent = `${CR[key].brand} · not in this order`;
        await wait(800, tok);
      }
      status("Capturing…");
      flash.classList.remove("is-on"); void flash.offsetWidth; flash.classList.add("is-on");
      await wait(260, tok);
      snapshot();
      prepFields();
      stage.classList.add("is-filed");
      status("Filing to the Vault…");
      await wait(1900, tok);
      stage.classList.add("is-stamped");
      stage.classList.remove("is-busy");
      status(`Filed · ${d.time}`);
      await wait(4800, tok);
    };

    const loop = async () => {
      const tok = ++token;
      try {
        for (;;) { await runOnce(tok); cur = (cur + 1) % samples.length; }
      } catch (e) { /* cancelled */ }
    };

    if (reduce) {
      showFinal(samples[cur]);
      $(".aff-next", stage).addEventListener("click", () => { cur = (cur + 1) % samples.length; showFinal(samples[cur]); });
    } else {
      fit();
      loop();
      $(".aff-next", stage).addEventListener("click", () => { cur = (cur + 1) % samples.length; paused = false; loop(); });
      stage.addEventListener("mouseenter", () => (paused = true));
      stage.addEventListener("mouseleave", () => (paused = false));
      stage.addEventListener("focusin", () => (paused = true));
      stage.addEventListener("focusout", () => (paused = false));
    }
    if ("ResizeObserver" in window) new ResizeObserver(() => fit()).observe(view);
    addEventListener("resize", () => {
      fit();
      if (lastLock && finder.classList.contains("is-lock")) {
        const d = samples[cur]; lastLock = rectOf(slotsEl[d.target]); aim(lastLock);
      }
    });
  }

  /* ---------- Scroll reveals: play on entry, reset once fully off-screen, so they replay in either scroll direction ---------- */
  const onView = (els, enter, leave, threshold) => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && e.intersectionRatio >= threshold) enter(e.target);
        else if (!e.isIntersecting) leave(e.target);
      });
    }, { threshold: [0, threshold] });
    els.forEach((el) => io.observe(el));
  };
  const reveal = (els, cls, threshold = 0.35) => {
    if (reduce || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add(cls)); return; }
    onView(els, (el) => el.classList.add(cls), (el) => el.classList.remove(cls), threshold);
  };
  reveal($$(".ledger"), "is-drawn", 0.25);
  reveal($$(".entry"), "is-in", 0.6);
  reveal($$(".sheets"), "is-fanned", 0.4);
  reveal($$(".void-sheet"), "is-struck", 0.5);

  /* ---------- Vault drawer ---------- */
  const vault = [
    { adv: "Northwind Coffee", order: "Q4 Holiday Blend", creative: "300×250 · Warm up v2", tone: "harbor", size: "",
      caps: [["dailyharbor.example", "07 Dec · 06:14"], ["ridgetimes.example", "07 Dec · 06:16"], ["kitchenweekly.example", "07 Dec · 06:21"], ["dailyharbor.example", "06 Dec · 06:13"], ["ridgetimes.example", "06 Dec · 06:17"], ["kitchenweekly.example", "06 Dec · 06:22"]] },
    { adv: "Halden Motors", order: "Winter Drive 2026", creative: "970×250 · Snow ready", tone: "ridge", size: "bill",
      caps: [["ridgetimes.example", "07 Dec · 06:16"], ["dailyharbor.example", "07 Dec · 06:18"], ["ridgetimes.example", "06 Dec · 06:15"], ["dailyharbor.example", "06 Dec · 06:19"]] },
    { adv: "Lumen Bank", order: "Save Smarter Q4", creative: "728×90 · Rates up", tone: "kitchen", size: "leader",
      caps: [["kitchenweekly.example", "07 Dec · 06:21"], ["dailyharbor.example", "07 Dec · 06:24"], ["kitchenweekly.example", "06 Dec · 06:20"], ["ridgetimes.example", "06 Dec · 06:26"], ["dailyharbor.example", "05 Dec · 06:23"]] }
  ];
  const drawer = $("[data-vault]");
  const masts = { harbor: "The Daily Harbor", ridge: "The Ridge Times", kitchen: "Kitchen Weekly" };
  const siteKey = (site) => (site.startsWith("dailyharbor") ? "harbor" : site.startsWith("ridge") ? "ridge" : "kitchen");
  const tilts = [-0.8, 0.6, -0.3, 0.9, -0.6, 0.4];
  const clip = '<svg class="clip" viewBox="0 0 28 72" aria-hidden="true"><path d="M8 62V14a6 6 0 0 1 12 0v44a10 10 0 0 1-20 0V20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
  if (drawer) {
    const tabsV = $$('[role="tab"]', drawer);
    const panel = $("#vp", drawer);
    const list = $("[data-captures]", drawer);
    const show = (i, focus) => {
      tabsV.forEach((t, j) => { t.setAttribute("aria-selected", String(i === j)); t.tabIndex = i === j ? 0 : -1; });
      panel.setAttribute("aria-labelledby", tabsV[i].id);
      const v = vault[i];
      $('[data-crumb="adv"]', drawer).textContent = v.adv;
      $('[data-crumb="order"]', drawer).textContent = v.order;
      $('[data-crumb="creative"]', drawer).textContent = v.creative;
      list.innerHTML = v.caps.map(([site, date], k) =>
        `<li class="cap" style="--i:${k}">${clip}<span class="cap-shot" data-tone="${v.tone}" data-site="${siteKey(site)}"${v.size ? ` data-size="${v.size}"` : ""} style="--tilt:${tilts[k % tilts.length]}deg"><span class="cs-mast">${masts[siteKey(site)]}</span><span class="cs-h"></span><span class="cs-body"><span class="cs-lines"></span><span class="cs-ad"></span></span></span><span class="cap-site">${site}</span><span class="cap-date carbon">${date}</span></li>`).join("");
      if (focus) tabsV[i].focus();
    };
    tabsV.forEach((t, i) => {
      t.addEventListener("click", () => show(i));
      t.addEventListener("keydown", (e) => {
        const k = e.key; let n = null;
        if (k === "ArrowRight") n = (i + 1) % tabsV.length;
        if (k === "ArrowLeft") n = (i - 1 + tabsV.length) % tabsV.length;
        if (k === "Home") n = 0; if (k === "End") n = tabsV.length - 1;
        if (n !== null) { e.preventDefault(); show(n, true); }
      });
    });
    show(0);
  }

  /* ---------- Coverage: counts in boxes, retake, upload ---------- */
  const board = $("[data-coverage]");
  if (board) {
    const boxes = { captured: $('[data-count="captured"]', board), missing: $('[data-count="missing"]', board) };
    const live = $("[data-cov-live]", board);
    const render = (el, val, animate) => {
      const str = String(val).padStart(3, "0");
      el.setAttribute("aria-label", String(val));
      el.dataset.value = val;
      if (!animate || reduce) { el.innerHTML = [...str].map((c) => `<span class="d" aria-hidden="true">${c}</span>`).join(""); return; }
      el.innerHTML = [...str].map(() => `<span class="d" aria-hidden="true">0</span>`).join("");
      const cells = $$(".d", el);
      cells.forEach((cell, i) => {
        let ticks = 0; const stop = 6 + i * 5;
        const t = setInterval(() => {
          ticks++;
          cell.textContent = ticks >= stop ? str[i] : String((Math.random() * 10) | 0);
          if (ticks >= stop) clearInterval(t);
        }, 45);
      });
    };
    render(boxes.captured, 139, false);
    render(boxes.missing, 3, false);
    if (!reduce && "IntersectionObserver" in window) {
      let shown = false;
      onView([board], () => {
        if (shown) return;
        shown = true;
        render(boxes.captured, Number(boxes.captured.dataset.value), true);
        render(boxes.missing, Number(boxes.missing.dataset.value), true);
      }, () => (shown = false), 0.4);
    }

    const resolve = (row, how) => {
      const cell = row.lastElementChild;
      const label = how === "manual" ? "Uploaded" : "Captured";
      cell.className = "";
      cell.innerHTML = `<span class="mini-stamp ${how === "manual" ? "manual" : "ok"} is-new">${label}</span>`;
      row.dataset.state = "ok";
      const cap = +boxes.captured.dataset.value + 1;
      const miss = Math.max(0, +boxes.missing.dataset.value - 1);
      render(boxes.captured, cap, true);
      render(boxes.missing, miss, true);
      live.textContent = `${row.cells[0].textContent} ${how === "manual" ? "uploaded manually" : "retaken and captured"}. ${miss} missing.`;
    };
    board.addEventListener("click", (e) => {
      const b = e.target.closest("[data-retake]");
      if (!b) return;
      const row = b.closest("tr");
      b.setAttribute("aria-busy", "true"); b.disabled = true; b.textContent = "Retaking…";
      setTimeout(() => resolve(row, "retake"), reduce ? 0 : 1100);
    });
    board.addEventListener("change", (e) => {
      const inp = e.target.closest("[data-upload]");
      if (inp && inp.files && inp.files.length) resolve(inp.closest("tr"), "manual");
    });
  }

  /* ---------- Delivery slip ---------- */
  const slip = $("[data-slip]");
  if (slip) {
    const pv = $("[data-preview]", slip);
    const views = {
      pdf: `<div class="pv pv-pdf"><div class="pv-page"><p class="pv-title">Proof of performance</p><p class="pv-meta">Northwind Coffee Co. · Q4 Holiday Blend · 1–7 Dec 2026</p><div class="pv-thumbs"><span data-tone="harbor"></span><span data-tone="ridge"></span><span data-tone="kitchen"></span><span data-tone="harbor"></span></div></div></div>`,
      pptx: `<div class="pv"><div class="pv-slide"><div><p class="pv-title">Q4 Holiday Blend</p><p class="pv-meta">dailyharbor.example<br>07 Dec 2026 · 06:14<br>Slide 4 of 18</p></div><span class="pv-slide-shot" data-tone="harbor"></span></div></div>`,
      zip: `<div class="pv"><div class="pv-zip">${[["harbor", "northwind_q4_dailyharbor_2026-12-07.png", "1.8 MB"], ["ridge", "northwind_q4_ridgetimes_2026-12-07.png", "2.1 MB"], ["kitchen", "northwind_q4_kitchenweekly_2026-12-07.png", "1.6 MB"], ["harbor", "northwind_q4_dailyharbor_2026-12-06.png", "1.9 MB"]].map(([t, n, s]) => `<p><span class="zip-thumb" data-tone="${t}"></span><span>${n}</span><small>${s}</small></p>`).join("")}</div></div>`,
      link: `<div class="pv"><div class="pv-link"><div class="pv-url"><code>gograbbit.app/p/northwind-q4-7Kq2</code><button type="button" data-copy>Copy</button></div><p>Opens without a login. The advertiser sees every capture for this campaign, nothing else.</p></div></div>`
    };
    slip.addEventListener("change", (e) => {
      if (e.target.name !== "fmt") return;
      pv.innerHTML = views[e.target.value];
      slip.classList.remove("is-sent");
      const sendBtn = $("[data-send]", slip); sendBtn.disabled = false; sendBtn.textContent = "Send to advertiser";
    });
    slip.addEventListener("click", (e) => {
      const copy = e.target.closest("[data-copy]");
      if (copy) {
        const txt = "https://" + $("code", slip).textContent;
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(
          () => (copy.textContent = "Copied"), () => (copy.textContent = "Select & copy"));
        setTimeout(() => (copy.textContent = "Copy"), 1800);
        return;
      }
      const send = e.target.closest("[data-send]");
      if (send) {
        slip.classList.remove("is-sent"); void slip.offsetWidth; slip.classList.add("is-sent");
        send.textContent = "Sent (sample)"; send.disabled = true;
      }
    });
  }

  /* ---------- Demo request form ---------- */
  const form = $("[data-demo]");
  if (form) {
    const status = $("[data-status]", form);
    const btn = $('button[type="submit"]', form);
    const rules = {
      name: (v) => v.trim().length > 1,
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
      company: (v) => v.trim().length > 1
    };
    const check = (field) => {
      const ok = rules[field.name](field.value);
      const err = $("#e-" + field.name, form);
      field.setAttribute("aria-invalid", String(!ok));
      if (ok) { field.removeAttribute("aria-describedby"); err.hidden = true; }
      else { field.setAttribute("aria-describedby", err.id); err.hidden = false; }
      return ok;
    };
    Object.keys(rules).forEach((n) => {
      const f = form.elements[n];
      f.addEventListener("blur", () => { if (f.value) check(f); });
      f.addEventListener("input", () => { if (f.getAttribute("aria-invalid") === "true") check(f); });
    });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fields = Object.keys(rules).map((n) => form.elements[n]);
      const bad = fields.filter((f) => !check(f));
      if (bad.length) {
        status.className = "df-status is-error";
        status.textContent = bad.length === 1 ? "One field needs a fix before we can send this." : `${bad.length} fields need a fix before we can send this.`;
        bad[0].focus();
        return;
      }
      btn.disabled = true; btn.textContent = "Sending…";
      status.className = "df-status"; status.textContent = "";
      try {
        if (form.action.includes("YOUR_FORM_ID")) {
          // No form backend connected yet: behave as received so the page can be reviewed.
          await new Promise((r) => setTimeout(r, 700));
        } else {
          const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
          if (!res.ok) throw new Error("bad status");
        }
        form.classList.add("is-received");
        status.className = "df-status is-ok";
        status.textContent = "Thanks. Your request is filed and we'll reply by email.";
        btn.textContent = "Request sent";
      } catch {
        btn.disabled = false; btn.textContent = "Send request";
        status.className = "df-status is-error";
        status.textContent = "We couldn't send that. Check your connection and try again.";
      }
    });
  }
})();
