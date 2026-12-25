
(function () {
    "use strict";

    var counters = document.querySelectorAll(".counter-count");
    var section = document.querySelector(".info-wrapper");

    if (!counters.length || !section) {
        return;
    }

    var animationFrame = null;
    var isVisible = false;

    function startCounters() {
        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
        }

        counters.forEach(function (counter) {
            counter.textContent = "0";
        });

        var duration = 2200;
        var startTime = null;

        function animateCounter(timestamp) {
            if (!startTime) {
                startTime = timestamp;
            }

            var progress = Math.min(
                (timestamp - startTime) / duration,
                1
            );

            var easedProgress = 1 - Math.pow(1 - progress, 3);

            counters.forEach(function (counter) {
                var target = parseInt(counter.dataset.target, 10);

                var value = Math.floor(target * easedProgress);

                counter.textContent = value.toLocaleString("en-US");
            });

            if (progress < 1 && isVisible) {
                animationFrame = requestAnimationFrame(animateCounter);
            } else {
                animationFrame = null;
            }
        }

        animationFrame = requestAnimationFrame(animateCounter);
    }

    function resetCounters() {
        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }

        counters.forEach(function (counter) {
            counter.textContent = "0";
        });
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {

            if (entry.isIntersecting && !isVisible) {
                isVisible = true;
                startCounters();
            }

            else if (!entry.isIntersecting && isVisible) {
                isVisible = false;
                resetCounters();
            }

        });
    }, {
        threshold: 0.2
    });

    observer.observe(section);

})();


(function () {
    "use strict";

    var min = document.getElementById("priceMin");
    var max = document.getElementById("priceMax");

    var minValue = document.getElementById("priceMinValue");
    var maxValue = document.getElementById("priceMaxValue");

    if (!min || !max || !minValue || !maxValue) {
        return;
    }

    var range = min.parentElement;
    var priceGap = 100;

    function updatePrice(event) {
        var low = Number(min.value);
        var high = Number(max.value);

        if (high - low < priceGap) {
            if (event && event.target === min) {
                low = high - priceGap;
            } else {
                high = low + priceGap;
            }
        }

        if (high > Number(max.max)) {
            high = Number(max.max);
            low = high - priceGap;
        }

        if (low < Number(min.min)) {
            low = Number(min.min);
            high = low + priceGap;
        }

        min.value = low;
        max.value = high;

        var lowPercent = (low / Number(min.max)) * 100;
        var highPercent = (high / Number(max.max)) * 100;

        range.style.setProperty("--low", lowPercent + "%");
        range.style.setProperty("--high", highPercent + "%");

        minValue.textContent = "$" + low.toLocaleString("en-US");
        maxValue.textContent = "$" + high.toLocaleString("en-US");

        min.style.zIndex = low > Number(min.max) / 2 ? "3" : "2";
        max.style.zIndex = "2";
    }

    min.addEventListener("input", updatePrice);
    max.addEventListener("input", updatePrice);

    updatePrice();

})();