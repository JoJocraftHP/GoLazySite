/**
 * Runs before the first paint of every page. The picture of the game you tapped travels into its page, and back again
 * with the browser's back button, where the browser knows view transitions between documents. Others just open the page.
 */
export const TRAVEL = `(() => {
  const early = new Set();
  let named = null;

  function tile(address) {
    const path = new URL(address, location.href).pathname;

    return [...document.querySelectorAll('a.tile[href="' + path + '"] .tile__picture')].find((picture) => {
      const box = picture.getBoundingClientRect();
      return box.bottom > 0 && box.top < innerHeight;
    });
  }

  function forget() {
    if (named) {
      named.style.viewTransitionName = "";
      named = null;
    }

    document.documentElement.classList.remove("travels");
  }

  function send(address, transition) {
    forget();
    named = tile(address) ?? null;

    if (named) {
      named.style.viewTransitionName = "game-picture";
      document.documentElement.classList.add("travels");
      transition.finished.then(forget, forget);
    }
  }

  function load(event) {
    const wide = event.target.closest?.("a.tile")?.dataset.wide;

    if (wide && !early.has(wide)) {
      early.add(wide);
      new Image().src = wide;
    }
  }

  addEventListener("pageswap", ({ viewTransition, activation }) => {
    if (viewTransition && activation?.navigationType === "push" && activation.entry?.url) {
      send(activation.entry.url, viewTransition);
    }
  });

  addEventListener("pagereveal", ({ viewTransition }) => {
    const activation = window.navigation?.activation;

    if (viewTransition && activation?.navigationType === "traverse" && activation.from?.url) {
      send(activation.from.url, viewTransition);
    }
  });

  document.addEventListener("pointerover", load, { passive: true });
  document.addEventListener("touchstart", load, { passive: true });
})();`;

/** Chrome fetches a game's page while the finger or pointer is still on its picture. */
export const AHEAD = JSON.stringify({ prefetch: [{ where: { selector_matches: "a.tile" }, eagerness: "moderate" }] });
