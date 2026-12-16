const H5PBridge = (() => {
  const handlers = Object.create(null);
  const records = [];
  const latest = new Map();
  const containers = new Set(["H5P.GameMap", "H5P.SingleChoiceSet"]);
  let H5P = null;
  let inst = null;
  let library = "";
  let pages = [];
  let pageIndex = -1;
  let gameMapElements = [];
  let doc = null;
  let pageTimer = null;

  const on = (name, fn) => (handlers[name] ||= []).push(fn);
  const emit = (name, data) => (handlers[name] || []).forEach(fn => {
    try { fn(data); } catch (error) { console.error(error); }
  });
  const strip = html => String(html || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  const pick = value => value ? value["zh-hant"] || value["zh-TW"] || value["en-US"] || Object.values(value)[0] : "";

  function setPage(index) {
    if (index === pageIndex || index == null || index < 0 || index >= pages.length) return;
    pageIndex = index;
    emit("page", { index, total: pages.length, label: pages[index] || `關卡 ${index + 1}` });
  }

  function attach(innerH5P, instance, mainLibrary, title = "") {
    H5P = innerH5P;
    inst = instance;
    library = mainLibrary;
    const params = inst.params || inst.options || {};
    gameMapElements = params.gamemapSteps?.gamemap?.elements || [];
    pages = gameMapElements.map((element, index) => element.label || `關卡 ${index + 1}`);
    doc = H5P.jQuery ? H5P.jQuery("body")[0]?.ownerDocument : null;

    if (pageTimer) clearInterval(pageTimer);
    pageTimer = setInterval(() => {
      if (!doc) return;
      const active = doc.querySelector("[aria-activedescendant]");
      const activeId = active && active.getAttribute("aria-activedescendant");
      if (!activeId) return;
      const index = gameMapElements.findIndex(element => `stage-button-${element.id}` === activeId);
      if (index >= 0) setPage(index);
    }, 200);
    setPage(0);

    H5P.externalDispatcher.on("xAPI", event => {
      const statement = event?.data?.statement;
      if (!statement) return;
      emit("xapi", statement);
      if (statement.verb?.id?.split("/").pop() !== "answered") return;

      const category = statement.context?.contextActivities?.category;
      const contextId = category?.[0]?.id || "";
      const sourceLibrary = (/library\/(H5P\.[\w.]+)-/.exec(contextId) || [])[1] || "";
      if (containers.has(sourceLibrary)) return;

      const definition = statement.object?.definition || {};
      const score = statement.result?.score || {};
      const extensions = definition.extensions || {};
      const id = extensions["http://h5p.org/x-api/h5p-subContentId"] || statement.object?.id || `${Date.now()}`;
      const result = {
        time: new Date().toLocaleTimeString("zh-TW", { hour12: false }),
        page: pageIndex + 1,
        question: strip(pick(definition.description)) || strip(pick(definition.name)) || sourceLibrary,
        response: statement.result?.response || "",
        correct: statement.result?.success != null ? !!statement.result.success : score.max > 0 && score.raw === score.max,
        score: score.raw || 0,
        max: score.max || 0,
        type: definition.interactionType || sourceLibrary,
        id
      };

      latest.set(id, result);
      const oldIndex = records.findIndex(record => record.id === id);
      if (oldIndex >= 0) records[oldIndex] = result;
      else records.push(result);
      emit("answer", result);
    });

    emit("ready", { library, kind: "gm", title, pages });
  }

  function goTo(index) {
    const element = gameMapElements[index];
    if (!inst || !element || !doc) return;
    doc.getElementById(`stage-button-${element.id}`)?.click();
  }

  function reset() {
    if (!inst) return;
    if (typeof inst.resetTask !== "function") {
      console.warn("Game Map 沒有提供 resetTask，無法重新開始。");
      return;
    }
    inst.resetTask();
    records.length = 0;
    latest.clear();
    pageIndex = -1;
    setPage(0);
    emit("reset");
  }

  function showSolutions() {
    if (typeof inst?.showSolutions === "function") inst.showSolutions();
  }

  function score() {
    let total = 0;
    let max = 0;
    latest.forEach(result => {
      total += result.score;
      max += result.max;
    });
    if (typeof inst?.getMaxScore === "function" && typeof inst?.getScore === "function") {
      const gameMax = inst.getMaxScore();
      const gameScore = inst.getScore();
      if (typeof gameMax === "number" && typeof gameScore === "number") {
        return { score: gameScore, max: gameMax };
      }
    }
    return { score: total, max };
  }

  function toCSV() {
    const headings = ["時間", "關卡", "題目", "作答", "對錯", "得分", "滿分", "題型"];
    const quote = value => `"${String(value).replace(/"/g, '""')}"`;
    const rows = records.map(result => [
      result.time, result.page, result.question, result.response,
      result.correct ? "對" : "錯", result.score, result.max, result.type
    ]);
    return "\uFEFF" + [headings, ...rows].map(row => row.map(quote).join(",")).join("\n");
  }

  return {
    on, attach, goTo, reset, showSolutions, score, toCSV, records,
    get kind() { return "gm"; },
    get library() { return library; },
    get pages() { return pages; },
    get page() { return pageIndex; },
    get instance() { return inst; }
  };
})();
