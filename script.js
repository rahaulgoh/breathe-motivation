window.addEventListener("load", () => {
  const ripple = document.getElementById("ripple-overlay");
  const breathe = document.getElementById("breathe-overlay");
  const app = document.querySelector(".app");

  // Step 1: Ripple ritual
  setTimeout(() => {
    ripple.style.transition = "opacity 0.3s ease-out";
    ripple.style.opacity = "0";

    setTimeout(() => {
      ripple.remove();

      // Step 2: Show BREATHE
      breathe.style.transition = "opacity 0.5s ease-in";
      breathe.style.opacity = "1";

      // Step 3: Hold the breath
      setTimeout(() => {
        breathe.style.transition = "opacity 0.5s ease-out";
        breathe.style.opacity = "0";

        setTimeout(() => {
          breathe.remove();

          // Step 4: Reveal Home
          app.style.transition = "opacity 0.5s ease-out";
          app.style.opacity = "1";
          app.style.transform = "translateY(0)";

        }, 500);

      }, 1200);

    }, 500);
  }, 1900);
});
