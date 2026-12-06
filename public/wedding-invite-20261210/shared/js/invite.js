(function () {
  var root = document.documentElement;
  function unlock() {
    document.body.classList.add("opened");
    var cover = document.getElementById("cover");
    var panel = document.getElementById("panel");
    if (!cover || !panel) return;
    panel.hidden = false;
    panel.classList.add("fade-in");
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  document.addEventListener("DOMContentLoaded", function () {
    document.body.classList.add("open");
    var btn = document.getElementById("openBtn");
    if (btn) btn.addEventListener("click", unlock);
    var cover = document.getElementById("cover");
    if (cover) {
      cover.addEventListener("click", function (e) {
        if (e.target.closest("#openBtn") || e.target.closest("a")) return;
        unlock();
      });
    }
  });
})();
