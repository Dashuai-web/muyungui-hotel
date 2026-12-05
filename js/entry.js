/* 入口：邮件阅读与授权 */
(function () {
  var DATA = window.MG_DATA;
  var listEl = document.getElementById("mail-list");
  var readEl = document.getElementById("mail-read");
  var countEl = document.getElementById("mail-count");
  var toastEl = document.getElementById("toast");
  var current = 0;
  var toastTimer = null;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 2600);
  }

  function renderList() {
    listEl.innerHTML = DATA.emails.map(function (e, i) {
      return '<li class="mail-item' + (i === current ? " active" : "") + '" data-i="' + i + '">' +
        '<div class="who"><b>' + esc(e.from) + '</b><span class="when">' + esc(e.date.slice(5, 10)) + '</span></div>' +
        '<div class="subj">' + (i === 0 ? '<span class="dot"></span>' : "") + esc(e.subject) + '</div>' +
        '<div class="prev">' + esc(e.preview) + '</div>' +
        '</li>';
    }).join("");
  }

  function renderMail() {
    var e = DATA.emails[current];
    countEl.textContent = (current + 1) + " / " + DATA.emails.length;
    var body = e.body.map(function (p, i) {
      var cls = (i === 0 && p.indexOf("盘点人：") === 0) ? ' class="indent"' : "";
      return "<p" + cls + ">" + esc(p) + "</p>";
    }).join("");

    var html = '';
    if (MG.state.name) {
      html += '<div class="continue"><span>当前盘点人：<b>' + esc(MG.state.name) + '</b></span>' +
        '<a href="hub.html">继续盘点 →</a></div>';
    }

    html +=
      '<div class="kicker">' + esc(e.id === "commission" ? "委托确认" : "内部邮件") + '</div>' +
      '<h2 class="subject">' + esc(e.subject) + '</h2>' +
      '<div class="mail-head">' +
        '<div class="from"><b>' + esc(e.from) + '</b><span>&lt;' + esc(e.addr) + '&gt;</span></div>' +
        '<div class="date">' + esc(e.date) + '</div>' +
      '</div>' +
      '<div class="mail-body">' + body + '</div>' +
      '<div class="mail-sig">' + esc(e.signature) + '</div>';

    if (e.action === "form") {
      html +=
        '<form class="access" id="access-form" autocomplete="off">' +
          '<div class="row">' +
            '<label class="field"><span>盘点人姓名</span>' +
              '<input id="inp-name" maxlength="20" placeholder="请输入真实姓名" value="' + esc(MG.state.name) + '"></label>' +
            '<label class="field"><span>现场口令</span>' +
              '<input id="inp-code" class="mono" maxlength="12" placeholder="YJ-____"></label>' +
          '</div>' +
          '<button class="btn oxblood" type="submit">进入盘点工作台</button>' +
          '<p class="err" id="access-err"></p>' +
          '<p class="note">口令见委托正文。进入后可随时退出，盘点进度保存在本机。</p>' +
        '</form>';
    }

    readEl.innerHTML = html;

    var form = document.getElementById("access-form");
    if (form) form.addEventListener("submit", onSubmit);
    var nameInput = document.getElementById("inp-name");
    if (nameInput && !nameInput.value) nameInput.focus();
  }

  function onSubmit(ev) {
    ev.preventDefault();
    var name = (document.getElementById("inp-name").value || "").trim();
    var code = (document.getElementById("inp-code").value || "").replace(/[\s-]/g, "").toUpperCase();
    var err = document.getElementById("access-err");

    if (!name) {
      err.textContent = "请填写盘点人姓名。";
      return;
    }
    if (!/^[\u4e00-\u9fa5A-Za-z·\s]{1,20}$/.test(name)) {
      err.textContent = "姓名格式不正确，请使用中文或英文姓名。";
      return;
    }
    if (code !== "YJ1019" && code !== "1019") {
      err.textContent = "现场口令不正确。口令在委托正文里，由年份与日期组成。";
      return;
    }

    MG.state.name = name;
    MG.state.codeOk = true;
    if (!MG.state.startedAt) MG.state.startedAt = new Date().toISOString();
    MG.save();
    toast("授权通过，正在进入工作台……");
    setTimeout(function () { location.href = "hub.html"; }, 600);
  }

  listEl.addEventListener("click", function (ev) {
    var li = ev.target.closest(".mail-item");
    if (!li) return;
    current = parseInt(li.getAttribute("data-i"), 10);
    renderList();
    renderMail();
  });

  renderList();
  renderMail();
})();
