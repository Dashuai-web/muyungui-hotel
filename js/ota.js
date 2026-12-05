/* 第二幕：OTA 评价 */
(function () {
  if (!MG.requireName("../")) return;

  var D = window.MG_DATA.act2;
  var s = MG.state.act2;
  var listEl = document.getElementById("review-list");
  var readEl = document.getElementById("read-count");
  var emptyEl = document.getElementById("empty-tip");
  var searchEl = document.getElementById("review-search");
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  var query = "";

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 2600);
  }

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function stars(n) {
    var out = "";
    for (var i = 0; i < 5; i++) out += i < n ? "★" : "☆";
    return out;
  }

  function reviewCard(r, hidden) {
    var read = MG.has(s.read, r.id) || hidden;
    return '<article class="review' + (read ? " read" : "") + (hidden ? " hidden-review" : "") + '" data-id="' + r.id + '">' +
      '<div class="review-top">' +
        '<div class="avatar">' + (hidden ? "18" : "客") + '</div>' +
        '<div class="review-who"><b>' + esc(r.author) + (hidden ? '<span class="folded-tag">被折叠</span>' : "") + '</b>' +
          '<span>' + esc(r.date) + '</span></div>' +
        '<div class="review-date">' + esc(r.date) + '</div>' +
      '</div>' +
      '<div class="review-stars">' + stars(r.rating) + '</div>' +
      '<h3>' + esc(r.title) + '</h3>' +
      '<p>' + esc(r.text) + '</p>' +
      '<button class="reply-toggle" type="button">商家回复</button>' +
      '<div class="reply"><b>商家回复：</b>' + esc(r.reply) + '</div>' +
    '</article>';
  }

  function render() {
    var q = query.trim().toLowerCase();
    var reviews = D.reviews.slice();

    if (q) {
      reviews = reviews.filter(function (r) {
        return (r.title + r.text + r.date + r.author).toLowerCase().indexOf(q) > -1;
      });
    }

    var showHidden = s.hidden && (!q || (D.hiddenReview.text + D.hiddenReview.date + "1019").toLowerCase().indexOf(q) > -1);
    var html = "";
    if (showHidden) html += reviewCard(D.hiddenReview, true);
    html += reviews.map(function (r) { return reviewCard(r, false); }).join("");

    listEl.innerHTML = html;
    emptyEl.classList.toggle("hide", html !== "");

    updateCount();

    listEl.querySelectorAll(".review").forEach(function (card) {
      card.addEventListener("click", function (ev) {
        var id = card.getAttribute("data-id");
        if (id !== "r8") {
          var was = MG.has(s.read, id);
          MG.readReview(id);
          card.classList.add("read");
          updateCount();
          if (!was && MG.state.act2.complete) toast("第二幕完成：七条评价与一条折叠评价已核对。");
        }
        if (ev.target.classList.contains("reply-toggle")) {
          card.classList.toggle("open");
          ev.target.textContent = card.classList.contains("open") ? "收起回复" : "商家回复";
        }
      });
    });
  }

  function updateCount() {
    var n = s.read.length;
    readEl.textContent = "已读 " + n + " / 7" + (s.hidden ? " · 折叠 1" : "");
  }

  function applyFilter() {
    query = searchEl.value || "";
    var q = query.trim();
    if (/1019|10-19|2018-10-19|2018/.test(q)) {
      if (!MG.state.act1.complete) {
        // 日期对上了，但现场还没取证
        toast("这个日期没有公开评价。也许需要先完成现场巡检。");
        query = q;
        render();
        return;
      }
      if (!s.hidden) {
        s.hidden = true;
        MG.save();
        if (s.read.length >= 7) {
          MG.state.act2.complete = true;
          MG.save();
        }
        toast("发现一条被折叠的评价。");
      }
    }
    render();
    if (s.hidden && listEl.querySelector(".hidden-review")) {
      listEl.querySelector(".hidden-review").scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  document.getElementById("btn-search").addEventListener("click", applyFilter);
  searchEl.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter") applyFilter();
  });
  document.getElementById("btn-clear").addEventListener("click", function () {
    searchEl.value = "";
    query = "";
    emptyEl.textContent = "没有找到符合条件的评价。";
    render();
  });

  // 线上资产
  var asset = document.getElementById("asset-list");
  asset.innerHTML = D.sites.map(function (site) {
    var seen = MG.has(s.sites, site.id);
    return '<a href="' + site.url + '" data-site="' + site.id + '">' +
      '<i>' + (seen ? "已查看" : "") + "</i>" +
      "<b>" + esc(site.name) + "</b>" +
      "<span>" + esc(site.desc) + "</span>" +
    "</a>";
  }).join("");

  asset.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      MG.visitSite(a.getAttribute("data-site"));
    });
  });

  render();
  if (s.hidden) {
    // 折叠评价已发现，直接展示
  }
})();
