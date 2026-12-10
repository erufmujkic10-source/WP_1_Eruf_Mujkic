(function () {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".menu-toggle");
    if (header && toggle) {
        toggle.addEventListener("click", function () {
            var open = header.classList.toggle("open");
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
        });
    }

    var slider = document.querySelector(".slider");
    if (slider) {
        var slides = slider.querySelectorAll(".slide");
        var dots = slider.querySelectorAll(".dots span");
        var i = 0, timer;
        function show(n) {
            i = (n + slides.length) % slides.length;
            slides.forEach(function (s, k) { s.classList.toggle("on", k === i); });
            dots.forEach(function (d, k) { d.classList.toggle("on", k === i); });
        }
        function auto() { clearInterval(timer); timer = setInterval(function () { show(i + 1); }, 6000); }
        slider.querySelector(".prev").addEventListener("click", function () { show(i - 1); auto(); });
        slider.querySelector(".next").addEventListener("click", function () { show(i + 1); auto(); });
        show(0); auto();
    }
})();
