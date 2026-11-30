(() => {
  "use strict";

  const CROPS = {
    redbean: {
      id: "redbean",
      name: "红豆",
      icon: "bean",
      place: "红豆田",
      seedPrice: 10,
      growMs: 22000,
      yield: 4,
      sale: 5,
      color: "#bb503a"
    },
    coix: {
      id: "coix",
      name: "薏米",
      icon: "grain",
      place: "薏米梯田",
      seedPrice: 12,
      growMs: 26000,
      yield: 4,
      sale: 5,
      color: "#c3a45c"
    },
    mung: {
      id: "mung",
      name: "绿豆",
      icon: "mung",
      place: "绿豆田",
      seedPrice: 8,
      growMs: 20000,
      yield: 4,
      sale: 4,
      color: "#79924c"
    },
    pear: {
      id: "pear",
      name: "雪梨",
      icon: "pear",
      place: "雪梨园",
      seedPrice: 15,
      growMs: 30000,
      yield: 4,
      sale: 6,
      color: "#d6b846"
    },
    flower: {
      id: "flower",
      name: "金银花",
      icon: "flower",
      place: "金银花田",
      seedPrice: 18,
      growMs: 36000,
      yield: 3,
      sale: 8,
      color: "#d4c77a"
    },
    date: {
      id: "date",
      name: "红枣",
      icon: "date",
      place: "红枣园",
      seedPrice: 16,
      growMs: 30000,
      yield: 4,
      sale: 6,
      color: "#9f4632"
    },
    goji: {
      id: "goji",
      name: "枸杞",
      icon: "goji",
      place: "枸杞坡",
      seedPrice: 18,
      growMs: 36000,
      yield: 3,
      sale: 7,
      color: "#c34a36"
    }
  };

  const MAPS = [
    {
      id: "redbean",
      crop: "redbean",
      name: "红豆田",
      location: "东北黑土",
      cost: 120,
      bonus: "原生作物收获 +1",
      scene: "maps/land-empty.png",
      preview: "maps/story/redbean-stage-3.jpg",
      sceneNote: "黑土地一条条铺开，点一块田选择这格要做的农活。",
      soil: ["#8c5440", "#6e3e2f"]
    },
    {
      id: "coix",
      crop: "coix",
      name: "薏米梯田",
      location: "贵州山间",
      cost: 120,
      bonus: "原生作物产量更稳",
      scene: "maps/land-empty.png",
      preview: "maps/story/coix-stage-3.jpg",
      sceneNote: "梯田顺着山势展开，点九块田照料这一茬薏米。",
      soil: ["#b88d59", "#967146"]
    },
    {
      id: "mung",
      crop: "mung",
      name: "绿豆田",
      location: "华北夏日",
      cost: 110,
      bonus: "原生作物收获 +1",
      scene: "maps/land-empty.png",
      preview: "maps/story/mung-stage-3.jpg",
      sceneNote: "夏日的豆田正旺，九块地都可以点选照料。",
      soil: ["#87503a", "#663b2d"]
    },
    {
      id: "pear",
      crop: "pear",
      name: "雪梨园",
      location: "河北梨园",
      cost: 140,
      bonus: "原生作物成熟更稳",
      scene: "maps/land-empty.png",
      preview: "maps/story/pear-stage-3.jpg",
      sceneNote: "果园里的九棵树挨着田埂，点中土地就能动手。",
      soil: ["#c19a5f", "#9a7849"]
    },
    {
      id: "flower",
      crop: "flower",
      name: "金银花田",
      location: "河南花田",
      cost: 160,
      bonus: "原生作物收获 +1",
      scene: "maps/land-empty.png",
      preview: "maps/story/flower-stage-3.jpg",
      sceneNote: "花田伴着村舍铺开，九块地就在眼前。",
      soil: ["#c9a86a", "#a48654"]
    },
    {
      id: "date",
      crop: "date",
      name: "红枣园",
      location: "西北果园",
      cost: 140,
      bonus: "原生作物成熟更稳",
      scene: "maps/land-empty.png",
      preview: "maps/story/date-stage-3.jpg",
      sceneNote: "西北果园日照充足，点果树下的土地就能照料。",
      soil: ["#ad774b", "#875d39"]
    },
    {
      id: "goji",
      crop: "goji",
      name: "枸杞坡",
      location: "宁夏河滩",
      cost: 160,
      bonus: "原生作物收获 +1",
      scene: "maps/land-empty.png",
      preview: "maps/story/goji-stage-3.jpg",
      sceneNote: "河滩边的枸杞坡已经开好九块田，点地选择照料。",
      soil: ["#a55d42", "#7d4434"]
    }
  ];

  const MAP_PIN_POSITIONS = [
    { x: 17, y: 54, tilt: -2 },
    { x: 67, y: 166, tilt: 2 },
    { x: 16, y: 287, tilt: -1 },
    { x: 66, y: 403, tilt: 2 },
    { x: 16, y: 519, tilt: -2 },
    { x: 65, y: 632, tilt: 1 },
    { x: 31, y: 750, tilt: -1 }
  ];

  const PRODUCTS = [
    {
      id: "redbean",
      name: "红豆薏米水",
      shortName: "红豆薏米",
      bottle: "assets/images/drink-red-bean.png",
      code: "RB",
      accent: "#b84a35",
      requirements: { redbean: 3, coix: 2 },
      copy: "豆香慢慢煮开，这一杯刚好自在。"
    },
    {
      id: "mung",
      name: "清爽绿豆水",
      shortName: "清爽绿豆",
      bottle: "assets/images/drink-mung-bean.png",
      code: "MG",
      accent: "#799a4c",
      requirements: { mung: 4 },
      copy: "一把清爽绿豆，煮成清亮的一杯。"
    },
    {
      id: "pear",
      name: "金银花雪梨水",
      shortName: "金银花雪梨",
      bottle: "assets/images/drink-pear-flower.png",
      code: "PF",
      accent: "#c59d38",
      requirements: { pear: 2, flower: 3 },
      copy: "梨香和花香，慢慢在壶里遇见。"
    },
    {
      id: "date",
      name: "红枣枸杞水",
      shortName: "红枣枸杞",
      bottle: "assets/images/drink-date-goji.png",
      code: "DG",
      accent: "#a44632",
      requirements: { date: 3, goji: 3 },
      copy: "枣香沉下来，枸杞染出一抹暖色。"
    }
  ];

  const ROUTES = [
    {
      id: "redbean",
      productId: "redbean",
      primary: "redbean",
      partner: "coix",
      title: "红豆",
      copy: "先种一株红豆，再收一把薏米。",
      seeds: ["红豆", "薏米"]
    },
    {
      id: "mung",
      productId: "mung",
      primary: "mung",
      partner: null,
      title: "绿豆",
      copy: "一株清爽绿豆，就能煮出第一杯。",
      seeds: ["绿豆"]
    },
    {
      id: "pear",
      productId: "pear",
      primary: "pear",
      partner: "flower",
      title: "雪梨",
      copy: "让雪梨和金银花在同一块田里相遇。",
      seeds: ["雪梨", "金银花"]
    },
    {
      id: "date",
      productId: "date",
      primary: "date",
      partner: "goji",
      title: "红枣",
      copy: "收下红枣与枸杞，煮一瓶暖色好水。",
      seeds: ["红枣", "枸杞"]
    }
  ];

  const SCREEN_IDS = {
    start: "screen-start",
    farm: "screen-farm",
    brew: "screen-brew",
    result: "screen-result"
  };

  const STORAGE_KEY = "hzzy-slow-garden-v3";
  const LEGACY_KEY = "hzzy-tea-shop-v1";
  const PLOTS_PER_MAP = 9;
  const STARTER_PLOTS = 1;
  const game = document.querySelector("#game");
  const farmGrid = document.querySelector("#farm-grid");
  const farmScene = document.querySelector("#farm-scene");
  const farmBoard = document.querySelector("#farm-board");
  const plotActionSheet = document.querySelector("#plot-action-sheet");
  const activeMapName = document.querySelector("#active-map-name");
  const mapSceneKicker = document.querySelector("#map-scene-kicker");
  const mapSceneNote = document.querySelector("#map-scene-note");
  const dayLabel = document.querySelector("#day-label");
  const coinCount = document.querySelector("#coin-count");
  const waterCount = document.querySelector("#water-count");
  const seedCount = document.querySelector("#seed-count");
  const stampCount = document.querySelector("#stamp-count");
  const selectedSeedName = document.querySelector("#selected-seed-name");
  const selectedSeedIcon = document.querySelector("#selected-seed-icon");
  const growingCount = document.querySelector("#growing-count");
  const recipeTeaser = document.querySelector("#recipe-teaser");
  const brewHold = document.querySelector("#brew-hold");
  const brewScore = document.querySelector("#brew-score");
  const brewInstruction = document.querySelector("#brew-instruction");
  const brewHint = document.querySelector("#brew-hint");
  const heatFill = document.querySelector("#heat-fill");
  const heatThumbs = document.querySelector("#heat-thumbs");
  const brewTiming = document.querySelector("#brew-timing");
  const brewTimingProgress = document.querySelector("#brew-timing-progress");
  const brewSteam = document.querySelector("#brew-steam");
  const ingredientRain = document.querySelector("#ingredient-rain");
  const kettleWrap = document.querySelector("#kettle-wrap");
  const fire = document.querySelector("#fire");
  const modal = document.querySelector("#modal");
  const modalTitle = document.querySelector("#modal-title");
  const modalKicker = document.querySelector("#modal-kicker");
  const modalContent = document.querySelector("#modal-content");
  const toastEl = document.querySelector("#toast");
  const resultTitle = document.querySelector("#result-title");
  const resultGrade = document.querySelector("#result-grade");
  const resultDrink = document.querySelector("#result-drink");
  const resultName = document.querySelector("#result-name");
  const resultCopy = document.querySelector("#result-copy");
  const resultScore = document.querySelector("#result-score");
  const ingredientTrace = document.querySelector("#ingredient-trace");
  const resultCollect = document.querySelector("#result-collect");
  const voucherCode = document.querySelector("#voucher-code");

  let save = loadSave();
  let currentScreen = "start";
  let modalReturnFocus = null;
  let toastTimer = 0;
  let farmTicker = 0;
  let pendingPlotId = null;
  let selectedPlotId = null;
  let invitePlotRef = null;
  let brewFrame = 0;
  let timingFrame = 0;
  let brewHolding = false;
  let brewLocked = false;
  let brewStartTime = 0;
  let brew = null;
  let result = null;
  let audioContext = null;
  let currentShopTab = "buy";

  function emptyCounts() {
    return Object.fromEntries(Object.keys(CROPS).map((id) => [id, 0]));
  }

  function createMapPlots(mapId, unlockedCount = STARTER_PLOTS) {
    return Array.from({ length: PLOTS_PER_MAP }, (_, index) => ({
      id: index,
      mapId,
      unlocked: index < unlockedCount,
      cropId: null,
      stage: 0,
      careDone: false,
      waterCount: 0,
      friendWaterCount: 0,
      fertilized: false,
      soilStage: 1,
      wet: false
    }));
  }

  function defaultSave() {
    return {
      version: 4,
      route: null,
      selectedSeedId: null,
      activeMapId: null,
      unlockedMaps: [],
      mapPlots: {},
      activeProductId: PRODUCTS[0].id,
      coins: 30,
      water: 3,
      fertilizers: 1,
      autoFertilize: false,
      seeds: emptyCounts(),
      inventory: emptyCounts(),
      earned: {},
      best: {},
      codes: {},
      sound: false,
      lastCheckIn: "",
      checkInCount: 0,
      gameDay: 1,
      lastRealDay: localDateKey()
    };
  }

  function loadSave() {
    const base = defaultSave();
    try {
      const rawCurrent = localStorage.getItem(STORAGE_KEY);
      const rawLegacy = localStorage.getItem(LEGACY_KEY);
      const parsed = rawCurrent ? JSON.parse(rawCurrent) : rawLegacy ? JSON.parse(rawLegacy) : null;
      if (!parsed) return base;

      const merged = {
        ...base,
        ...parsed,
        unlockedMaps: Array.isArray(parsed.unlockedMaps) ? parsed.unlockedMaps.filter((id) => MAPS.some((map) => map.id === id)) : [],
        mapPlots: {},
        seeds: { ...base.seeds, ...(parsed.seeds || {}) },
        inventory: { ...base.inventory, ...(parsed.inventory || {}) },
        earned: parsed.earned && typeof parsed.earned === "object" ? parsed.earned : {},
        best: parsed.best && typeof parsed.best === "object" ? parsed.best : {},
        codes: parsed.codes && typeof parsed.codes === "object" ? parsed.codes : {},
        sound: Boolean(parsed.sound)
      };

      const incomingMapPlots = parsed.mapPlots && typeof parsed.mapPlots === "object" ? parsed.mapPlots : null;
      if (incomingMapPlots) {
        MAPS.forEach((map) => {
          const list = incomingMapPlots[map.id];
          if (!Array.isArray(list)) return;
          merged.mapPlots[map.id] = createMapPlots(map.id).map((plot, index) => {
            const incoming = list[index];
            if (!incoming) return plot;
            return {
              ...plot,
              ...incoming,
              id: index,
              mapId: map.id,
              unlocked: Boolean(incoming.unlocked),
              stage: Number(incoming.stage || (incoming.cropId ? 1 : 0)),
              careDone: Boolean(incoming.careDone),
              fertilized: Boolean(incoming.fertilized),
              wet: Boolean(incoming.wet || incoming.soilStage === 3),
              soilStage: Number(incoming.soilStage || (incoming.cropId ? 2 : 1))
            };
          });
        });
      } else if (Array.isArray(parsed.plots) && parsed.plots.length) {
        const route = ROUTES.find((item) => item.id === parsed.route);
        const activeId = MAPS.some((map) => map.id === parsed.activeMapId)
          ? parsed.activeMapId
          : route?.primary || parsed.plots.find((plot) => plot.unlocked && MAPS.some((map) => map.id === plot.mapId))?.mapId || null;
        const cursors = {};
        parsed.plots.forEach((incoming) => {
          const sourceMapId = incoming.mapId === "starter" ? activeId : incoming.mapId;
          if (!MAPS.some((map) => map.id === sourceMapId)) return;
          if (!merged.mapPlots[sourceMapId]) merged.mapPlots[sourceMapId] = createMapPlots(sourceMapId);
          const targetIndex = cursors[sourceMapId] || 0;
          const target = merged.mapPlots[sourceMapId][targetIndex];
          cursors[sourceMapId] = targetIndex + 1;
          if (!target) return;
          Object.assign(target, { ...incoming, id: targetIndex, mapId: sourceMapId, unlocked: true });
        });
        const ownedFromPlots = Object.keys(merged.mapPlots)
          .filter((mapId) => merged.mapPlots[mapId].some((plot) => plot.unlocked));
        merged.unlockedMaps = [...new Set([...merged.unlockedMaps, ...ownedFromPlots, ...(activeId ? [activeId] : [])])];
      }

      const mapIdsWithPlots = Object.keys(merged.mapPlots).filter((id) => MAPS.some((map) => map.id === id));
      if (!merged.unlockedMaps.length && mapIdsWithPlots.length) merged.unlockedMaps = mapIdsWithPlots;
      if (merged.route && !merged.unlockedMaps.length) {
        const route = ROUTES.find((item) => item.id === merged.route);
        if (route) merged.unlockedMaps = [route.primary];
      }
      if (!MAPS.some((map) => map.id === merged.activeMapId) || !merged.unlockedMaps.includes(merged.activeMapId)) {
        merged.activeMapId = merged.unlockedMaps[0] || null;
      }
      merged.unlockedMaps.forEach((mapId) => {
        if (!merged.mapPlots[mapId]) merged.mapPlots[mapId] = createMapPlots(mapId);
      });
      if (Array.isArray(merged.unlockedMaps)) {
        merged.unlockedMaps = [...new Set(merged.unlockedMaps)];
      }
      return merged;
    } catch {
      return base;
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
      // The current session remains playable without storage.
    }
  }

  function getProduct(id) {
    return PRODUCTS.find((product) => product.id === id) || PRODUCTS[0];
  }

  function getMap(id) {
    return MAPS.find((map) => map.id === id) || null;
  }

  function isMapUnlocked(mapId) {
    return save.unlockedMaps.includes(mapId);
  }

  function getMapPlots(mapId = save.activeMapId) {
    if (!mapId || !isMapUnlocked(mapId)) return [];
    if (!save.mapPlots[mapId]) save.mapPlots[mapId] = createMapPlots(mapId);
    return save.mapPlots[mapId];
  }

  function getAllPlots() {
    return save.unlockedMaps.flatMap((mapId) => getMapPlots(mapId));
  }

  function getPlot(index) {
    return getMapPlots()[Number(index)] || null;
  }

  function getLandCost(index) {
    return 30 + Math.max(0, Number(index) - STARTER_PLOTS) * 15;
  }

  function iconMarkup(icon, className = "") {
    return `<svg class="${className}" aria-hidden="true"><use href="#icon-${icon}"></use></svg>`;
  }

  function getStatus(plot) {
    if (!plot?.unlocked) return "locked";
    if (!plot.cropId) return "empty";
    return plot.stage >= 5 ? "ready" : "growing";
  }

  function animatePlot(index, className, label = "") {
    window.requestAnimationFrame(() => {
      const card = farmGrid.querySelector(`[data-plot-index="${Number(index)}"]`);
      if (!card) return;
      card.classList.add(className);
      if (label) {
        const fx = document.createElement("span");
        fx.className = "plot-fx";
        fx.textContent = label;
        card.appendChild(fx);
      }
      window.setTimeout(() => card.classList.remove(className), 650);
    });
  }

  function showScreen(name) {
    const target = document.getElementById(SCREEN_IDS[name]);
    if (!target) return;
    document.querySelectorAll(".screen.is-active").forEach((screen) => screen.classList.remove("is-active"));
    target.classList.add("is-active");
    currentScreen = name;
    if (name === "farm") {
      syncCalendarDay();
      renderFarm();
      document.querySelector(".farm-scroll")?.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function enterGame() {
    ensureAudio();
    if (save.route) {
      showScreen("farm");
      return;
    }
    openSeedRoutes();
  }

  function openSeedRoutes() {
    modalKicker.textContent = "好自在 · 真材实料慢养园";
    modalTitle.textContent = "选一包种子";
    modalContent.innerHTML = `
      <p class="seed-modal-intro">自选一条中式养生水路线。辅助原料种子会随第一包种下，第一瓶至少需要五天慢养。</p>
      <div class="seed-route-grid">
        ${ROUTES.map((route) => {
          const product = getProduct(route.productId);
          return `
            <button class="seed-route-card" type="button" data-action="choose-route" data-route-id="${route.id}">
              <img class="seed-route-card__bottle" src="${product.bottle}" alt="${product.name}">
              <h3>${route.title}</h3>
              <p>${route.copy}</p>
              <span class="seed-route-card__seeds">
                <span>${iconMarkup(CROPS[route.primary].icon)}${CROPS[route.primary].name} ×1</span>
                ${route.partner ? `<span>${iconMarkup(CROPS[route.partner].icon)}${CROPS[route.partner].name} ×1</span>` : ""}
              </span>
            </button>
          `;
        }).join("")}
      </div>
      <p class="modal-note">一包种子从一块田开始。每天照顾土地，第五天才能收获；多余原料可以卖出，再开垦新的产地。</p>
    `;
    openModal();
  }

  function chooseRoute(routeId) {
    const route = ROUTES.find((item) => item.id === routeId);
    if (!route || save.route) return;
    save.route = route.id;
    save.selectedSeedId = route.primary;
    save.activeMapId = route.primary;
    save.activeProductId = route.productId;
    save.seeds[route.primary] = (save.seeds[route.primary] || 0) + 1;
    if (route.partner) save.seeds[route.partner] = (save.seeds[route.partner] || 0) + 1;
    save.unlockedMaps = [route.primary];
    save.mapPlots = { [route.primary]: createMapPlots(route.primary) };
    selectedPlotId = null;
    save.gameDay = 1;
    save.lastRealDay = localDateKey();
    persist();
    closeModal();
    renderFarm();
    showScreen("farm");
    playSound("done");
  }

  function renderFarm() {
    coinCount.textContent = String(save.coins);
    waterCount.textContent = String(save.water);
    stampCount.textContent = String(getEarnedCount());
    const seed = save.selectedSeedId ? CROPS[save.selectedSeedId] : null;
    selectedSeedName.textContent = seed ? seed.name : "选种子";
    seedCount.textContent = seed ? String(save.seeds[seed.id] || 0) : "0";
    selectedSeedIcon.innerHTML = seed ? iconMarkup(seed.icon) : iconMarkup("seed");
    const activeMap = getMap(save.activeMapId);
    activeMapName.textContent = activeMap ? activeMap.name : "自选试验田";
    dayLabel.textContent = `第 ${save.gameDay} 天`;
    farmScene.className = "field-world__scene";
    farmScene.style.backgroundImage = "";
    farmBoard.dataset.map = activeMap?.id || "redbean";
    farmBoard.dataset.selectedPlot = selectedPlotId === null ? "" : String(selectedPlotId);
    if (selectedPlotId !== null && !getPlot(selectedPlotId)) selectedPlotId = null;
    if (activeMap) {
      farmScene.style.backgroundImage = `url("assets/images/${activeMap.scene}")`;
      farmBoard.style.setProperty("--field-soil-light", activeMap.soil[0]);
      farmBoard.style.setProperty("--field-soil-dark", activeMap.soil[1]);
      farmBoard.style.setProperty("--field-accent", CROPS[activeMap.crop].color);
      mapSceneKicker.textContent = `${activeMap.location} · ${CROPS[activeMap.crop].name}产区`;
      mapSceneNote.textContent = "点一块田，选择播种、浇水或施肥。每次操作都会直接作用在这格土地上。";
    } else {
      farmScene.style.backgroundImage = `url("assets/images/maps/land-empty.png")`;
      farmBoard.style.setProperty("--field-soil-light", "#8c5440");
      farmBoard.style.setProperty("--field-soil-dark", "#6e3e2f");
      farmBoard.style.setProperty("--field-accent", CROPS.redbean.color);
      mapSceneKicker.textContent = "MY NATIVE FIELD";
      mapSceneNote.textContent = "点一块田，选择播种、浇水或施肥。每次操作都会直接作用在这格土地上。";
    }
    const growing = getAllPlots().filter((plot) => ["growing", "ready"].includes(getStatus(plot))).length;
    growingCount.textContent = `${growing} 株成长中`;
    farmGrid.innerHTML = getMapPlots().map(renderPlot).join("");
    renderPlotActions();
    renderRecipeTeaser();
    updateSoundButtons();
  }

  function renderPlotActions() {
    if (selectedPlotId === null) {
      plotActionSheet.hidden = true;
      plotActionSheet.innerHTML = "";
      return;
    }

    const plot = getPlot(selectedPlotId);
    if (!plot) {
      selectedPlotId = null;
      plotActionSheet.hidden = true;
      plotActionSheet.innerHTML = "";
      return;
    }

    const status = getStatus(plot);
    const crop = plot.cropId ? CROPS[plot.cropId] : null;
    const seed = save.selectedSeedId ? CROPS[save.selectedSeedId] : null;
    const seedStock = seed ? save.seeds[seed.id] || 0 : 0;
    const cropStage = plot.cropId ? (plot.stage <= 2 ? "种子苗" : plot.stage >= 5 ? "已成熟" : "生长中") : null;
    const selectedSeedCopy = seed ? `${seed.name} ×${seedStock}` : "先选种子";
    const sowDisabled = status !== "empty";
    const waterDisabled = status !== "growing" || plot.careDone;
    const fertilizerDisabled = !plot.cropId || plot.stage >= 5 || plot.fertilized;

    if (status === "locked") {
      const cost = getLandCost(plot.id);
      plotActionSheet.hidden = false;
      plotActionSheet.innerHTML = `
        <div class="plot-action-sheet__head">
          <div>
            <small>第 ${plot.id + 1} 格 · 荒地</small>
            <strong>先把这块土地开垦出来</strong>
          </div>
          <button class="plot-action-sheet__close" type="button" data-action="close-plot-actions" aria-label="关闭土地操作">×</button>
        </div>
        <button class="plot-action-sheet__unlock" type="button" data-action="open-land-actions" data-plot-index="${plot.id}">
          ${iconMarkup("lock")}
          <span><b>开垦土地</b><small>${iconMarkup("coin")} ${cost} 金币</small></span>
        </button>
      `;
      return;
    }

    plotActionSheet.hidden = false;
    plotActionSheet.innerHTML = `
      <div class="plot-action-sheet__grip" aria-hidden="true"></div>
      <div class="plot-action-sheet__head">
        <div>
          <small>${crop ? `${crop.name} · 第 ${plot.stage}/5 天` : `第 ${plot.id + 1} 格 · 空闲土地`}</small>
          <strong>${crop ? `${cropStage}，要做什么？` : "这块田要做什么？"}</strong>
        </div>
        <button class="plot-action-sheet__close" type="button" data-action="close-plot-actions" aria-label="关闭土地操作">×</button>
      </div>
      <div class="plot-action-grid">
        <button class="plot-action-card plot-action-card--sow" type="button"
          data-action="plot-sow" ${sowDisabled ? "disabled" : ""}>
          <span class="plot-action-card__icon">${iconMarkup("seed")}</span>
          <span class="plot-action-card__copy">
            <b>播种</b>
            <small>${sowDisabled ? (crop ? "已经种下" : "不可操作") : selectedSeedCopy}</small>
          </span>
        </button>
        <button class="plot-action-card plot-action-card--water" type="button"
          data-action="plot-water" ${waterDisabled ? "disabled" : ""}>
          <span class="plot-action-card__icon">${iconMarkup("water")}</span>
          <span class="plot-action-card__copy">
            <b>浇水</b>
            <small>${waterDisabled ? (!plot.cropId ? "先播种" : plot.stage >= 5 ? "已经成熟" : "今天已浇") : `清水 ×${save.water}`}</small>
          </span>
        </button>
        <button class="plot-action-card plot-action-card--fertilize" type="button"
          data-action="plot-fertilize" ${fertilizerDisabled ? "disabled" : ""}>
          <span class="plot-action-card__icon">${iconMarkup("fertilizer")}</span>
          <span class="plot-action-card__copy">
            <b>施肥</b>
            <small>${fertilizerDisabled ? (!plot.cropId ? "先播种" : plot.stage >= 5 ? "已经成熟" : "已经施过") : `肥料 ×${save.fertilizers}`}</small>
          </span>
        </button>
      </div>
      ${status === "ready" ? `
        <button class="plot-action-sheet__harvest" type="button" data-action="plot-harvest">
          ${iconMarkup("leaf")}
          <span><b>收获${crop.name}</b><small>收下这格真材实料</small></span>
          ${iconMarkup("arrow")}
        </button>
      ` : `
        <p class="plot-action-sheet__hint">${plot.careDone ? "今天已经照料过，进入次日继续生长。" : "浇水或施肥一次，即可推进今天的慢养。"}</p>
      `}
    `;
  }

  function renderPlot(plot) {
    const status = getStatus(plot);
    const map = getMap(plot.mapId);
    const landName = map?.name || "好自在庄园";
    const selected = selectedPlotId === plot.id;
    const selectedClass = selected ? " is-selected" : "";
    if (status === "locked") {
      const landCost = getLandCost(plot.id);
      return `
        <button class="plot-card is-locked${selectedClass}" type="button" data-action="plot" data-plot-index="${plot.id}"
          data-state="locked" data-soil-stage="1" aria-pressed="${selected}"
          aria-label="${landName}第 ${plot.id + 1} 块土地尚未开垦，开垦需要 ${landCost} 金币">
          <span class="plot-topline"><span>待开垦</span></span>
          <span class="plot-center"><span class="plot-lock">${iconMarkup("lock")}</span></span>
          <span class="plot-action-label">${iconMarkup("coin")} 开垦</span>
        </button>
      `;
    }

    if (status === "empty") {
      const seed = save.selectedSeedId ? CROPS[save.selectedSeedId] : null;
      return `
        <button class="plot-card is-empty${selectedClass}" type="button" data-action="plot" data-plot-index="${plot.id}"
          data-state="empty" data-soil-stage="1" aria-pressed="${selected}"
          aria-label="${landName}为空地，${seed ? `点击种下${seed.name}` : "点击选择种子"}">
          <span class="plot-topline"><span>可种</span></span>
          <span class="plot-center"><span class="plot-empty-plus" aria-hidden="true">＋</span></span>
          <span class="plot-action-label">${iconMarkup("seed")} ${seed ? `种下${seed.name}` : "选择种子"}</span>
        </button>
      `;
    }

    const crop = CROPS[plot.cropId];
    if (status === "growing") {
      const visualStage = plot.stage === 1 ? 1 : 2;
      const stageName = visualStage === 1 ? "种子苗" : "生长中";
      const progress = Math.min(100, Math.max(0, (((plot.stage - 1) + (plot.careDone ? 0.7 : 0)) / 4) * 100));
      return `
        <button class="plot-card is-growing stage-${visualStage}${selectedClass}${plot.fertilized ? " is-fertilized" : ""}${plot.careDone ? " is-watered" : ""}"
          type="button" data-action="plot" data-plot-index="${plot.id}" data-state="growing"
          data-soil-stage="${plot.soilStage}" style="--progress:${progress}%" aria-pressed="${selected}"
          aria-label="${landName}的${crop.name}处于${stageName}，第${plot.stage}天，${plot.careDone ? "今天已经照料" : "点击浇水"}">
          <span class="plot-topline"><span>第 ${plot.stage} 天</span></span>
          <span class="plot-center"><span class="growing-plot-pulse">${iconMarkup(crop.icon)}</span></span>
          <span class="plot-progress" aria-hidden="true"><i></i></span>
          <span class="plot-action-label">${plot.careDone ? "已照料" : "浇水"}</span>
        </button>
      `;
    }

    return `
      <button class="plot-card is-ready${selectedClass}${plot.fertilized ? " is-fertilized" : ""}" type="button" data-action="plot" data-plot-index="${plot.id}"
        data-state="ready" data-soil-stage="${plot.soilStage}" aria-pressed="${selected}"
        aria-label="${landName}的${crop.name}已经成熟，点击收获">
        <span class="plot-topline"><span>成熟</span></span>
        <span class="plot-center"><span class="growing-plot-pulse">${iconMarkup(crop.icon)}</span></span>
        <span class="plot-action-label">${iconMarkup("leaf")} 收获</span>
      </button>
    `;
  }

  function renderKettleTile() {
    const ready = PRODUCTS.find((product) => canBrew(product));
    return `
      <button class="farm-kettle" type="button" data-action="open-cookbook"
        aria-label="${ready ? `${ready.name}原料齐了，打开配方页` : "打开中式养生水配方页"}">
        ${iconMarkup("pot")}
        <strong>慢煮灶</strong>
        <small>${ready ? "原料齐了" : "真材实料再开火"}</small>
      </button>
    `;
  }

  function renderRecipeTeaser() {
    const product = getProduct(save.activeProductId);
    const progress = recipeProgress(product);
    const missing = missingIngredients(product);
    const missingCopy = missing.length
      ? missing.map((item) => `${CROPS[item.crop].name}×${item.amount}`).join(" · ")
      : "原料齐了，可以慢煮";
    recipeTeaser.innerHTML = `
      <button class="field-recipe__button" type="button" data-action="open-cookbook"
        aria-label="${missing.length ? `${product.name}还缺${missingCopy}，打开配方` : `${product.name}原料齐了，去慢煮`}">
        <img src="${product.bottle}" alt="">
        <span class="field-recipe__copy">
          <small>下一瓶 · ${product.shortName}</small>
          <strong>${missing.length ? missingCopy : "原料齐了，可以慢煮"}</strong>
        </span>
        <span class="field-recipe__progress">
          <b>${Math.round(progress * 100)}%</b>
          <i aria-hidden="true"><em style="width:${Math.round(progress * 100)}%"></em></i>
        </span>
        ${iconMarkup("arrow")}
      </button>
    `;
  }

  function recipeProgress(product) {
    const entries = Object.entries(product.requirements);
    const needed = entries.reduce((sum, [, amount]) => sum + amount, 0);
    const current = entries.reduce((sum, [crop, amount]) => sum + Math.min(amount, save.inventory[crop] || 0), 0);
    return needed ? current / needed : 0;
  }

  function missingIngredients(product) {
    return Object.entries(product.requirements)
      .map(([crop, amount]) => ({ crop, amount: Math.max(0, amount - (save.inventory[crop] || 0)) }))
      .filter((item) => item.amount > 0);
  }

  function canBrew(product) {
    return missingIngredients(product).length === 0;
  }

  function handlePlot(index) {
    const plot = getPlot(index);
    if (!plot) return;
    selectedPlotId = plot.id;
    renderFarm();
    window.requestAnimationFrame(() => {
      plotActionSheet.querySelector(".plot-action-card:not(:disabled), .plot-action-sheet__unlock")?.focus({ preventScroll: true });
    });
    playSound("pick");
    vibrate(6);
  }

  function sowSelectedPlot() {
    const plot = getPlot(selectedPlotId);
    if (!plot || getStatus(plot) !== "empty") return;
    const seed = save.selectedSeedId ? CROPS[save.selectedSeedId] : null;
    if (!seed || (save.seeds[seed.id] || 0) < 1) {
      showToast(seed ? `${seed.name}种子用完了，去商铺补一包` : "先选一包种子再播种");
      openSeedBag();
      return;
    }
    plantPlot(plot);
  }

  function waterSelectedPlot() {
    const plot = getPlot(selectedPlotId);
    if (plot) waterPlot(plot);
  }

  function fertilizeSelectedPlot() {
    const plot = getPlot(selectedPlotId);
    if (!plot) return;
    const status = getStatus(plot);
    if (status !== "growing" && status !== "ready") return;
    if (plot.fertilized) {
      showToast("这株作物已经施过肥了");
      return;
    }
    if (save.fertilizers <= 0) {
      showToast("肥料用完了，去商铺补一份");
      return;
    }
    save.fertilizers -= 1;
    plot.fertilized = true;
    plot.careDone = true;
    plot.soilStage = 3;
    plot.wet = true;
    persist();
    renderFarm();
    animatePlot(plot.id, "is-fertilizing", "施肥 +1");
    showToast(`第 ${save.gameDay} 天施肥完成，收获时多一份真材实料`);
    playSound("pick");
    vibrate(12);
  }

  function harvestSelectedPlot() {
    const plot = getPlot(selectedPlotId);
    if (plot && getStatus(plot) === "ready") harvestPlot(plot);
  }

  function openLandCultivation(index) {
    const plot = getPlot(index);
    if (!plot || plot.unlocked) return;
    const map = getMap(plot.mapId);
    const cost = getLandCost(plot.id);
    modalKicker.textContent = `${map?.name || "好自在庄园"} · 九宫格第 ${plot.id + 1} 块`;
    modalTitle.textContent = "开垦这一块田";
    modalContent.innerHTML = `
      <div class="land-unlock-card">
        <span class="land-unlock-card__plot" aria-hidden="true"><i></i><i></i><i></i></span>
        <div>
          <strong>把荒地从 ${getMapPlotStats(save.activeMapId).open}/9 扩到 ${getMapPlotStats(save.activeMapId).open + 1}/9</strong>
          <p>开垦后这块地可以立刻播种。每张地图最多九块田，九块田各自独立生长。</p>
        </div>
      </div>
      <div class="land-unlock-balance">
        <span>${iconMarkup("coin")} 当前 ${save.coins} 金币</span>
        <strong>开垦价 ${cost} 金币</strong>
      </div>
      <button class="button button--primary" type="button" data-action="cultivate-plot" data-plot-index="${plot.id}" ${save.coins < cost ? "disabled" : ""}>
        ${save.coins < cost ? `还差 ${cost - save.coins} 金币` : `开垦第 ${plot.id + 1} 块田`}
        ${save.coins >= cost ? iconMarkup("arrow") : ""}
      </button>
      <p class="modal-note">不够金币时，可以签到、卖出多余原料，或先照料现有田地。</p>
    `;
    openModal();
  }

  function cultivateLand(index) {
    const plot = getPlot(index);
    if (!plot || plot.unlocked) return;
    const cost = getLandCost(plot.id);
    if (save.coins < cost) {
      showToast(`还差 ${cost - save.coins} 枚金币才能开垦`);
      return;
    }
    save.coins -= cost;
    plot.unlocked = true;
    persist();
    closeModal();
    renderFarm();
    animatePlot(plot.id, "is-cultivating", "开垦完成");
    showToast(`第 ${plot.id + 1} 块田开垦好了，可以播种了`);
    playSound("done");
    vibrate(16);
  }

  function plantPlot(plot) {
    const crop = CROPS[save.selectedSeedId];
    if (!crop || (save.seeds[crop.id] || 0) < 1) return;
    save.seeds[crop.id] -= 1;
    plot.cropId = crop.id;
    plot.stage = 1;
    plot.careDone = false;
    plot.waterCount = 0;
    plot.friendWaterCount = 0;
    plot.fertilized = false;
    plot.soilStage = 2;
    plot.wet = false;
    persist();
    renderFarm();
    animatePlot(plot.id, "is-planting", "种下");
    showToast(`第 1 天：${crop.name}已经种下，记得浇水照料`);
    playSound("pick");
  }

  function waterPlot(plot) {
    const status = getStatus(plot);
    if (status !== "growing") return;
    if (plot.careDone) {
      showToast("今天已经照料好了，进入次日再来看它");
      return;
    }
    if (save.water <= 0) {
      showToast("清水用完了，签到或去商铺补水");
      return;
    }
    save.water -= 1;
    plot.waterCount += 1;
    plot.careDone = true;
    plot.soilStage = 3;
    plot.wet = true;
    persist();
    renderFarm();
    animatePlot(plot.id, "is-watering", "浇水 +1");
    showToast(`第 ${save.gameDay} 天照料完成，等明天继续慢养`);
    playSound("pick");
    vibrate(10);
  }

  function harvestPlot(plot) {
    const crop = CROPS[plot.cropId];
    const map = getMap(plot.mapId);
    const nativeYield = map?.crop === crop.id && ["redbean", "mung", "flower", "goji"].includes(map.id) ? 1 : 0;
    const friendYield = plot.friendWaterCount > 0 ? 1 : 0;
    const amount = crop.yield + nativeYield + friendYield + (plot.fertilized ? 1 : 0);
    save.inventory[crop.id] = (save.inventory[crop.id] || 0) + amount;
    plot.cropId = null;
    plot.stage = 0;
    plot.careDone = false;
    plot.waterCount = 0;
    plot.friendWaterCount = 0;
    plot.fertilized = false;
    plot.soilStage = 1;
    plot.wet = false;
    persist();
    renderFarm();
    animatePlot(plot.id, "is-harvesting", `收获 +${amount}`);
    showToast(`第 5 天收获${crop.name} ×${amount}，已经放进原料篮`);
    playSound("done");
    vibrate(18);
  }

  function advanceOneDay({ silent = false } = {}) {
    const growingPlots = getAllPlots().filter((plot) => plot.cropId && plot.stage < 5);
    const readyToAdvance = growingPlots.some((plot) => plot.careDone);
    if (!readyToAdvance) {
      if (!silent) showToast("先点今天成长中的土地，浇水照料后再进入下一天");
      return false;
    }
    growingPlots.forEach((plot) => {
      if (plot.careDone && plot.stage < 5) {
        plot.stage = Math.min(5, plot.stage + 1);
        plot.careDone = false;
        plot.soilStage = 2;
        plot.wet = false;
      }
    });
    save.gameDay += 1;
    save.water += 2;
    save.lastRealDay = localDateKey();
    persist();
    if (!silent) {
      renderFarm();
      const readyCount = getAllPlots().filter((plot) => plot.stage >= 5).length;
      showToast(readyCount ? `第 ${save.gameDay} 天：有作物成熟了，水壶补充清水×2` : `进入第 ${save.gameDay} 天，水壶补充清水×2`);
    }
    return true;
  }

  function syncCalendarDay() {
    if (!save.route) return;
    const today = localDateKey();
    if (!save.lastRealDay) {
      save.lastRealDay = today;
      persist();
      return;
    }
    const last = new Date(`${save.lastRealDay}T00:00:00`);
    const now = new Date(`${today}T00:00:00`);
    const days = Math.max(0, Math.min(30, Math.floor((now - last) / 86400000)));
    for (let index = 0; index < days; index += 1) {
      const advanced = advanceOneDay({ silent: true });
      if (!advanced) break;
    }
    save.lastRealDay = today;
    persist();
  }

  function demoNextDay() {
    advanceOneDay();
  }

  function tickFarm() {
    if (currentScreen === "farm") syncCalendarDay();
  }

  function openSeedBag() {
    modalKicker.textContent = "种子袋";
    modalTitle.textContent = "换一种真材实料";
    modalContent.innerHTML = `
      <p class="modal-lead">点一种种子，再点慢养园里的空地，从操作托盘中选择“播种”。</p>
      <div class="shop-list">
        ${Object.values(CROPS).map((crop) => `
          <div class="shop-row">
            ${iconMarkup(crop.icon)}
            <div class="shop-row__copy">
              <strong>${crop.name}</strong>
              <small>${crop.place} · 种子库存 ${save.seeds[crop.id] || 0}</small>
            </div>
            <button class="mini-buy" type="button" data-action="select-seed" data-crop-id="${crop.id}">
              ${save.selectedSeedId === crop.id ? "已选" : "选它"}
            </button>
          </div>
        `).join("")}
      </div>
      <p class="modal-note">没有种子时，也要先有一块能种下真材实料的田。</p>
      <button class="button button--secondary" type="button" data-action="open-shop">去商铺买种子</button>
    `;
    openModal();
  }

  function selectSeed(cropId) {
    if (!CROPS[cropId]) return;
    save.selectedSeedId = cropId;
    persist();
    closeModal();
    renderFarm();
    showToast(`当前种子换成${CROPS[cropId].name}`);
  }

  function getMapPlotStats(mapId) {
    const plots = isMapUnlocked(mapId) ? getMapPlots(mapId) : [];
    return {
      open: plots.filter((plot) => plot.unlocked).length,
      growing: plots.filter((plot) => getStatus(plot) === "growing").length,
      ready: plots.filter((plot) => getStatus(plot) === "ready").length
    };
  }

  function renderMapMiniGrid(mapId) {
    const plots = isMapUnlocked(mapId) ? getMapPlots(mapId) : createMapPlots(mapId, 0);
    return plots.map((plot) => {
      const status = isMapUnlocked(mapId) ? getStatus(plot) : "locked";
      return `<i class="is-${status}"></i>`;
    }).join("");
  }

  function openMaps() {
    modalKicker.textContent = "七块原产地 · 点击直达场景";
    modalTitle.textContent = "今天想去哪块田";
    modalContent.innerHTML = `
      <div class="map-atlas">
        <div class="map-atlas__sky" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="map-atlas__hills" aria-hidden="true"></div>
        <div class="map-atlas__forest" aria-hidden="true"></div>
        <div class="map-atlas__route" aria-hidden="true"></div>
        <div class="map-atlas__title">
          <span>好自在庄园总图</span>
          <strong>点田地木牌，进入原产地庄园</strong>
        </div>
        ${MAPS.map((map, mapIndex) => {
          const crop = CROPS[map.crop];
          const unlocked = isMapUnlocked(map.id);
          const active = save.activeMapId === map.id;
          const stats = getMapPlotStats(map.id);
          const position = MAP_PIN_POSITIONS[mapIndex];
          const preview = map.preview || map.scene;
          const sceneClass = preview.endsWith(".jpg") ? "" : ` is-generated ${preview}`;
          const sceneStyle = preview.endsWith(".jpg") ? `style="background-image:url('assets/images/${preview}')"` : "";
          return `
            <button class="map-pin is-unlocked${active ? " is-active" : ""}" type="button"
              style="--pin-x:${position.x}%;--pin-y:${position.y}px;--pin-tilt:${position.tilt}deg"
              data-action="unlock-map" data-map-id="${map.id}"
              aria-label="${map.name}，进入${map.location}的九块田地">
              <span class="map-pin__scene${sceneClass}" ${sceneStyle} aria-hidden="true">
                <b>0${mapIndex + 1}</b>
              </span>
              <span class="map-pin__crop" aria-hidden="true">${iconMarkup(crop.icon)}</span>
              <span class="map-pin__sign">
                <small>${map.location}</small>
                <strong>${map.name}</strong>
                <em>${active ? "正在这里" : unlocked ? `${stats.open}/9 可操作 · ${stats.growing + stats.ready} 块有事` : "首块田可操作 · 其余可开垦"}</em>
              </span>
            </button>
          `;
        }).join("")}
        <span class="map-atlas__legend">七块原产地 · 点木牌直达场景</span>
      </div>
      <p class="modal-note">每块木牌就是一张独立场景页。进入后点地上的九块田，再选择播种、浇水或施肥。</p>
    `;
    openModal();
  }

  function unlockMap(mapId) {
    const map = getMap(mapId);
    if (!map) return;
    const firstVisit = !isMapUnlocked(mapId);
    if (firstVisit) {
      save.unlockedMaps.push(map.id);
      save.mapPlots[map.id] = createMapPlots(map.id);
      save.seeds[map.crop] = (save.seeds[map.crop] || 0) + 1;
      save.selectedSeedId = map.crop;
    }
    save.activeMapId = map.id;
    pendingPlotId = null;
    selectedPlotId = null;
    persist();
    closeModal();
    renderFarm();
    showToast(firstVisit ? `已到${map.name}，首块田可直接种植并获得${CROPS[map.crop].name}种子×1` : `进入${map.name}`);
    playSound("done");
    if (firstVisit) vibrate(18);
  }

  function openShop(tab = currentShopTab) {
    currentShopTab = tab === "sell" ? "sell" : "buy";
    const product = getProduct(save.activeProductId);
    const requirements = product.requirements;
    const isBuy = currentShopTab === "buy";
    const crops = Object.values(CROPS);
    const surplusValue = getSellableValue();
    const selectedSeed = save.selectedSeedId ? CROPS[save.selectedSeedId] : null;
    const seedCards = crops.map((crop) => {
      const stock = save.seeds[crop.id] || 0;
      const selected = save.selectedSeedId === crop.id;
      const affordable = save.coins >= crop.seedPrice;
      const label = `购买${crop.name}种子，${crop.seedPrice}金币，当前库存${stock}`;
      return `
        <button class="shop-seed-card${selected ? " is-selected" : ""}" type="button"
          data-action="buy-seed" data-crop-id="${crop.id}" aria-label="${label}" ${affordable ? "" : "disabled"}>
          <span class="shop-seed-card__stock">存 ${stock}</span>
          <span class="shop-seed-card__icon">${iconMarkup(crop.icon)}</span>
          <strong>${crop.name}</strong>
          <span class="shop-seed-card__price">${iconMarkup("coin")} ${crop.seedPrice}</span>
        </button>
      `;
    }).join("");

    const sellCards = crops.map((crop) => {
      const stock = save.inventory[crop.id] || 0;
      const reserved = requirements[crop.id] || 0;
      const sellable = Math.max(0, stock - reserved);
      const status = sellable > 0 ? `卖 1 · ${crop.sale} 金币` : stock > 0 ? "配方留用" : "暂无原料";
      return `
        <button class="shop-seed-card shop-seed-card--sell${sellable > 0 ? "" : " is-resting"}" type="button"
          data-action="sell-crop" data-crop-id="${crop.id}"
          aria-label="出售${crop.name}，库存${stock}，配方保留${reserved}，可售${sellable}"
          ${sellable > 0 ? "" : "disabled"}>
          <span class="shop-seed-card__stock">${stock}</span>
          <span class="shop-seed-card__icon">${iconMarkup(crop.icon)}</span>
          <strong>${crop.name}</strong>
          <span class="shop-seed-card__price">${status}</span>
        </button>
      `;
    }).join("");

    modalKicker.textContent = "好自在 · 商铺";
    modalTitle.textContent = "挑好料，收好物";
    modalContent.innerHTML = `
      <div class="shop-balance">
        <span>${iconMarkup("coin")}${save.coins} 金币</span>
        <small>本轮配方 · ${product.shortName}</small>
      </div>
      <div class="shop-tabs" role="tablist" aria-label="商铺页面">
        <button class="shop-tab${isBuy ? " is-active" : ""}" type="button" role="tab"
          aria-selected="${isBuy}" aria-controls="shop-panel-buy" data-action="shop-tab" data-shop-tab="buy">
          <span>01</span>购买
        </button>
        <button class="shop-tab${isBuy ? "" : " is-active"}" type="button" role="tab"
          aria-selected="${!isBuy}" aria-controls="shop-panel-sell" data-action="shop-tab" data-shop-tab="sell">
          <span>02</span>出售
        </button>
      </div>
      ${isBuy ? `
        <section class="shop-page shop-page--buy" id="shop-panel-buy" role="tabpanel" aria-labelledby="shop-tab-buy">
          <div class="shop-panel-heading">
            <div><span>SEED SHELF</span><h3>种子格</h3></div>
            <p>点一格，收一包</p>
          </div>
          <div class="shop-seed-grid">
            ${seedCards}
            <span class="shop-empty-slot" aria-hidden="true">
              <i></i>
              <small>下一包</small>
              <strong>${selectedSeed ? selectedSeed.name : "选好料"}</strong>
            </span>
          </div>
          <div class="shop-panel-heading shop-panel-heading--supplies">
            <div><span>DAILY SUPPLY</span><h3>农资柜</h3></div>
            <p>照料田地的日常补给</p>
          </div>
          <div class="shop-supply-grid">
            <button class="shop-supply-card shop-supply-card--water" type="button" data-action="buy-water"
              aria-label="购买清水一份，5金币，当前库存${save.water}" ${save.coins < 5 ? "disabled" : ""}>
              <span class="shop-supply-card__icon">${iconMarkup("water")}</span>
              <span class="shop-supply-card__copy">
                <small>田地日用</small>
                <strong>补水</strong>
                <em>清水存 ${save.water}</em>
              </span>
              <span class="shop-supply-card__price">${iconMarkup("coin")} 5</span>
            </button>
            <button class="shop-supply-card shop-supply-card--fertilizer" type="button" data-action="buy-fertilizer"
              aria-label="购买普通肥料一份，20金币，当前库存${save.fertilizers}" ${save.coins < 20 ? "disabled" : ""}>
              <span class="shop-supply-card__icon">${iconMarkup("leaf")}</span>
              <span class="shop-supply-card__copy">
                <small>收获加成</small>
                <strong>施肥</strong>
                <em>肥料存 ${save.fertilizers}</em>
              </span>
              <span class="shop-supply-card__price">${iconMarkup("coin")} 20</span>
            </button>
          </div>
          <div class="shop-auto-toggle">
            <span class="shop-auto-toggle__switch" aria-hidden="true"><i></i></span>
            <span><strong>点田后手动施肥</strong><small>每格作物只能施肥一次，收获额外 +1</small></span>
          </div>
          <p class="shop-fineprint">新买的种子会立即放进种子袋，下一块空地可直接播种。</p>
        </section>
      ` : `
        <section class="shop-page shop-page--sell" id="shop-panel-sell" role="tabpanel" aria-labelledby="shop-tab-sell">
          <div class="shop-sell-summary">
            <div>
              <span>RECIPE RESERVE</span>
              <h3>先留够「${product.shortName}」</h3>
              <p>配方所需原料会自动保留，只出售真正富余的部分。</p>
            </div>
            <strong>${surplusValue}<small>可售金币</small></strong>
          </div>
          <div class="shop-panel-heading">
            <div><span>PANTRY SHELF</span><h3>原料格</h3></div>
            <p>点一格，卖一份</p>
          </div>
          <div class="shop-seed-grid shop-seed-grid--sell">
            ${sellCards}
            <span class="shop-empty-slot shop-empty-slot--basket" aria-hidden="true">
              ${iconMarkup("seed")}
              <small>原料篮</small>
              <strong>${crops.reduce((total, crop) => total + (save.inventory[crop.id] || 0), 0)} 份</strong>
            </span>
          </div>
          <button class="button button--primary shop-sell-all" type="button" data-action="sell-surplus" ${surplusValue <= 0 ? "disabled" : ""}>
            <span>一键卖出多余原料</span>
            <strong>${iconMarkup("coin")} ${surplusValue}</strong>
          </button>
          <p class="shop-fineprint">出售所得会直接放进金币袋，可用于开垦下一块土地。</p>
        </section>
      `}
    `;
    const buyTab = modalContent.querySelector("[data-shop-tab='buy']");
    const sellTab = modalContent.querySelector("[data-shop-tab='sell']");
    buyTab.id = "shop-tab-buy";
    sellTab.id = "shop-tab-sell";
    openModal();
  }

  function buySeed(cropId) {
    const crop = CROPS[cropId];
    if (!crop || save.coins < crop.seedPrice) return;
    save.coins -= crop.seedPrice;
    save.seeds[cropId] = (save.seeds[cropId] || 0) + 1;
    save.selectedSeedId = cropId;
    persist();
    renderFarm();
    openShop("buy");
    showToast(`买到一包${crop.name}种子`);
  }

  function buyFertilizer() {
    if (save.coins < 20) return;
    save.coins -= 20;
    save.fertilizers += 1;
    persist();
    renderFarm();
    openShop("buy");
    showToast("普通肥料 ×1 已放进农资柜");
  }

  function buyWater() {
    if (save.coins < 5) return;
    save.coins -= 5;
    save.water += 1;
    persist();
    renderFarm();
    openShop("buy");
    showToast("清水 ×1 已装进浇水壶");
  }

  function toggleFertilizer() {
    save.autoFertilize = !save.autoFertilize;
    persist();
    openShop("buy");
  }

  function getSellableValue() {
    const requirements = getProduct(save.activeProductId).requirements;
    return Object.values(CROPS).reduce((total, crop) => {
      const sellable = Math.max(0, (save.inventory[crop.id] || 0) - (requirements[crop.id] || 0));
      return total + sellable * crop.sale;
    }, 0);
  }

  function sellSurplus() {
    const requirements = getProduct(save.activeProductId).requirements;
    let earned = 0;
    Object.values(CROPS).forEach((crop) => {
      const available = save.inventory[crop.id] || 0;
      const sellable = Math.max(0, available - (requirements[crop.id] || 0));
      if (sellable > 0) {
        savedInventorySale(crop.id, sellable);
        earned += sellable * crop.sale;
      }
    });
    if (!earned) {
      showToast("目前没有配方外的多余原料");
      return;
    }
    save.coins += earned;
    persist();
    renderFarm();
    openShop("sell");
    showToast(`卖出多余原料，获得 ${earned} 金币`);
    playSound("done");
  }

  function sellCrop(cropId) {
    const crop = CROPS[cropId];
    if (!crop) return;
    const required = getProduct(save.activeProductId).requirements[cropId] || 0;
    const stock = save.inventory[cropId] || 0;
    if (stock <= required) {
      showToast(`${crop.name}要留给本轮配方，暂时不能出售`);
      return;
    }
    savedInventorySale(cropId, 1);
    save.coins += crop.sale;
    persist();
    renderFarm();
    openShop("sell");
    showToast(`卖出${crop.name} ×1，获得 ${crop.sale} 金币`);
    playSound("done");
  }

  function savedInventorySale(cropId, amount) {
    save.inventory[cropId] = Math.max(0, (save.inventory[cropId] || 0) - amount);
  }

  function openCookbook() {
    modalKicker.textContent = "四款中式养生水";
    modalTitle.textContent = "把真材实料慢慢煮开";
    modalContent.innerHTML = `
      <p class="modal-lead">先留足当前这一瓶的原料，再去慢煮。煮好后原料会被使用，演示兑换凭证只用于比赛展示。</p>
      <div class="cookbook-grid">
        ${PRODUCTS.map((product) => {
          const missing = missingIngredients(product);
          const ready = missing.length === 0;
          const active = save.activeProductId === product.id;
          return `
            <article class="cookbook-card${ready ? " is-ready" : ""}">
              <img src="${product.bottle}" alt="${product.name}">
              <div class="cookbook-card__body">
                <h3>${product.name}${save.earned[product.id] ? " · 已入慢养簿" : ""}</h3>
                <div class="ingredient-lines">
                  ${Object.entries(product.requirements).map(([cropId, required]) => {
                    const stock = save.inventory[cropId] || 0;
                    return `<div class="ingredient-line${stock >= required ? " is-ready" : ""}">
                      <span>${CROPS[cropId].name}</span><strong>${stock} / ${required}</strong>
                    </div>`;
                  }).join("")}
                </div>
                <div class="recipe-button-row">
                  ${ready ? `
                    <button class="button button--primary" type="button" data-action="start-brew" data-product-id="${product.id}">
                      <span>开始慢煮</span>${iconMarkup("flame")}
                    </button>
                  ` : `
                    <button class="button ${active ? "button--secondary" : "button--primary"}" type="button" data-action="target-recipe" data-product-id="${product.id}">
                      ${active ? "正在保留此配方" : "设为本轮保留目标"}
                    </button>
                  `}
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
      <p class="modal-note">每次只专注煮好一瓶。没有好友浇水，也一定能种齐所有配方。</p>
    `;
    openModal();
  }

  function targetRecipe(productId) {
    if (!getProduct(productId)) return;
    save.activeProductId = productId;
    persist();
    renderFarm();
    openCookbook();
    showToast(`现在优先保留「${getProduct(productId).shortName}」的原料`);
  }

  function getGrowingPlot() {
    return getAllPlots().find((plot) => getStatus(plot) === "growing") || null;
  }

  function openInviteWater() {
    const plot = getGrowingPlot();
    if (!plot) {
      showToast("先种下一块田，再邀请好友来浇水");
      return;
    }
    if (plot.friendWaterCount >= 3) {
      showToast("这块田已经有三位好友来浇过水了");
      return;
    }
    invitePlotRef = plot;
    const crop = CROPS[plot.cropId];
    const message = `我在好自在·真材实料慢养园种下了${crop.name}，今天还差一点照料。来帮我浇一下，等这瓶中式养生水慢养好一起喝。`;
    modalKicker.textContent = "好友浇水";
    modalTitle.textContent = "今天一起照料它";
    modalContent.innerHTML = `
      <div class="friend-card">
        <h3>${crop.name} · 第 ${plot.stage} 天 / 5</h3>
        <p>好友可替你完成今天的照料，并累计慢养助力。作物仍至少需要五个自然日，不能被催熟。</p>
        <div class="friend-card__quote">“${message}”</div>
        <button class="button button--secondary" type="button" data-action="copy-invite" data-invite="${encodeURIComponent(message)}">
          ${iconMarkup("share")} 复制给好友
        </button>
        <button class="button button--primary" type="button" data-action="simulate-friend-water">
          ${iconMarkup("water")} 演示好友浇水
        </button>
        <p class="friend-card__demo-note">比赛版为单机演示；正式上线需要服务端分享 token。</p>
      </div>
    `;
    openModal();
  }

  function simulateFriendWater() {
    const plot = invitePlotRef;
    if (!plot || getStatus(plot) !== "growing") {
      closeModal();
      showToast("这株作物已经成熟了");
      return;
    }
    if (plot.friendWaterCount >= 3) {
      showToast("今天已经有三位好友来浇过水了");
      return;
    }
    plot.friendWaterCount += 1;
    plot.careDone = true;
    persist();
    closeModal();
    renderFarm();
    showToast("好友帮你完成了今天的照料，成熟仍需等到第 5 天");
    playSound("done");
  }

  function dailyCheckIn() {
    const today = localDateKey();
    if (save.lastCheckIn === today) {
      showToast("今天已经签到了，去照顾一下慢养园吧");
      return;
    }
    save.lastCheckIn = today;
    save.checkInCount = (save.checkInCount || 0) + 1;
    save.water += 3;
    save.coins += 20;
    persist();
    renderFarm();
    showToast("签到成功：清水 ×3，金币 ×20");
    playSound("success");
  }

  function localDateKey() {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function openAlbum() {
    modalKicker.textContent = "MY SLOW-GROWN WATER BOOK";
    modalTitle.textContent = "自在慢养簿";
    const earned = getEarnedCount();
    const maps = save.unlockedMaps.length;
    modalContent.innerHTML = `
      <p class="album-intro">已完成 ${earned} / 4 瓶，开垦 ${maps} / 7 块产地。每一瓶都留下自己种出的真材实料。</p>
      <div class="album-grid">
        ${PRODUCTS.map((product) => {
          const has = Boolean(save.earned[product.id]);
          return `
            <article class="album-card${has ? " is-earned" : ""}">
              <span class="album-card__stamp" aria-hidden="true">${has ? "印" : "待"}</span>
              <img src="${product.bottle}" alt="${has ? `${product.name}已收集` : `${product.name}尚未收集`}">
              <h3>${product.name}</h3>
              <p>${has ? `最佳 ${save.best[product.id] || 0} 分` : "真材实料还在田里"}</p>
            </article>
          `;
        }).join("")}
      </div>
      ${earned === 4 ? `
        <div class="album-complete">
          <strong>四瓶中式养生水，慢慢种。</strong>
          <p>你已经留下四枚自在印。<br>从一粒种子到一瓶好水，认真就是好自在最好的味道。</p>
        </div>
      ` : ""}
    `;
    openModal();
  }

  function openStory() {
    modalKicker.textContent = "WHY SLOW";
    modalTitle.textContent = "为什么慢慢养？";
    modalContent.innerHTML = `
      <div class="story-hero">
        <h3>真材实料自己种，<br>五天慢养一瓶好水。</h3>
        <p>好自在做的是中式养生水，不是茶。我们把“原料”和“慢煮”交到你手里：从一块田开始，至少等五个自然日，再守住一炉慢火。</p>
      </div>
      <div class="story-steps">
        <article class="story-step">
          <span class="story-step__number">01</span>
          <div><h3>真材实料，看得见</h3><p>红豆、薏米、绿豆、雪梨、金银花、红枣与枸杞，七种原料对应七块户外产地。</p></div>
        </article>
        <article class="story-step">
          <span class="story-step__number">02</span>
          <div><h3>五天，不催熟</h3><p>一天只能推进一个慢养阶段。好友可以帮忙照料，但不能把五天缩短成一天。</p></div>
        </article>
        <article class="story-step">
          <span class="story-step__number">03</span>
          <div><h3>慢火，更自在</h3><p>火太急会跑香。看住金色火候，让原料把味道一点点交给水。</p></div>
        </article>
      </div>
      <p class="story-note">本游戏呈现中式养生水的原料与煮制过程，不涉及疾病预防或治疗功效。</p>
    `;
    openModal();
  }

  function getEarnedCount() {
    return PRODUCTS.filter((product) => save.earned[product.id]).length;
  }

  function openModal() {
    if (modal.hidden) modalReturnFocus = document.activeElement;
    modal.hidden = false;
    window.setTimeout(() => modal.querySelector(".modal-header .icon-button")?.focus(), 30);
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    pendingPlotId = null;
    invitePlotRef = null;
    modalReturnFocus?.focus?.();
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.remove("is-visible");
    void toastEl.offsetWidth;
    toastEl.classList.add("is-visible");
    toastTimer = window.setTimeout(() => toastEl.classList.remove("is-visible"), 2800);
  }

  function updateSoundButtons() {
    document.querySelectorAll("[data-action='toggle-sound']").forEach((button) => {
      const use = button.querySelector("use");
      if (use) use.setAttribute("href", save.sound ? "#icon-sound-on" : "#icon-sound-off");
      button.setAttribute("aria-pressed", String(save.sound));
      button.setAttribute("aria-label", save.sound ? "关闭游戏音效" : "开启游戏音效");
    });
  }

  function toggleSound() {
    save.sound = !save.sound;
    persist();
    updateSoundButtons();
    if (save.sound) {
      ensureAudio();
      playSound("pick");
      showToast("音效已开启");
    } else {
      showToast("音效已关闭");
    }
  }

  function ensureAudio() {
    if (!save.sound) return null;
    if (!audioContext) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      audioContext = new AudioCtor();
    }
    if (audioContext.state === "suspended") audioContext.resume();
    return audioContext;
  }

  function playTone(frequency, duration = 0.12, type = "sine", volume = 0.035, delay = 0) {
    const context = ensureAudio();
    if (!context) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime + delay;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  function playSound(kind) {
    if (!save.sound) return;
    if (kind === "pick") {
      playTone(680, 0.1, "triangle", 0.03);
      playTone(930, 0.12, "sine", 0.02, 0.06);
    } else if (kind === "done") {
      playTone(520, 0.13, "triangle", 0.026);
      playTone(760, 0.18, "triangle", 0.025, 0.08);
    } else if (kind === "soft") {
      playTone(260, 0.14, "sine", 0.025);
    } else if (kind === "fire") {
      playTone(120, 0.28, "triangle", 0.018);
    } else if (kind === "success") {
      playTone(523, 0.16, "sine", 0.025);
      playTone(659, 0.18, "sine", 0.025, 0.1);
      playTone(784, 0.28, "sine", 0.022, 0.22);
    }
  }

  function vibrate(duration) {
    if ("vibrate" in navigator) navigator.vibrate(duration);
  }

  function beginBrew(productId) {
    const product = getProduct(productId);
    if (!canBrew(product)) {
      showToast("还差一些真材实料，先回慢养园种一轮");
      return;
    }
    save.activeProductId = product.id;
    persist();
    closeModal();
    clearBrewTimers();
    brew = {
      productId: product.id,
      temperature: 10,
      accuracy: 0,
      holding: false,
      finished: false
    };
    brewHolding = false;
    brewLocked = false;
    brewSteam.classList.remove("is-visible");
    brewTiming.hidden = true;
    brewTimingProgress.style.width = "0%";
    fire.style.opacity = "1";
    kettleWrap.style.transform = "";
    brewHold.disabled = false;
    brewHold.classList.remove("is-holding");
    brewHold.innerHTML = `${iconMarkup("flame")}<span>按住添柴</span>`;
    brewInstruction.textContent = "按住添柴，守住慢火";
    brewHint.textContent = `你已经准备好了${product.name}的真材实料。把炉温停在金色区间，再松手。`;
    brewScore.textContent = "火候待定";
    heatFill.style.width = "10%";
    heatFill.style.background = "";
    heatThumbs.style.left = "10%";
    heatThumbs.textContent = "小火";
    ingredientRain.innerHTML = "";
    addIngredientRain(product);
    showScreen("brew");
  }

  function addIngredientRain(product) {
    for (let index = 0; index < 9; index += 1) {
      const piece = document.createElement("i");
      piece.style.left = `${8 + Math.random() * 84}%`;
      piece.style.setProperty("--rain-color", index % 3 === 0 ? "#ddb252" : product.accent);
      piece.style.animationDelay = `${index * 90}ms`;
      piece.style.transform = `rotate(${Math.random() * 70 - 35}deg)`;
      ingredientRain.appendChild(piece);
    }
  }

  function beginBrewHold(event) {
    if (brewLocked || !brew) return;
    if (event.type === "pointerdown") event.preventDefault();
    brewHolding = true;
    brew.holding = true;
    brewStartTime = performance.now();
    brewHold.classList.add("is-holding");
    brewSteam.classList.add("is-visible");
    fire.style.filter = "drop-shadow(0 0 22px rgba(255,150,55,.75))";
    brewHold.querySelector("span").textContent = "看住火候…";
    playSound("fire");
    tickBrew();
  }

  function tickBrew() {
    if (!brewHolding || !brew) return;
    const elapsed = performance.now() - brewStartTime;
    const temperature = Math.min(100, 10 + elapsed / 34);
    brew.temperature = temperature;
    updateHeatMeter(temperature);
    if (temperature >= 100) {
      endBrewHold();
      finishBrew(100);
      return;
    }
    brewFrame = requestAnimationFrame(tickBrew);
  }

  function updateHeatMeter(temperature) {
    heatFill.style.width = `${temperature}%`;
    heatThumbs.style.left = `${temperature}%`;
    if (temperature < 56) {
      heatThumbs.textContent = "微火";
      brewScore.textContent = "再暖一点";
      heatFill.style.background = "";
    } else if (temperature <= 82) {
      heatThumbs.textContent = "正好";
      brewScore.textContent = "金色火候";
      heatFill.style.background = "linear-gradient(90deg, #d99042, #efbd4d)";
    } else {
      heatThumbs.textContent = "太急";
      brewScore.textContent = "香味将跑";
      heatFill.style.background = "linear-gradient(90deg, #e68c3b, #a92b1f)";
    }
  }

  function endBrewHold(event) {
    if (!brewHolding) return;
    if (event) event.preventDefault();
    brewHolding = false;
    if (brew) brew.holding = false;
    cancelAnimationFrame(brewFrame);
    brewHold.classList.remove("is-holding");
    brewHold.querySelector("span").textContent = "火候已定";
    finishBrew(brew ? brew.temperature : 10);
  }

  function finishBrew(temperature) {
    if (!brew || brewLocked) return;
    brewLocked = true;
    cancelAnimationFrame(brewFrame);
    brewHolding = false;
    brewHold.disabled = true;

    const distance = Math.abs(temperature - 69.5);
    const accuracy = Math.max(32, Math.round(100 - distance * 2.7));
    brew.accuracy = accuracy;

    if (temperature < 56) {
      brewInstruction.textContent = "火候还轻，再借一点暖";
      brewHint.textContent = "这一杯仍会完成。慢慢来，下一杯可以把金色火候守得更稳。";
      brewScore.textContent = "温柔微火";
    } else if (temperature <= 82) {
      brewInstruction.textContent = "火候正好，让它慢慢出香";
      brewHint.textContent = "真材实料已经在壶里。现在只需要等香味慢慢沉下来。";
      brewScore.textContent = "刚刚好";
      playSound("success");
    } else {
      brewInstruction.textContent = "火有点急，先收一收";
      brewHint.textContent = "这一杯仍会完成。记住金色区间，下次会更好。";
      brewScore.textContent = "收火不急";
      playSound("soft");
    }

    brewSteam.classList.add("is-visible");
    brewTiming.hidden = false;
    brewTimingProgress.style.width = "0%";
    fire.style.opacity = "0.52";
    const started = performance.now();
    const duration = 2200;
    const tickTiming = (now) => {
      const percent = Math.min(100, ((now - started) / duration) * 100);
      brewTimingProgress.style.width = `${percent}%`;
      if (percent < 100) {
        timingFrame = requestAnimationFrame(tickTiming);
      } else {
        completeCraft(accuracy);
      }
    };
    timingFrame = requestAnimationFrame(tickTiming);
  }

  function accessibleBrew() {
    if (brewLocked || !brew) return;
    brew.temperature = 70;
    updateHeatMeter(70);
    brewHold.querySelector("span").textContent = "火候已定";
    finishBrew(70);
  }

  function completeCraft(accuracy) {
    if (!brew || brew.finished) return;
    brew.finished = true;
    clearBrewTimers();
    const product = getProduct(brew.productId);
    Object.entries(product.requirements).forEach(([cropId, amount]) => {
      save.inventory[cropId] = Math.max(0, (save.inventory[cropId] || 0) - amount);
    });
    const score = Math.max(64, Math.min(100, Math.round(61 + accuracy * 0.36)));
    const isNew = !save.earned[product.id];
    save.coins += isNew ? 100 : 20;
    save.earned[product.id] = true;
    save.best[product.id] = Math.max(Number(save.best[product.id] || 0), score);
    if (!save.codes[product.id]) {
      save.codes[product.id] = `HZZY-DEMO-${product.code}-${randomCode(5)}`;
    }
    persist();
    result = { productId: product.id, score, isNew, stamped: false };
    renderResult();
    showScreen("result");
    playSound("success");
    vibrate(24);
  }

  function renderResult() {
    const product = getProduct(result.productId);
    resultGrade.textContent = result.score >= 92 ? "自在慢养家" : result.score >= 84 ? "刚刚好慢养师" : "暖暖一瓶";
    resultTitle.textContent = result.isNew ? "慢煮好了！" : "又煮好一瓶";
    resultDrink.src = product.bottle;
    resultDrink.alt = `${product.name}像素风瓶身`;
    resultName.textContent = product.name;
    resultCopy.textContent = product.copy;
    resultScore.textContent = String(result.score);
    ingredientTrace.innerHTML = Object.keys(product.requirements)
      .map((cropId) => `<span class="trace-chip">${iconMarkup(CROPS[cropId].icon)}${CROPS[cropId].name}</span>`)
      .join("");
    voucherCode.textContent = save.codes[product.id] || "HZZY-DEMO";
    resultCollect.disabled = !result.isNew;
    resultCollect.innerHTML = result.isNew
      ? `盖上自在印 <span aria-hidden="true">+1 枚</span>`
      : `这一瓶已收进慢养簿 <span aria-hidden="true">最佳 ${save.best[product.id]} 分</span>`;
    document.querySelector(".result-scroll").scrollTo({ top: 0, behavior: "instant" });
    renderFarm();
  }

  function randomCode(length) {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  }

  function collectResult() {
    if (!result || result.stamped) return;
    result.stamped = true;
    resultCollect.disabled = true;
    resultCollect.innerHTML = `已收进自在慢养簿 <span aria-hidden="true">${getEarnedCount()} / 4 枚</span>`;
    document.querySelector(".result-stamp")?.animate(
      [
        { transform: "rotate(-11deg) scale(1)" },
        { transform: "rotate(-3deg) scale(1.42)" },
        { transform: "rotate(-11deg) scale(1)" }
      ],
      { duration: 520, easing: "cubic-bezier(.34,1.56,.64,1)" }
    );
    renderFarm();
    showToast("自在印已经盖好");
    playSound("success");
    vibrate(26);
  }

  function shareResult() {
    if (!result) return;
    const product = getProduct(result.productId);
    const text = `我在「好自在·真材实料慢养园」自己种出原料、慢养五天、守住一炉慢火，煮好了一瓶${product.name}。真材实料自己种，五天慢养一瓶好水。`;
    if (navigator.share) {
      navigator.share({ title: "我的好自在慢养签", text }).catch(() => {});
      return;
    }
    copyText(text)
      .then(() => showToast("慢养签文案已复制"))
      .catch(() => showToast(text));
  }

  function copyText(text) {
    if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.cssText = "position:fixed;left:-9999px;top:0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      textarea.remove();
      copied ? resolve() : reject(new Error("copy failed"));
    });
  }

  function clearBrewTimers() {
    cancelAnimationFrame(brewFrame);
    cancelAnimationFrame(timingFrame);
    brewHolding = false;
    brewLocked = false;
  }

  function trapModalFocus(event) {
    if (event.key !== "Tab" || modal.hidden) return;
    const focusable = [...modal.querySelectorAll("button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex='-1'])")]
      .filter((element) => element.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const action = button.dataset.action;
    if (!action) return;

    if (action === "enter-game") {
      enterGame();
    } else if (action === "choose-route") {
      chooseRoute(button.dataset.routeId);
    } else if (action === "plot") {
      handlePlot(Number(button.dataset.plotIndex));
    } else if (action === "plot-sow") {
      sowSelectedPlot();
    } else if (action === "plot-water") {
      waterSelectedPlot();
    } else if (action === "plot-fertilize") {
      fertilizeSelectedPlot();
    } else if (action === "plot-harvest") {
      harvestSelectedPlot();
    } else if (action === "close-plot-actions") {
      selectedPlotId = null;
      renderFarm();
    } else if (action === "open-land-actions") {
      openLandCultivation(Number(button.dataset.plotIndex));
    } else if (action === "cultivate-plot") {
      cultivateLand(Number(button.dataset.plotIndex));
    } else if (action === "open-seed-bag") {
      openSeedBag();
    } else if (action === "select-seed") {
      selectSeed(button.dataset.cropId);
    } else if (action === "open-maps") {
      openMaps();
    } else if (action === "unlock-map") {
      unlockMap(button.dataset.mapId);
    } else if (action === "open-shop") {
      openShop("buy");
    } else if (action === "shop-tab") {
      openShop(button.dataset.shopTab);
    } else if (action === "buy-seed") {
      buySeed(button.dataset.cropId);
    } else if (action === "buy-fertilizer") {
      buyFertilizer();
    } else if (action === "buy-water") {
      buyWater();
    } else if (action === "toggle-fertilizer") {
      toggleFertilizer();
    } else if (action === "sell-surplus") {
      sellSurplus();
    } else if (action === "sell-crop") {
      sellCrop(button.dataset.cropId);
    } else if (action === "open-cookbook") {
      openCookbook();
    } else if (action === "target-recipe") {
      targetRecipe(button.dataset.productId);
    } else if (action === "start-brew") {
      beginBrew(button.dataset.productId);
    } else if (action === "daily-checkin") {
      dailyCheckIn();
    } else if (action === "advance-day") {
      demoNextDay();
    } else if (action === "invite-water") {
      openInviteWater();
    } else if (action === "copy-invite") {
      copyText(decodeURIComponent(button.dataset.invite || ""))
        .then(() => showToast("邀请文案已复制"))
        .catch(() => showToast("浏览器未允许复制，请长按选择文案"));
    } else if (action === "simulate-friend-water") {
      simulateFriendWater();
    } else if (action === "open-album") {
      openAlbum();
    } else if (action === "open-story") {
      openStory();
    } else if (action === "toggle-sound") {
      toggleSound();
    } else if (action === "close-modal") {
      closeModal();
    } else if (action === "nav-farm") {
      showScreen("farm");
    } else if (action === "leave-brew") {
      clearBrewTimers();
      showScreen("farm");
    } else if (action === "collect-result") {
      collectResult();
    } else if (action === "share-result") {
      shareResult();
    } else if (action === "brew-another" || action === "close-result") {
      showScreen("farm");
    }
  });

  brewHold.addEventListener("pointerdown", beginBrewHold);
  brewHold.addEventListener("pointerup", endBrewHold);
  brewHold.addEventListener("pointercancel", endBrewHold);
  brewHold.addEventListener("lostpointercapture", endBrewHold);
  brewHold.addEventListener("keydown", (event) => {
    if (event.code !== "Space" && event.key !== " ") return;
    if (event.repeat) return;
    event.preventDefault();
    beginBrewHold(event);
  });
  brewHold.addEventListener("keyup", (event) => {
    if (event.code !== "Space" && event.key !== " ") return;
    event.preventDefault();
    endBrewHold();
  });
  brewHold.addEventListener("click", (event) => {
    if (event.detail === 0 && !brewLocked && brew) accessibleBrew();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !plotActionSheet.hidden) {
      selectedPlotId = null;
      renderFarm();
      return;
    }
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
      return;
    }
    trapModalFocus(event);
  });

  window.addEventListener("beforeunload", () => {
    clearBrewTimers();
    window.clearInterval(farmTicker);
  });

  updateSoundButtons();
  renderFarm();
  farmTicker = window.setInterval(tickFarm, 500);
})();
