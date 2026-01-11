(function () {
  "use strict";

  function removeVGPlusArticles() {
    let removedCount = 0;

    document
      .querySelectorAll('[skinicon*="pluss"], [skinIcon*="pluss"]')
      .forEach((el) => {
        el.remove();
        removedCount++;
      });

    document.querySelectorAll("article").forEach((article) => {
      if (article.querySelector('img[src*="pluss.svg"]')) {
        article.remove();
        removedCount++;
      }
    });

    document
      .querySelectorAll('.advertory, [class*="advertory"], div.advertory')
      .forEach((el) => {
        el.remove();
        removedCount++;
      });

    document.querySelectorAll("a, button").forEach((el) => {
      const text = el.textContent || "";

      if (text.includes("VG+") || text.includes("VG +")) {
        if (el.textContent.length < 50) {
          el.remove();
          removedCount++;
        }
      }
    });

    if (removedCount > 0) {
      console.log(`VG+ Fjerner: Fjernet ${removedCount} elementer`);
    }
  }

  function init() {
    removeVGPlusArticles();
    setTimeout(removeVGPlusArticles, 50);
    setTimeout(removeVGPlusArticles, 200);
    setTimeout(removeVGPlusArticles, 500);
    setTimeout(removeVGPlusArticles, 1000);
  }

  if (document.body) {
    init();
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }

  let timeout;
  const observer = new MutationObserver(() => {
    clearTimeout(timeout);
    timeout = setTimeout(removeVGPlusArticles, 30);
  });

  function startObserver() {
    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.body) {
    startObserver();
  } else {
    document.addEventListener("DOMContentLoaded", startObserver);
  }

  console.log("VG+ Fjerner: Aktivert");
})();
