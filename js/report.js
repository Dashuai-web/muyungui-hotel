/* 盘点表 */
(function () {
  if (!MG.requireName("")) return;

  var D = window.MG_DATA;
  var form = document.getElementById("report-form");
  var locked = document.getElementById("locked-panel");
  var success = document.getElementById("success");
  var errEl = document.getElementById("form-err");
  var toastEl = document.getElementById("toast");
  var toastTimer = null;

  document.getElementById("rep-name").textContent = MG.name();

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 2600);
  }

  function showLocked() {
    var p = MG.progress();
    var miss = [];
    if (p.act1.done < 4) miss.push("建筑与设备（" + p.act1.done + " / 4）");
    if (p.act2.done < 8) miss.push("线上资产（" + p.act2.done + " / 8）");
    if (p.act3.done < 7) miss.push("遗留物（" + p.act3.done + " / 7）");
    document.getElementById("missing-list").innerHTML = miss.map(function (m) {
      return "<li>" + m + "</li>";
    }).join("");
    locked.classList.remove("hide");
    form.classList.add("hide");
    document.getElementById("rep-state").textContent = "未完成";
  }

  if (!MG.allDone()) {
    showLocked();
  } else {
    locked.classList.add("hide");
    form.classList.remove("hide");
    document.getElementById("rep-state").textContent = "待提交";
    if (MG.state.report.done) {
      form.classList.add("hide");
      success.classList.remove("hide");
      document.getElementById("rep-state").textContent = "已核对";
    }
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var layers = parseInt(document.getElementById("inp-layers").value, 10);
    var objects = parseInt(document.getElementById("inp-objects").value, 10);
    var persons = parseInt(document.getElementById("inp-persons").value, 10);
    var ok = true;

    if (layers !== 19) {
      errEl.textContent = "层数不对。平面图上是 18 层，但电梯面板上多一个没有标注的按钮。";
      ok = false;
    } else if (objects !== 7) {
      errEl.textContent = "遗留物件数不对。失物柜有几个抽屉？";
      ok = false;
    } else if (persons !== 8) {
      errEl.textContent = "人数不对。旧页的「婚礼当晚在店人员」名单，最后一行是谁？";
      ok = false;
    }

    if (!ok) return;

    errEl.textContent = "";
    form.classList.add("hide");
    success.classList.remove("hide");
    document.getElementById("rep-state").textContent = "已核对";
    success.scrollIntoView({ behavior: "smooth", block: "start" });
    toast("三个数字都对上了。");
  });

  document.querySelectorAll(".ending-choice").forEach(function (b) {
    b.addEventListener("click", function () {
      var ending = b.getAttribute("data-ending");
      MG.state.report.done = true;
      MG.state.report.ending = ending;
      MG.save();
      location.href = "ending/" + ending + ".html";
    });
  });
})();
