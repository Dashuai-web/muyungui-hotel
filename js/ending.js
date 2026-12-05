/* 结局渲染 */
(function () {
  var key = document.body.getAttribute("data-ending");
  var d = window.MG_DATA.endings[key];
  if (!d) return;

  var chars = { close: "拆", archive: "留", inherit: "接", return: "归" };

  document.getElementById("ending-kicker").textContent = d.kicker;
  document.getElementById("ending-title").textContent = d.title;
  document.getElementById("ending-char").textContent = chars[key] || "终";
  document.getElementById("ending-text").innerHTML = d.paragraphs.map(function (p) {
    return "<p>" + p + "</p>";
  }).join("");
  document.getElementById("ending-name").textContent = MG.name();

  document.getElementById("btn-restart").addEventListener("click", function () {
    if (window.confirm("重新开始会清空本机的全部盘点记录，确定吗？")) {
      MG.reset();
      location.href = "../index.html";
    }
  });
})();
