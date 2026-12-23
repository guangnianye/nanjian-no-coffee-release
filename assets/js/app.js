/* 《南涧没有咖啡》官网交互
   无第三方框架；所有内容与资源入口由 config.js 集中配置。 */
(function () {
  "use strict";

  const CFG = window.NANJIAN_SITE;
  if (!CFG) return;

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const pad = (value) => String(value).padStart(2, "0");
  const mod = (value, length) => ((value % length) + length) % length;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    heroIndex: 0,
    heroTimer: null,
    heroPaused: false,
    characterIndex: 0,
    characterTimer: null,
    galleryTab: null,
    galleryIndex: 0,
    activeOS: "windows",
    audioTrack: CFG.music.defaultTrack || 0,
    audioVolume: clamp(Number(CFG.music.defaultVolume) || 0.55, 0, 1),
    audioMuted: CFG.music.defaultMuted !== false,
    audioFailed: false,
    preloadedSources: new Set(),
    preloadedImages: [],
    videoCache: new Map(),
    toastTimer: null
  };

  function escapeHTML(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function preloadImage(src, decode) {
    if (!src || state.preloadedSources.has(src)) return;
    state.preloadedSources.add(src);
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    state.preloadedImages.push(img);
    if (decode && typeof img.decode === "function") img.decode().catch(() => {});
  }

  function preloadImages(sources, decode) {
    sources.forEach((src) => preloadImage(src, decode));
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
    const total = Math.floor(seconds);
    return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
  }

  function formatBytes(bytes) {
    const value = Number(bytes);
    if (!Number.isFinite(value) || value <= 0) return null;
    const units = ["B", "KiB", "MiB", "GiB"];
    let size = value;
    let unit = 0;
    while (size >= 1024 && unit < units.length - 1) {
      size /= 1024;
      unit += 1;
    }
    const digits = size >= 100 || unit === 0 ? 0 : size >= 10 ? 1 : 2;
    return `${size.toFixed(digits)} ${units[unit]}`;
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  /* =====================================================
     通用：配置文案、滚动、明暗顶栏、目录高亮、滚动显现
     ===================================================== */
  function initBasics() {
    const logo = $(".hero-logo img");
    if (logo && CFG.brand.logo) logo.src = CFG.brand.logo;
    const heroKicker = $("#heroKicker");
    const heroTagline = $("#heroTagline");
    const heroIntro = $("#heroIntro");
    if (heroKicker) heroKicker.textContent = CFG.hero.kicker;
    if (heroTagline) heroTagline.textContent = CFG.hero.tagline;
    if (heroIntro) heroIntro.textContent = CFG.hero.intro;

    const mapSource = $("#mapSourceNote");
    if (mapSource) mapSource.textContent = CFG.countyMap.sourceNote;
    const musicNote = $("#musicNote");
    if (musicNote) musicNote.textContent = CFG.music.note;
    const teamNote = $("#teamNote");
    if (teamNote) teamNote.textContent = CFG.team.note;
    const downloadSummary = $("#downloadSummary");
    if (downloadSummary) downloadSummary.textContent = CFG.downloads.summary;
    const downloadVersion = $("#downloadVersion");
    if (downloadVersion) downloadVersion.textContent = `v${CFG.downloads.version}`;
    const downloadReleaseName = $("#downloadReleaseName");
    if (downloadReleaseName) downloadReleaseName.textContent = CFG.downloads.releaseName;
    const heroReleaseMeta = $("#heroReleaseMeta");
    if (heroReleaseMeta) heroReleaseMeta.textContent = `v${CFG.downloads.version} · ${CFG.downloads.releaseName} · ${CFG.downloads.statusLabel}`;

    const iconSlot = $("#gameIconSlot");
    const iconLabel = $("#gameIconLabel");
    if (iconSlot && iconLabel) {
      const icon = CFG.brand.gameIcon || {};
      if (icon.src) {
        iconSlot.innerHTML = `<img src="${escapeHTML(icon.src)}" alt="${escapeHTML(icon.alt || "游戏应用图标")}" width="72" height="72">`;
      } else {
        iconSlot.innerHTML = `<span aria-hidden="true"><i></i><b></b></span><p id="gameIconLabel">${escapeHTML(icon.status || "应用图标制作中")}</p>`;
      }
    }

    const header = $("#siteHeader");
    const navLinks = $$(".desktop-nav a");
    const tracked = ["films", "story", "people", "gallery", "colophon"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    let scrollTicking = false;

    function updateOnScroll() {
      const y = window.scrollY || window.pageYOffset;
      const opening = $("#home");
      const openingEnd = opening ? opening.offsetTop + opening.offsetHeight - 120 : 0;
      if (header) {
        header.classList.toggle("is-scrolled", y > Math.max(26, openingEnd));
        if (!document.body.classList.contains("opening-lock")) header.classList.toggle("is-opening", y < openingEnd);
      }
      const line = y + window.innerHeight * 0.36;
      let currentId = "";
      tracked.forEach((section) => {
        if (section.offsetTop <= line) currentId = section.id;
      });
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 2) currentId = "colophon";
      if (y < 120) currentId = "";
      navLinks.forEach((link) => link.classList.toggle("is-current", link.getAttribute("href") === `#${currentId}`));
      scrollTicking = false;
    }

    window.addEventListener("scroll", () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    }, { passive: true });
    updateOnScroll();

    const revealItems = $$(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0, rootMargin: "0px 0px -6% 0px" });
      revealItems.forEach((item) => revealObserver.observe(item));
    }
  }

  /* =====================================================
     游戏开场：黑底逐字序章 → 原版苗床标题页
     ===================================================== */
  function initOpening() {
    const opening = $("#home");
    const prologue = $("#openingPrologue");
    const typeEl = $("#openingType");
    const next = $("#openingNext");
    const cover = $("#openingCover");
    const enter = $("#openingEnter");
    const header = $("#siteHeader");
    if (!opening || !prologue || !typeEl || !next || !cover || !enter) return;

    const fullText = "中国 · 大理 · 南涧\n\n这里有跳菜，有无量山。\n有大片大片的冬樱花。\n有成片成片的茶田。\n\n现在，\n有一群人想在这里种点咖啡。";
    let index = 0;
    let complete = false;
    let timer = null;
    let fallbackTimer = null;
    let locked = true;

    document.documentElement.classList.add("opening-lock");
    document.body.classList.add("opening-lock");
    window.scrollTo(0, 0);
    if (header) header.classList.add("is-opening");

    const scrollKeys = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Spacebar"]);
    function blockScroll(event) {
      if (!locked) return;
      if (event.type === "keydown") {
        if (!scrollKeys.has(event.key)) return;
        const target = event.target;
        if (target && typeof target.closest === "function" && target.closest("button, a, input, textarea, select")) return;
      }
      event.preventDefault();
    }
    function keepAtTop() {
      if (!locked) return;
      if (window.scrollY || document.documentElement.scrollTop || document.body.scrollTop) {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
    }
    function unlockOpening() {
      locked = false;
      document.documentElement.classList.remove("opening-lock");
      document.body.classList.remove("opening-lock", "opening-cover");
      window.removeEventListener("wheel", blockScroll);
      window.removeEventListener("touchmove", blockScroll);
      window.removeEventListener("keydown", blockScroll, true);
      window.removeEventListener("scroll", keepAtTop);
    }
    window.addEventListener("wheel", blockScroll, { passive: false });
    window.addEventListener("touchmove", blockScroll, { passive: false });
    window.addEventListener("keydown", blockScroll, true);
    window.addEventListener("scroll", keepAtTop, { passive: true });

    function finishTyping() {
      window.clearInterval(timer);
      window.clearTimeout(fallbackTimer);
      typeEl.textContent = fullText;
      complete = true;
      next.classList.add("is-ready");
    }

    function startTyping() {
      typeEl.textContent = "";
      if (prefersReducedMotion) { opening.classList.add("is-typing"); finishTyping(); return; }
      opening.classList.add("is-typing");
      timer = window.setInterval(() => {
        index += 1;
        typeEl.textContent = fullText.slice(0, index);
        if (index >= fullText.length) finishTyping();
      }, 46);
      fallbackTimer = window.setTimeout(() => { if (!complete) finishTyping(); }, 5000);
    }

    function showCover() {
      prologue.hidden = true;
      cover.hidden = false;
      document.body.classList.add("opening-cover");
      enter.focus({ preventScroll: true });
    }

    function advance() {
      if (!complete) { finishTyping(); return; }
      showCover();
    }

    // 整屏都可继续：点文字、黑底或右下角提示都会触发；按钮自身的点击不重复冒泡。
    prologue.addEventListener("click", advance);
    enter.addEventListener("click", () => {
      unlockOpening();
      if (header) header.classList.remove("is-opening");
      ($("#films") || $("#story")).scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    });
    startTyping();
  }

  /* =====================================================
     移动端导航
     ===================================================== */
  function initMobileMenu() {
    const toggle = $("#menuToggle");
    const menu = $("#mobileMenu");
    if (!toggle || !menu) return;

    function closeMenu() {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "打开导航菜单");
      document.body.classList.remove("menu-open");
    }

    function openMenu() {
      menu.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "关闭导航菜单");
      document.body.classList.add("menu-open");
    }

    toggle.addEventListener("click", () => {
      if (menu.hidden) openMenu(); else closeMenu();
    });
    $$("a", menu).forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("click", (event) => {
      if (!menu.hidden && !$("#siteHeader").contains(event.target)) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) closeMenu();
    });
    window.NJ_closeMobileMenu = closeMenu;
  }

  /* =====================================================
     首屏主视觉轮换与轻微视差
     ===================================================== */
  function initHero() {
    const hero = $("#home");
    const slides = $$(".hero-slide");
    const dots = $("#heroDots");
    const indexEl = $("#heroSlideIndex");
    const labelEl = $("#heroSlideLabel");
    const captionEl = $("#heroSlideCaption");
    if (!hero || !slides.length) return;

    const items = CFG.hero.slides.slice(0, slides.length);
    slides.forEach((slide, index) => {
      const item = items[index];
      if (item && item.src) slide.style.backgroundImage = `url("${item.src}")`;
    });
    if (dots) {
      dots.innerHTML = items.map((item, index) => `<button type="button" role="tab" data-slide="${index}" aria-label="查看主画面 ${index + 1}：${escapeHTML(item.label)}" aria-selected="${index === 0 ? "true" : "false"}"${index === 0 ? ' class="is-active" aria-current="true"' : ""}><span class="tab-num">${pad(index + 1)}</span><span>${escapeHTML(item.label)}</span></button>`).join("");
      dots.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-slide]");
        if (button) setHero(Number(button.dataset.slide), true);
      });
    }

    function scheduleHero() {
      window.clearInterval(state.heroTimer);
      if (prefersReducedMotion || items.length < 2) return;
      state.heroTimer = window.setInterval(() => {
        if (!state.heroPaused && !document.hidden) setHero(state.heroIndex + 1, false);
      }, 7200);
    }

    function setHero(nextIndex, fromUser) {
      const index = mod(nextIndex, items.length);
      state.heroIndex = index;
      slides.forEach((slide, i) => slide.classList.toggle("is-active", i === index));
      if (dots) {
        $$("button", dots).forEach((dot, i) => {
          dot.classList.toggle("is-active", i === index);
          dot.setAttribute("aria-selected", i === index ? "true" : "false");
          if (i === index) dot.setAttribute("aria-current", "true"); else dot.removeAttribute("aria-current");
        });
      }
      const item = items[index];
      if (indexEl) indexEl.textContent = pad(index + 1);
      if (labelEl) labelEl.textContent = item.label;
      if (captionEl) captionEl.textContent = item.caption;
      if (fromUser) scheduleHero();
    }

    const prev = $("#heroPrev");
    const next = $("#heroNext");
    if (prev) prev.addEventListener("click", () => setHero(state.heroIndex - 1, true));
    if (next) next.addEventListener("click", () => setHero(state.heroIndex + 1, true));
    hero.addEventListener("mouseenter", () => { state.heroPaused = true; });
    hero.addEventListener("mouseleave", () => { state.heroPaused = false; });
    hero.addEventListener("focusin", () => { state.heroPaused = true; });
    hero.addEventListener("focusout", () => { state.heroPaused = false; });

    if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
      const stage = $(".hero-stage");
      let parallaxFrame = null;
      hero.addEventListener("pointermove", (event) => {
        if (parallaxFrame) return;
        parallaxFrame = window.requestAnimationFrame(() => {
          const rect = hero.getBoundingClientRect();
          const nx = clamp((event.clientX - rect.left) / rect.width, 0, 1) - 0.5;
          const ny = clamp((event.clientY - rect.top) / rect.height, 0, 1) - 0.5;
          if (stage) {
            stage.style.setProperty("--px", `${(-nx * 10).toFixed(2)}px`);
            stage.style.setProperty("--py", `${(-ny * 7).toFixed(2)}px`);
          }
          parallaxFrame = null;
        });
      });
      hero.addEventListener("pointerleave", () => {
        if (stage) {
          stage.style.setProperty("--px", "0px");
          stage.style.setProperty("--py", "0px");
        }
      });
    }

    setHero(0, false);
    scheduleHero();
  }

  /* =====================================================
     县城导览：用游戏县城 V4 规划数据绘制 SVG
     ===================================================== */
  const MAP_COLORS = [
    "#d3d6b3", "#c7d4b5", "#d7d1ad", "#c5d2b6",
    "#d8c9a8", "#d0d2ad", "#c6d5b8", "#d4cfab",
    "#d7c9a7", "#ccd4af", "#d7c9a7", "#c3d2b8",
    "#d4cdab", "#d5c7a6", "#c5d6b9", "#d8d0ae"
  ];

  function buildMapSVG(mapData) {
    const zones = mapData.zones.map((zone, i) => {
      const [x, y, w, h] = zone.box;
      const cx = x + w / 2;
      const cy = y + h / 2;
      const labelY = cy + 0.7;
      return `<g><rect class="map-zone" x="${x + 0.55}" y="${y + 0.55}" width="${w - 1.1}" height="${h - 1.1}" fill="${MAP_COLORS[i % MAP_COLORS.length]}"><title>${escapeHTML(zone.name)}</title></rect><text class="map-zone-label" x="${cx}" y="${labelY}" text-anchor="middle">${escapeHTML(zone.name)}</text></g>`;
    }).join("");

    const roads = mapData.roads.map((road) => {
      const [x, y, w, h] = road.rect;
      const vertical = h > w;
      let center = "";
      if (vertical) center = `<line class="map-road-center" x1="${x + w / 2}" y1="${y + 0.5}" x2="${x + w / 2}" y2="${y + h - 0.5}"></line>`;
      else center = `<line class="map-road-center" x1="${x + 0.5}" y1="${y + h / 2}" x2="${x + w - 0.5}" y2="${y + h / 2}"></line>`;
      return `<g><title>${escapeHTML(road.name)}</title><rect class="map-road" x="${x}" y="${y}" width="${w}" height="${h}"></rect>${center}</g>`;
    }).join("");

    const horizontalLabels = mapData.roads.filter((r) => r.rect[2] > r.rect[3]).map((r) => {
      const [x, y, w, h] = r.rect;
      return `<text class="map-road-label" x="${x + 1.2}" y="${y + h / 2 + 0.65}">${escapeHTML(r.name)}</text>`;
    }).join("");

    const verticalLabels = mapData.roads.filter((r) => r.rect[3] > r.rect[2]).map((r) => {
      const [x, y, w, h] = r.rect;
      const cy = y + h - 6.2;
      return `<text class="map-road-label" x="${x + w / 2 + 0.55}" y="${cy}" text-anchor="middle" transform="rotate(-90 ${x + w / 2} ${cy})">${escapeHTML(r.name)}</text>`;
    }).join("");

    const exits = (mapData.places || []).map((place) => {
      const [x, y] = place.point;
      return `<g><circle cx="${x}" cy="${y}" r="1.2" fill="none" stroke="#8c3e25" stroke-width=".45"></circle><circle cx="${x}" cy="${y}" r=".38" fill="#8c3e25"></circle><title>${escapeHTML(place.name)}方向</title></g>`;
    }).join("");

    return `<svg class="map-svg" viewBox="0 0 116 96" role="img" aria-label="依据南涧县城规划重绘的地图：四纵四横道路、十六个街区与周边山水">
      <rect width="116" height="96" fill="#c6d3b7"></rect>
      <g opacity=".72"><path class="map-water" d="M -1 95.5 C 13 92.4 25 95.2 39 95.2 S 71 95.8 86 94.1 S 105 92.4 117 95.6"></path><path class="map-water-shine" d="M 0 95.6 C 14 93.4 25 95.8 40 95.8 S 70 96.1 86 94.8 S 105 93.4 116 96"></path></g>
      <g opacity=".55"><path class="map-hill" d="M1 4 C8 1 16 1.5 22 4.5 M2 6 C9 3.7 15 4.1 19 6 M94 5 C101 2 108 2.5 115 5.5 M97 7 C103 5 109 5.5 113 7.3"></path></g>
      ${zones}
      ${roads}
      ${horizontalLabels}
      ${verticalLabels}
      ${exits}
    </svg>`;
  }

  function initMap() {
    const map = $("#countyMap");
    const panel = $("#locationPanel");
    const data = CFG.countyMap;
    if (!map || !panel || !data.locations.length) return;
    preloadImages(data.locations.map((loc) => loc.image), true);

    map.innerHTML = buildMapSVG(data) + `<div class="map-markers">${data.locations.map((loc) => {
      const edgeClass = loc.y < 13 ? " is-top" : loc.y > 85 ? " is-bottom" : "";
      return `<button type="button" class="map-hotspot${edgeClass}" style="left:${(loc.x / 116 * 100).toFixed(3)}%;top:${(loc.y / 96 * 100).toFixed(3)}%" data-location="${escapeHTML(loc.id)}" aria-pressed="false"><span class="pin-number">${escapeHTML(loc.number)}</span><span class="pin-label">${escapeHTML(loc.shortName)}</span></button>`;
    }).join("")}</div>`;

    const image = $("#locationImage");
    const imageWrap = image ? image.closest(".location-image-wrap") : null;
    const number = $("#locationNumber");
    const district = $("#locationDistrict");
    const name = $("#locationName");
    const body = $("#locationBody");
    const details = $("#locationDetails");
    const footnote = $("#locationFootnote");
    let swapTimer = null;
    let currentId = null;

    function applyLocation(loc) {
      if (imageWrap) imageWrap.hidden = false;
      image.src = loc.image;
      image.alt = loc.imageAlt;
      number.textContent = loc.number;
      district.textContent = loc.district;
      name.textContent = loc.name;
      body.textContent = loc.body;
      details.innerHTML = loc.details.map((item) => `<li>${escapeHTML(item)}</li>`).join("");
      footnote.textContent = loc.footnote;
      panel.classList.remove("is-swapping");
    }

    function selectLocation(id, animate) {
      if (id === currentId) return;
      const loc = data.locations.find((item) => item.id === id);
      if (!loc) return;
      const isFirst = currentId === null;
      currentId = id;
      $$(".map-hotspot", map).forEach((button) => {
        const active = button.dataset.location === id;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });
      window.clearTimeout(swapTimer);
      if (!animate || isFirst || prefersReducedMotion) {
        applyLocation(loc);
      } else {
        panel.classList.add("is-swapping");
        swapTimer = window.setTimeout(() => applyLocation(loc), 55);
      }
    }

    map.addEventListener("click", (event) => {
      const button = event.target.closest(".map-hotspot");
      if (button) selectLocation(button.dataset.location, true);
    });
    map.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      const buttons = $$(".map-hotspot", map);
      const index = buttons.indexOf(document.activeElement);
      if (index < 0) return;
      event.preventDefault();
      const step = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
      const nextButton = buttons[mod(index + step, buttons.length)];
      nextButton.focus();
      selectLocation(nextButton.dataset.location, true);
    });
    selectLocation(data.locations[0].id, false);
  }

  /* =====================================================
     人物群像
     ===================================================== */
  function initCharacters() {
    const people = CFG.characters;
    const indexEl = $("#peopleIndex");
    const stage = $(".portrait-stage");
    const copy = $(".character-copy");
    const image = $("#characterPortrait");
    if (!people.length || !indexEl || !stage || !copy || !image) return;
    preloadImages(people.map((person) => person.portrait), true);

    indexEl.innerHTML = people.map((person, i) => `<button type="button" role="tab" id="person-tab-${escapeHTML(person.id)}" aria-controls="personPanel" aria-selected="false" data-character="${i}"><strong>${escapeHTML(person.name)}</strong><small>${escapeHTML(person.role)}</small><span>${pad(i + 1)}</span></button>`).join("");

    const fields = {
      role: $("#characterRole"),
      name: $("#characterName"),
      body: $("#characterBody"),
      margin: $("#characterMargin"),
      count: $("#characterCount")
    };
    let currentIndex = -1;

    function applyCharacter(i) {
      const person = people[i];
      image.src = person.portrait;
      image.alt = person.alt;
      fields.role.textContent = person.role;
      fields.name.textContent = person.name;
      fields.body.textContent = person.body;
      fields.margin.textContent = person.margin;
      fields.count.textContent = `${pad(i + 1)} / ${pad(people.length)}`;
      stage.classList.remove("is-changing");
      copy.classList.remove("is-changing");
    }

    function selectCharacter(nextIndex, animate) {
      const i = mod(nextIndex, people.length);
      const first = currentIndex < 0;
      if (i === currentIndex) return;
      currentIndex = i;
      $$("button", indexEl).forEach((button, idx) => {
        const active = idx === i;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-selected", active ? "true" : "false");
        button.tabIndex = active ? 0 : -1;
      });
      window.clearTimeout(state.characterTimer);
      if (!animate || first || prefersReducedMotion) {
        applyCharacter(i);
      } else {
        stage.classList.add("is-changing");
        copy.classList.add("is-changing");
        state.characterTimer = window.setTimeout(() => applyCharacter(i), 55);
      }
    }

    indexEl.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-character]");
      if (button) selectCharacter(Number(button.dataset.character), true);
    });
    indexEl.addEventListener("keydown", (event) => {
      const button = event.target.closest("button[data-character]");
      if (!button) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const step = event.key === "ArrowLeft" ? -1 : 1;
      const next = mod(currentIndex + step, people.length);
      selectCharacter(next, true);
      const nextButton = $(`button[data-character="${next}"]`, indexEl);
      if (nextButton) nextButton.focus();
    });
    const prev = $("#characterPrev");
    const next = $("#characterNext");
    if (prev) prev.addEventListener("click", () => selectCharacter(currentIndex - 1, true));
    if (next) next.addEventListener("click", () => selectCharacter(currentIndex + 1, true));
    selectCharacter(0, false);
  }

  /* =====================================================
     对话框基础能力
     ===================================================== */
  function syncDialogBodyState() {
    const hasOpen = $$("dialog[open]").length > 0;
    document.body.classList.toggle("dialog-open", hasOpen);
  }

  function openDialog(dialog) {
    if (!dialog) return;
    if (window.NJ_closeMobileMenu) window.NJ_closeMobileMenu();
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    syncDialogBodyState();
  }

  function initDialogs() {
    $$("dialog.modal").forEach((dialog) => {
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
      });
      dialog.addEventListener("close", () => {
        syncDialogBodyState();
      });
    });
    $$("[data-close-dialog]").forEach((button) => {
      button.addEventListener("click", () => {
        const dialog = button.closest("dialog");
        if (dialog) dialog.close();
      });
    });
  }

  /* 视频按需预热：开场时只取元数据，悬停/按下/聚焦时再准备缓冲，点击后复用同一元素。 */
  function warmVideo(id, eager) {
    const film = CFG.gallery.films.find((item) => item.id === id);
    if (!film || !film.src || film.type === "iframe" || film.type === "embed") return null;
    let video = state.videoCache.get(film.id);
    if (!video) {
      video = document.createElement("video");
      video.playsInline = true;
      video.preload = "metadata";
      if (film.poster) video.poster = film.poster;
      video.src = film.src;
      state.videoCache.set(film.id, video);
      video.load();
    }
    if (eager && video.preload !== "auto") {
      video.preload = "auto";
    }
    return video;
  }

  /* =====================================================
     画册：分类、切换、放大、影片占位
     ===================================================== */
  function initGallery() {
    const tabsEl = $("#galleryTabs");
    const sheetEl = $("#galleryContact");
    const more = $("#galleryMore");
    const empty = $("#galleryEmpty");
    const lightbox = $("#lightboxDialog");
    const lightboxImage = $("#lightboxImage");
    const lightboxTitle = $("#lightboxTitle");
    const lightboxCaption = $("#lightboxCaption");
    const lightboxKind = $("#lightboxKind");
    const lightboxCounter = $("#lightboxCounter");
    const lightboxPrev = $("#lightboxPrev");
    const lightboxNext = $("#lightboxNext");
    if (!tabsEl || !sheetEl) return;
    let galleryExpanded = false;

    tabsEl.innerHTML = CFG.gallery.tabs.map((tab) => `<button type="button" role="tab" data-gallery-tab="${escapeHTML(tab.id)}" aria-selected="false"><span>${escapeHTML(tab.label)}</span><small>${tab.items && tab.items.length ? pad(tab.items.length) : "待补"}</small></button>`).join("");

    function currentTab() {
      return CFG.gallery.tabs.find((tab) => tab.id === state.galleryTab) || CFG.gallery.tabs[0];
    }

    function currentItem() {
      const tab = currentTab();
      return tab.items[state.galleryIndex];
    }

    function renderLightbox() {
      const tab = currentTab();
      const item = currentItem();
      if (!item || !lightbox) return;
      lightboxImage.src = item.src;
      lightboxImage.alt = item.alt;
      lightboxTitle.textContent = item.title;
      lightboxCaption.textContent = item.caption;
      lightboxKind.textContent = tab.label;
      lightboxCounter.textContent = `${pad(state.galleryIndex + 1)} / ${pad(tab.items.length)}`;
      lightbox.classList.toggle("is-plate", Boolean(item.plate));
      [state.galleryIndex - 1, state.galleryIndex + 1].forEach((idx) => {
        const neighbor = tab.items[mod(idx, tab.items.length)];
        if (neighbor) preloadImage(neighbor.src, false);
      });
    }

    function showGalleryItem(nextIndex) {
      const tab = currentTab();
      if (!tab.items.length) return;
      state.galleryIndex = mod(nextIndex, tab.items.length);
      renderLightbox();
    }

    function openLightboxAt(index) {
      const tab = currentTab();
      if (!tab.items.length) return;
      state.galleryIndex = mod(index, tab.items.length);
      renderLightbox();
      openDialog(lightbox);
    }

    function selectGalleryTab(tabId) {
      const tab = CFG.gallery.tabs.find((item) => item.id === tabId);
      if (!tab) return;
      if (tabId === state.galleryTab && sheetEl.childElementCount) return;
      preloadImages(tab.items.slice(0, 6).map((item) => item.src), false);
      state.galleryTab = tabId;
      state.galleryIndex = 0;
      galleryExpanded = false;
      sheetEl.classList.remove("show-all");
      $$("button[data-gallery-tab]", tabsEl).forEach((button) => {
        const active = button.dataset.galleryTab === tabId;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-selected", active ? "true" : "false");
      });
      const pending = !tab.items.length;
      const extraCount = Math.max(0, tab.items.length - 6);
      if (more) {
        more.classList.toggle("has-more", extraCount > 0);
        more.setAttribute("aria-expanded", "false");
        more.textContent = extraCount > 0 ? `展开其余 ${extraCount} 张` : "";
      }
      sheetEl.classList.toggle("is-sheet", tab.layout === "sheet");
      sheetEl.dataset.layout = tab.layout || "mosaic";
      sheetEl.hidden = pending;
      if (empty) empty.hidden = !pending;
      if (pending) {
        const emptyTitle = $("#galleryEmptyTitle");
        const emptyText = $("#galleryEmptyText");
        if (emptyTitle) emptyTitle.textContent = tab.emptyTitle || "内容待补充";
        if (emptyText) emptyText.textContent = tab.emptyText || "该分类的内容仍在整理中。";
        sheetEl.innerHTML = "";
        return;
      }
      sheetEl.setAttribute("aria-label", `${tab.label}样片墙，共 ${tab.items.length} 幅`);
      sheetEl.innerHTML = tab.items.map((item, i) => {
        const sizeClass = item.size ? ` size-${escapeHTML(item.size)}` : "";
        const plateClass = item.plate ? " is-plate" : "";
        const extraClass = i >= 6 ? " is-mobile-extra" : "";
        return `<button type="button" class="contact-shot${sizeClass}${plateClass}${extraClass}" data-gallery-index="${i}" aria-label="放大查看：${escapeHTML(item.title)}"><span class="contact-image"><img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.alt)}" loading="lazy" width="1600" height="900"><span class="zoom-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="m15.3 15.3 5 5M8 10.5h5M10.5 8v5"></path></svg>放大</span></span><span class="contact-copy"><span class="contact-index">${pad(i + 1)} / ${pad(tab.items.length)}</span><strong>${escapeHTML(item.title)}</strong><span>${escapeHTML(item.caption)}</span></span></button>`;
      }).join("");
      state.galleryIndex = 0;
    }

    tabsEl.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-gallery-tab]");
      if (button) selectGalleryTab(button.dataset.galleryTab);
    });
    sheetEl.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-gallery-index]");
      if (button) openLightboxAt(Number(button.dataset.galleryIndex));
    });
    if (more) {
      more.addEventListener("click", () => {
        galleryExpanded = !galleryExpanded;
        sheetEl.classList.toggle("show-all", galleryExpanded);
        const extraCount = Math.max(0, currentTab().items.length - 6);
        more.setAttribute("aria-expanded", galleryExpanded ? "true" : "false");
        more.textContent = galleryExpanded ? "收起" : `展开其余 ${extraCount} 张`;
      });
    }
    if (lightboxPrev) lightboxPrev.addEventListener("click", () => showGalleryItem(state.galleryIndex - 1));
    if (lightboxNext) lightboxNext.addEventListener("click", () => showGalleryItem(state.galleryIndex + 1));
    if (lightbox) {
      lightbox.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          showGalleryItem(state.galleryIndex - 1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          showGalleryItem(state.galleryIndex + 1);
        }
      });
    }

    const filmCards = $("#filmCards");
    if (filmCards) {
      const filmArchive = $("#filmArchive");
      if (filmArchive) filmArchive.hidden = CFG.gallery.films.length === 0;
      filmCards.innerHTML = CFG.gallery.films.map((film) => `<button type="button" class="film-card${film.src ? "" : " is-pending"}" data-film="${escapeHTML(film.id)}"><span class="film-reel${film.poster ? " has-poster" : ""}" aria-hidden="true">${film.poster ? `<img src="${escapeHTML(film.poster)}" alt="" loading="lazy" width="640" height="360">` : ""}<span></span></span><span><span class="film-meta"><i></i>${escapeHTML(film.meta || film.label)}</span><h4>${escapeHTML(film.title || film.label)}</h4>${film.description ? `<p>${escapeHTML(film.description)}</p>` : ""}</span></button>`).join("");
      filmCards.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-film]");
        if (button) openVideo(button.dataset.film);
      });
      const warmFilmCard = (event) => {
        const button = event.target.closest("button[data-film]");
        if (button) warmVideo(button.dataset.film, true);
      };
      filmCards.addEventListener("pointerover", warmFilmCard);
      filmCards.addEventListener("pointerdown", warmFilmCard);
      filmCards.addEventListener("focusin", warmFilmCard);
      CFG.gallery.films.filter((film) => film.src).forEach((film) => warmVideo(film.id, false));
    }

    $$("[data-open-video]").forEach((button) => button.addEventListener("click", () => openVideo(button.dataset.openVideo)));
    const trailer = CFG.gallery.films.find((film) => film.id === "trailer");
    const heroTrailerSmall = $('.hero-actions [data-open-video="trailer"] small');
    if (heroTrailerSmall && trailer) heroTrailerSmall.textContent = trailer.src ? "立即播放" : (trailer.meta || "片源待补充");

    selectGalleryTab(CFG.gallery.defaultTab || CFG.gallery.tabs[0].id);
    const warmGalleryTabs = () => CFG.gallery.tabs.forEach((tab) => preloadImages(tab.items.slice(0, 6).map((item) => item.src), false));
    if ("requestIdleCallback" in window) window.requestIdleCallback(warmGalleryTabs, { timeout: 700 });
    else window.setTimeout(warmGalleryTabs, 350);
  }

  function openVideo(id) {
    const film = CFG.gallery.films.find((item) => item.id === id) || CFG.gallery.films[0];
    const dialog = $("#videoDialog");
    const player = $("#videoContent");
    const placeholder = $("#videoPlaceholder");
    const originalLink = $("#videoOriginalLink");
    if (!film || !dialog || !player || !placeholder) return;
    if (originalLink) {
      if (film.originalSrc) {
        originalLink.href = film.originalSrc;
        originalLink.textContent = film.originalLabel || "下载原画";
        originalLink.hidden = false;
      } else {
        originalLink.removeAttribute("href");
        originalLink.hidden = true;
      }
    }
    const siteAudio = $("#ostAudio");
    if (siteAudio && !siteAudio.paused) siteAudio.pause();
    $("#videoModalLabel").textContent = film.label;
    $("#videoModalTitle").textContent = film.title || `${film.label}待补充`;
    $("#videoModalDescription").textContent = film.description || (film.src ? "" : "敬请期待。");
    player.innerHTML = "";
    if (film.src) {
      placeholder.hidden = true;
      player.hidden = false;
      if (film.type === "iframe" || film.type === "embed") {
        const iframe = document.createElement("iframe");
        iframe.src = film.src;
        iframe.title = film.title || film.label;
        iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
        iframe.setAttribute("allowfullscreen", "");
        iframe.loading = "lazy";
        player.appendChild(iframe);
      } else {
        const hasSources = Array.isArray(film.sources) && film.sources.length > 0;
        const warmed = hasSources ? null : warmVideo(film.id, true);
        const video = warmed || document.createElement("video");
        video.controls = true;
        video.playsInline = true;
        video.autoplay = true;
        video.preload = "auto";
        if (film.poster && !video.poster) video.poster = film.poster;
        if (hasSources) {
          film.sources.forEach((source) => {
            const sourceEl = document.createElement("source");
            sourceEl.src = source.src;
            sourceEl.type = source.type || "";
            video.appendChild(sourceEl);
          });
        } else if (!warmed) {
          video.src = film.src;
          if (film.mime) video.type = film.mime;
        }
        player.appendChild(video);
        if (video.readyState >= 1 && video.currentTime > 0) {
          try { video.currentTime = 0; } catch (error) { /* 忽略尚未可定位的状态 */ }
        }
        const playback = video.play();
        if (playback && typeof playback.catch === "function") playback.catch(() => {});
      }
    } else {
      player.hidden = true;
      placeholder.hidden = false;
    }
    openDialog(dialog);
  }

  /* =====================================================
     游戏原声：默认静音，用户主动点按后才播放
     ===================================================== */
  function initMusic() {
    const audio = $("#ostAudio");
    const record = $("#recordPlayer");
    const dock = $("#audioDock");
    const audioTrigger = $("#audioToggle");
    if (!audio || !record || !dock || !audioTrigger) return;

    const tracks = CFG.music.tracks;
    const el = {
      nowTitle: $("#nowTitle"), play: $("#playToggle"), playLabel: $("#playLabel"),
      mute: $("#muteToggle"), muteLabel: $("#muteLabel"), volume: $("#volumeRange"), list: $("#trackList"),
      dockTitle: $("#dockTitle"), dockPlay: $("#dockPlay"), dockClose: $("#dockClose"), navLabel: $("#audioNavLabel")
    };

    state.audioMuted = CFG.music.defaultMuted !== false;
    audio.muted = state.audioMuted;
    audio.volume = state.audioVolume;
    audio.loop = true;
    if (el.volume) el.volume.value = String(Math.round(state.audioVolume * 100));

    function track() { return tracks[state.audioTrack]; }
    function isPlaying() { return !audio.paused && !audio.ended; }

    function updateAudioUI() {
      const playing = isPlaying();
      record.classList.toggle("is-playing", playing);
      record.classList.toggle("is-muted", state.audioMuted);
      dock.classList.toggle("is-playing", playing);
      audioTrigger.classList.toggle("is-playing", playing);
      audioTrigger.setAttribute("aria-pressed", playing ? "true" : "false");
      el.navLabel.textContent = playing ? "原声中" : "原声";
      el.play.setAttribute("aria-label", playing ? "暂停当前曲目" : "播放当前曲目");
      if (el.playLabel) el.playLabel.textContent = playing ? "暂停" : "播放";
      el.mute.setAttribute("aria-pressed", state.audioMuted ? "true" : "false");
      el.mute.setAttribute("aria-label", state.audioMuted ? "取消静音" : "静音");
      el.muteLabel.textContent = state.audioMuted ? "已静音" : "有声";
      el.dockPlay.setAttribute("aria-label", playing ? "暂停当前曲目" : "播放当前曲目");
      $$("button[data-track]", el.list).forEach((button, i) => {
        const active = i === state.audioTrack;
        button.classList.toggle("is-active", active);
        const action = $(".track-action", button);
        if (action) action.textContent = active ? (playing ? "播放中" : "已选") : "选择";
      });
    }

    function setTrackUI() {
      const item = track();
      if (el.nowTitle) el.nowTitle.textContent = item.title;
      if (el.dockTitle) el.dockTitle.textContent = item.title;
      updateAudioUI();
    }

    function loadTrack(index, autoplay) {
      state.audioTrack = mod(index, tracks.length);
      const item = track();
      audio.pause();
      audio.innerHTML = "";
      (item.sources || [{ src: item.src, type: item.type }]).forEach((source) => {
        if (!source.src) return;
        const sourceEl = document.createElement("source");
        sourceEl.src = source.src;
        if (source.type) sourceEl.type = source.type;
        audio.appendChild(sourceEl);
      });
      audio.dataset.trackId = item.id;
      audio.load();
      audio.muted = state.audioMuted;
      audio.volume = state.audioVolume;
      setTrackUI();
      if (autoplay) playAudio();
    }

    function playAudio() {
      const item = track();
      if (audio.dataset.trackId !== item.id) loadTrack(state.audioTrack, false);
      if (!isPlaying()) {
        state.audioMuted = false;
        audio.muted = false;
        const promise = audio.play();
        if (promise && typeof promise.catch === "function") {
          promise.catch(() => showToast("当前浏览器未能开始播放，请再点一次播放。"));
        }
      }
      updateAudioUI();
    }

    function pauseAudio() { audio.pause(); updateAudioUI(); }
    function togglePlayback() { if (isPlaying()) pauseAudio(); else playAudio(); }

    audioTrigger.addEventListener("click", () => {
      dock.hidden = false;
      audioTrigger.setAttribute("aria-expanded", "true");
      togglePlayback();
    });
    el.play.addEventListener("click", togglePlayback);
    el.dockPlay.addEventListener("click", togglePlayback);
    el.list.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-track]");
      if (!button) return;
      const index = Number(button.dataset.track);
      if (index === state.audioTrack) togglePlayback(); else loadTrack(index, true);
    });
    el.mute.addEventListener("click", () => {
      state.audioMuted = !state.audioMuted;
      audio.muted = state.audioMuted;
      updateAudioUI();
    });
    el.volume.addEventListener("input", () => {
      state.audioVolume = clamp(Number(el.volume.value) / 100, 0, 1);
      audio.volume = state.audioVolume;
      if (state.audioVolume > 0 && audio.muted) { state.audioMuted = false; audio.muted = false; }
      updateAudioUI();
    });
    el.dockClose.addEventListener("click", () => {
      dock.hidden = true;
      audioTrigger.setAttribute("aria-expanded", "false");
    });
    audio.addEventListener("play", updateAudioUI);
    audio.addEventListener("pause", updateAudioUI);
    audio.addEventListener("error", () => showToast("音频加载失败，请检查网络后重试。"));

    el.list.innerHTML = tracks.map((item, i) => `<button type="button" data-track="${i}" aria-label="播放：${escapeHTML(item.title)}"><span class="track-number">${pad(i + 1)}</span><span class="track-copy"><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.subtitle)}</small></span><i class="track-action">选择</i></button>`).join("");
    loadTrack(state.audioTrack, false);
  }

  /* =====================================================
     下载、版本、校验值、更新日志与分卷预留
     ===================================================== */
  function initDownloads() {
    const data = CFG.downloads;
    const osTabs = $("#osTabs");
    const primary = $("#downloadPrimary");
    const backup = $("#backupLink");
    const releaseLink = $("#releasePageLink");
    const facts = $("#downloadFacts");
    const requirements = $("#platformRequirements");
    const steps = $("#platformSteps");
    const changelog = $("#changelogList");
    const splitParts = $("#splitParts");
    // 正文只到原声，下载入口位于首屏与报尾；这两处也由 downloads 配置驱动。
    $$("[data-os-link]").forEach((link) => {
      const platform = data.platforms[link.dataset.osLink];
      if (!platform) return;
      const ready = Boolean(platform.url && platform.status !== "packaging");
      link.href = ready ? platform.url : "#colophon";
      if (ready && platform.fileName) link.setAttribute("download", platform.fileName); else link.removeAttribute("download");
    });
    $$("[data-colophon-download]").forEach((link) => {
      const platform = data.platforms[link.dataset.colophonDownload];
      if (!platform) return;
      const ready = Boolean(platform.url && platform.status !== "packaging");
      if (ready) {
        link.href = platform.url;
        if (platform.fileName) link.setAttribute("download", platform.fileName);
        const detail = $("[data-download-detail]", link);
        if (detail && platform.sizeBytes) detail.textContent = `${Number(platform.sizeBytes).toLocaleString("en-US")} 字节　·　约 ${formatBytes(platform.sizeBytes)}`;
      }
    });
    const heroWin = data.platforms.windows;
    const heroMac = data.platforms.macos;
    if (heroWin && $("#heroWindowsNote")) $("#heroWindowsNote").textContent = heroWin.url && heroWin.status !== "packaging" ? `${formatBytes(heroWin.sizeBytes) || "可直接下载"} · v${heroWin.version}` : (heroWin.statusLabel || "准备中");
    if (heroMac && $("#heroMacNote")) $("#heroMacNote").textContent = heroMac.url && heroMac.status !== "packaging" ? `Universal · ${formatBytes(heroMac.sizeBytes) || "可直接下载"}` : `Universal · ${heroMac.statusLabel || "准备中"}`;
    const meta = $("#heroReleaseMeta");
    if (meta) meta.textContent = `v${data.version} · ${data.releaseName} · ${data.statusLabel}`;
    if (!osTabs || !primary || !facts) return;

    if (releaseLink && data.releasesPage) releaseLink.href = data.releasesPage;
    if (backup) {
      if (data.backup && data.backup.url) {
        backup.href = data.backup.url;
        backup.target = "_blank";
        backup.rel = "noopener noreferrer";
        backup.classList.remove("is-disabled");
        backup.removeAttribute("aria-disabled");
        $("#backupLabel").textContent = `${data.backup.label} · 备用下载`;
        $("#backupNote").textContent = data.backup.note || "同版本镜像，直接访问";
      } else {
        backup.href = "#download";
        backup.classList.add("is-disabled");
        backup.setAttribute("aria-disabled", "true");
        $("#backupLabel").textContent = `${data.backup ? data.backup.label : "备用网盘"} · ${data.backup && data.backup.status ? data.backup.status : "待公布"}`;
        $("#backupNote").textContent = data.backup && data.backup.note ? data.backup.note : "同版本镜像，安装包公开时同步";
      }
    }

    function isAvailable(platform) {
      return Boolean(platform && platform.url && platform.status !== "packaging");
    }

    function updateHeroDownloads() {
      $$("[data-os-link]").forEach((link) => {
        const os = link.dataset.osLink;
        const platform = data.platforms[os];
        if (!platform) return;
        if (isAvailable(platform)) {
          link.href = platform.url;
          link.setAttribute("download", platform.fileName || "");
        } else {
          link.href = "#download";
          link.removeAttribute("download");
        }
      });
      const win = data.platforms.windows;
      const mac = data.platforms.macos;
      const winNote = $("#heroWindowsNote");
      const macNote = $("#heroMacNote");
      if (winNote && win) winNote.textContent = isAvailable(win) ? `${formatBytes(win.sizeBytes) || "可直接下载"} · v${win.version}` : (win.statusLabel || "安装包制作中");
      if (macNote && mac) macNote.textContent = isAvailable(mac) ? `${formatBytes(mac.sizeBytes) || "可直接下载"} · v${mac.version}` : `Universal · ${mac.statusLabel || "安装包制作中"}`;
    }

    function renderParts(platform) {
      if (!splitParts) return;
      const parts = Array.isArray(platform.parts) ? platform.parts : [];
      if (!parts.length) {
        splitParts.innerHTML = "";
        return;
      }
      splitParts.innerHTML = parts.map((part, i) => {
        const label = part.label || `分卷 ${pad(i + 1)}`;
        const size = formatBytes(part.sizeBytes);
        const text = `${label}${size ? ` · ${size}` : ""}`;
        if (part.url) return `<a href="${escapeHTML(part.url)}" download="${escapeHTML(part.fileName || "")}" title="${escapeHTML(part.sha256 || "")}">${escapeHTML(text)}</a>`;
        return `<span class="split-pending">${escapeHTML(text)} · 待上传</span>`;
      }).join("");
    }

    function renderPlatform(os) {
      const platform = data.platforms[os];
      if (!platform) return;
      state.activeOS = os;
      $$("button[data-os]", osTabs).forEach((button) => button.setAttribute("aria-selected", button.dataset.os === os ? "true" : "false"));
      $("#downloadPlatformLabel").textContent = `${platform.name} · ${platform.badge === "Universal" ? "Intel 与 Apple 芯片通用" : (platform.badge === "x64" ? "64 位" : platform.badge)}`;
      $("#downloadFileName").textContent = platform.fileName || "安装包文件待命名";
      $("#fileNameNote").textContent = `${platform.fileNameNote || "文件名"} · 发布时核对`;
      const available = isAvailable(platform);
      const size = formatBytes(platform.sizeBytes);
      const primaryLabel = $("#downloadPrimaryLabel");
      const primarySub = $("#downloadPrimarySub");
      if (available) {
        primary.href = platform.url;
        primary.setAttribute("download", platform.fileName || "");
        primary.classList.remove("is-disabled");
        primary.setAttribute("aria-disabled", "false");
        primaryLabel.textContent = `下载 ${platform.name} 完整安装包`;
        primarySub.textContent = `${size || formatBytes(platform.sizeBytes) || "大小待核对"} · v${platform.version} · 直接下载，无需登录`;
      } else {
        primary.href = "#download";
        primary.removeAttribute("download");
        primary.classList.add("is-disabled");
        primary.setAttribute("aria-disabled", "true");
        primaryLabel.textContent = `${platform.name} 完整安装包 · ${platform.statusLabel || "安装包制作中"}`;
        primarySub.textContent = "公开后点按直接下载，无需登录 GitHub";
      }

      const factRows = [
        ["版本号", `v${platform.version || data.version || "待定"}`, false],
        ["发布日期", platform.releaseDate || "待发布", !platform.releaseDate],
        ["文件大小", size || "打包后核对", !size],
        ["SHA-256", platform.sha256 || "发布时公布", !platform.sha256, true],
        ["完整安装包", available ? "可直接下载" : "制作中", !available],
        ["版本状态", available ? "已发布" : (platform.statusLabel || "待发布"), !available]
      ];
      facts.innerHTML = factRows.map(([label, value, pending, wide]) => `<div${pending ? ' class="is-pending"' : ""}${wide ? ' style="grid-column:1/-1"' : ""}><dt>${escapeHTML(label)}</dt><dd>${platform.sha256 && label === "SHA-256" ? `<code>${escapeHTML(value)}</code>` : escapeHTML(value)}</dd></div>`).join("");
      requirements.innerHTML = (platform.requirements || []).map((item) => `<li>${escapeHTML(item)}</li>`).join("");
      steps.innerHTML = (platform.installSteps || []).map((item) => `<li>${escapeHTML(item)}</li>`).join("");
      renderParts(platform);
    }

    osTabs.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-os]");
      if (button) renderPlatform(button.dataset.os);
    });
    $$("[data-os-link]").forEach((link) => {
      link.addEventListener("click", () => {
        const os = link.dataset.osLink;
        if (data.platforms[os]) renderPlatform(os);
      });
    });
    primary.addEventListener("click", (event) => {
      if (primary.classList.contains("is-disabled")) {
        event.preventDefault();
        showToast("安装包仍在制作中；正式发布后，这里会直接提供完整文件下载。");
      }
    });
    if (backup) {
      backup.addEventListener("click", (event) => {
        if (backup.classList.contains("is-disabled")) {
          event.preventDefault();
          showToast("备用网盘地址将在安装包公开时同步。");
        }
      });
    }

    if (changelog) {
      const entries = Array.isArray(data.changelog) ? data.changelog : [];
      changelog.innerHTML = entries.map((entry) => {
        const changes = Array.isArray(entry.changes) ? entry.changes : [];
        const body = changes.length ? `<ul>${changes.map((change) => `<li>${escapeHTML(change)}</li>`).join("")}</ul>` : `<p>更新条目将在安装包发布时同步填写。</p>`;
        return `<div class="changelog-entry"><strong>v${escapeHTML(entry.version)}</strong><span>${escapeHTML(entry.status || "筹备中")}</span><h5>${escapeHTML(entry.title || "版本更新")}</h5><p>${escapeHTML(entry.date || "发布日期待定")}</p>${body}</div>`;
      }).join("") || `<p class="changelog-entry"><span>筹备中</span></p>`;
    }

    renderPlatform("windows");
    updateHeroDownloads();
  }

  /* =====================================================
     试玩指南、团队署名与反馈入口
     ===================================================== */
  function initGuideAndTeam() {
    const faqList = $("#faqList");
    if (faqList) {
      faqList.innerHTML = CFG.guide.faqs.map((item, i) => `<details class="faq-item"${item.open ? " open" : ""}><summary><span>${escapeHTML(item.q)}</span><span class="faq-icon" aria-hidden="true"></span></summary><div class="faq-answer">${item.body}</div></details>`).join("");
    }

    const groups = $("#teamGroups");
    if (groups) {
      groups.innerHTML = CFG.team.groups.map((group) => {
        const names = Array.isArray(group.names) ? group.names.filter(Boolean) : [];
        return `<div class="credit-slot"><span>${escapeHTML(group.role)}</span><strong${names.length ? "" : ' class="is-placeholder"'}>${names.length ? names.map(escapeHTML).join("、") : "待署名"}</strong></div>`;
      }).join("");
    }

    const feedback = CFG.feedback || {};
    const bug = $("#bugFeedbackLink");
    const suggestion = $("#suggestionFeedbackLink");
    if (bug && feedback.issuesNew && feedback.bugTemplate) bug.href = `${feedback.issuesNew}?template=${encodeURIComponent(feedback.bugTemplate)}`;
    if (suggestion && feedback.issuesNew && feedback.suggestionTemplate) suggestion.href = `${feedback.issuesNew}?template=${encodeURIComponent(feedback.suggestionTemplate)}`;
    if (feedback.email) {
      const extra = $("#feedbackExtra");
      if (extra) {
        extra.textContent = `也可以通过邮件反馈：${feedback.email}。请尽量写清使用的系统、版本，以及问题出现前你正在做什么；存档相关的问题，请不要发送包含个人路径的整个文件夹。`;
      }
    }
  }

  /* =====================================================
     分享弹窗、二维码与复制链接
     ===================================================== */
  function initShare() {
    const dialog = $("#shareDialog");
    const urlInput = $("#shareUrl");
    const qrCode = $("#qrCode");
    const copyButton = $("#copyLink");
    const nativeButton = $("#nativeShare");
    const status = $("#shareStatus");
    const url = CFG.site.url;
    if (!dialog || !urlInput) return;
    urlInput.value = url;
    const caption = $("#shareQrCaption");
    if (caption) caption.textContent = "南涧没有咖啡 · 官方网站";

    if (qrCode && typeof window.qrcode === "function") {
      try {
        const qr = window.qrcode(0, "M");
        qr.addData(url);
        qr.make();
        qrCode.innerHTML = qr.createSvgTag({ cellSize: 8, margin: 4, scalable: true });
      } catch (error) {
        qrCode.innerHTML = `<p style="font-size:12px;padding:12px">二维码暂时没生成，直接复制上面的链接也一样。</p>`;
      }
    } else if (qrCode) {
      qrCode.innerHTML = `<p style="font-size:12px;padding:12px">二维码暂时没生成，直接复制上面的链接也一样。</p>`;
    }

    if (typeof navigator.share === "function" && nativeButton) {
      nativeButton.hidden = false;
      nativeButton.addEventListener("click", async () => {
        try {
          await navigator.share({ title: CFG.share.title, text: CFG.share.text, url });
          if (status) status.textContent = "已打开系统分享。";
        } catch (error) {
          if (error && error.name !== "AbortError" && status) status.textContent = "未能打开系统分享，可以直接复制上面的链接。";
        }
      });
    }

    async function copyUrl() {
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(url);
          copied = true;
        } else {
          urlInput.focus();
          urlInput.select();
          copied = document.execCommand("copy");
        }
      } catch (error) {
        copied = false;
      }
      if (copied) {
        if (status) status.textContent = "官网链接已复制。";
        showToast("官网链接已复制");
      } else {
        urlInput.focus();
        urlInput.select();
        if (status) status.textContent = "请按 Ctrl / Command + C 复制已选中的链接。";
      }
    }
    if (copyButton) copyButton.addEventListener("click", copyUrl);
    urlInput.addEventListener("focus", () => urlInput.select());

    $$("[data-share-open]").forEach((button) => {
      button.addEventListener("click", () => {
        if (status) status.textContent = "";
        openDialog(dialog);
      });
    });
  }

  /* =====================================================
     视频弹窗关闭清理
     ===================================================== */
  function initVideoCleanup() {
    const dialog = $("#videoDialog");
    const player = $("#videoContent");
    const placeholder = $("#videoPlaceholder");
    const originalLink = $("#videoOriginalLink");
    if (!dialog || !player || !placeholder) return;
    dialog.addEventListener("close", () => {
      const media = $("video", player);
      if (media) media.pause();
      player.innerHTML = "";
      player.hidden = true;
      placeholder.hidden = false;
      if (originalLink) originalLink.hidden = true;
    });
  }

  function init() {
    initOpening();
    initBasics();
    initMobileMenu();
    initDialogs();
    initMap();
    initCharacters();
    initGallery();
    initVideoCleanup();
    initMusic();
    initDownloads();
    initGuideAndTeam();
    initShare();
  }

  init();
})();
