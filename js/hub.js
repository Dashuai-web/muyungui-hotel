/* 工作台 */
(function () {
  if (!MG.requireName("")) return;

  var nameEl = document.getElementById("hub-name");
  var toastEl = document.getElementById("toast");
  var toastTimer = null;

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 2400);
  }

  function pct(p) { return Math.round(p.done / p.total * 100); }

  function render() {
    nameEl.textContent = MG.name();
    var p = MG.progress();

    [1, 2, 3].forEach(function (n) {
      var key = "act" + n;
      var item = p[key];
      document.getElementById("bar-" + n).style.width = pct(item) + "%";
      document.getElementById("cnt-" + n).textContent = item.done + " / " + item.total;
      var tag = document.getElementById("tag-" + n);
      if (item.done >= item.total) {
        tag.textContent = "已完成";
        tag.className = "tag green";
      } else if (item.done > 0) {
        tag.textContent = "进行中";
        tag.className = "tag";
      } else {
        tag.textContent = "未开始";
        tag.className = "tag";
      }
    });

    var link = document.getElementById("report-link");
    var state = document.getElementById("report-state");
    var hint = document.getElementById("report-hint");
    if (MG.allDone()) {
      link.classList.remove("locked");
      link.classList.add("ready");
      state.textContent = "已解锁";
      hint.textContent = "三部分已完成。填写层数、遗留物件数与当晚在店人数，提交盘点表。";
    } else {
      link.classList.add("locked");
      link.classList.remove("ready");
      state.textContent = "未解锁";
      var miss = [];
      if (p.act1.done < p.act1.total) miss.push("建筑");
      if (p.act2.done < p.act2.total) miss.push("线上");
      if (p.act3.done < p.act3.total) miss.push("遗留物");
      hint.textContent = "还差：" + miss.join("、") + "。三部分完成后解锁。";
    }

    renderNotes();
  }

  function renderNotes() {
    var s = MG.state;
    var list = [];

    if (s.act1.log) list.push({ t: "电梯日志：23:47，七个人上了十九楼；23:52，六个人下来。", m: "A · 日志" });
    if (s.act1.manual) list.push({ t: "复位顺序：9 → 1 → 18 → 按住空白键。十九楼不在平面图上。", m: "A · 手册" });
    if (s.act1.floor19) list.push({ t: "十九楼是一间客厅。婚纱照里只有新娘，没有新郎。", m: "A · 现场" });
    if (s.act1.photo) list.push({ t: "照片背后：八个人在楼梯上，最边上那个的脸被刮掉了。", m: "A · 取证" });
    if (s.act1.calendar) list.push({ t: "日历：每年 10 月 19 日都画了圈；2026 年写着「盘点」。", m: "A · 取证" });
    if (s.act1.phone) list.push({ t: "电话录音：03:17，一个女声说「妈，我到了」。", m: "A · 取证" });
    if (s.act2.read.length) list.push({ t: "OTA：已读 " + s.act2.read.length + " / 7 条评价。评价都写在每年 10 月 19 日。", m: "B · 评价" });
    if (s.act2.hidden) list.push({ t: "第八条评价：明天有人来盘点。请把灯留着。", m: "B · 评价" });
    if (s.act2.sites.length) list.push({ t: "线上资产：已查看 " + s.act2.sites.length + " / 6 个平台。", m: "B · 平台" });
    if (s.act3.returned.length) list.push({ t: "失物柜：已归还 " + s.act3.returned.length + " / 7 件。", m: "C · 归还" });
    if (s.act3.complete) list.push({ t: "房卡回到沈云归手里。她说：七个人，八把椅子。", m: "C · 房卡" });

    var ul = document.getElementById("note-list");
    if (!list.length) {
      ul.innerHTML = '<li class="empty">还没有记下什么。先去 A 栋，按一次电梯。</li>';
      return;
    }
    ul.innerHTML = list.map(function (n) {
      return "<li>" + n.t + '<span class="note-time">' + n.m + "</span></li>";
    }).join("");
  }

  document.getElementById("report-link").addEventListener("click", function (ev) {
    if (!MG.allDone()) {
      ev.preventDefault();
      toast("盘点表还没解锁：建筑、线上、遗留物三部分都要完成。");
    }
  });

  document.getElementById("btn-reset").addEventListener("click", function () {
    if (window.confirm("确定清空本机盘点进度？姓名和所有记录都会被删除。")) {
      MG.reset();
      location.href = "index.html";
    }
  });

  render();
})();
