/* 两个站点地址：本地开发用 8091 / 8092，线上用自定义域名 + github.io */
window.MG_SITES = (function () {
  var h = location.hostname;
  var local = h === "localhost" || h === "127.0.0.1";
  return local ? {
    official: "http://localhost:8091",
    external: "http://localhost:8092"
  } : {
    official: "https://muyunguihotel.top",
    external: "https://dashuai-web.github.io/muyungui-hotel"
  };
})();
