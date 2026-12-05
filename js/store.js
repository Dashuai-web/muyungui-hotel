/* 暮云归 · 盘点：本地状态 */
(function () {
  var KEY = "muyungui_inventory_v1";

  var DEFAULT = {
    v: 1,
    name: "",
    codeOk: false,
    staffAuth: false,
    startedAt: "",
    act1: {
      visited: {},
      log: false,
      manual: false,
      seq: [],
      floor19: false,
      photo: false,
      phone: false,
      calendar: false,
      dress: false,
      window: false,
      complete: false
    },
    act2: {
      read: [],
      hidden: false,
      sites: [],
      complete: false
    },
    act3: {
      returned: [],
      seventh: false,
      complete: false
    },
    report: {
      done: false,
      ending: ""
    },
    notes: []
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function merge(base, saved) {
    if (!saved || typeof saved !== "object") return base;
    Object.keys(saved).forEach(function (k) {
      if (saved[k] && typeof saved[k] === "object" && !Array.isArray(saved[k]) &&
          base[k] && typeof base[k] === "object" && !Array.isArray(base[k])) {
        base[k] = merge(base[k], saved[k]);
      } else {
        base[k] = saved[k];
      }
    });
    return base;
  }

  var state;
  try {
    state = merge(clone(DEFAULT), JSON.parse(localStorage.getItem(KEY) || "null"));
  } catch (e) {
    state = clone(DEFAULT);
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) { /* 隐私模式：静默 */ }
    try {
      if (window.MG && MG.bridge && MG.bridge.refresh) MG.bridge.refresh();
    } catch (e) {}
  }

  function reset() {
    state = clone(DEFAULT);
    save();
  }

  function has(arr, v) { return arr.indexOf(v) > -1; }

  function progress() {
    var a1 = 0;
    if (state.act1.log) a1++;
    if (state.act1.manual) a1++;
    if (state.act1.floor19) a1++;
    if (state.act1.photo && state.act1.phone && state.act1.calendar) a1++;
    var a2 = state.act2.read.length + (state.act2.hidden ? 1 : 0);
    var a3 = state.act3.returned.length;
    return {
      act1: { done: a1, total: 4 },
      act2: { done: Math.min(a2, 8), total: 8 },
      act3: { done: a3, total: 7 }
    };
  }

  function allDone() {
    var p = progress();
    return p.act1.done >= 4 && p.act2.done >= 8 && p.act3.done >= 7;
  }

  function name() {
    return (state.name || "").trim() || "盘点人";
  }

  function root(prefix) {
    return (prefix || "") + "index.html";
  }

  function requireName(prefix) {
    if (!state.name) {
      location.replace((prefix || "") + "index.html");
      return false;
    }
    return true;
  }

  function readReview(id) {
    if (!has(state.act2.read, id)) state.act2.read.push(id);
    if (state.act2.read.length >= 7 && state.act2.hidden) state.act2.complete = true;
    save();
  }

  function visitSite(id) {
    if (!has(state.act2.sites, id)) state.act2.sites.push(id);
    save();
  }

  function returnObject(id) {
    if (!has(state.act3.returned, id)) state.act3.returned.push(id);
    if (id === "card") {
      state.act3.seventh = true;
      state.act3.complete = true;
    }
    save();
  }

  window.MG = {
    KEY: KEY,
    state: state,
    save: save,
    reset: reset,
    progress: progress,
    allDone: allDone,
    name: name,
    has: has,
    requireName: requireName,
    readReview: readReview,
    visitSite: visitSite,
    returnObject: returnObject
  };
})();
