import { initNavigation } from "./navigation.js";
import { initCapabilities } from "./capabilities.js";
import { initEngraving } from "./engraving.js";
import { initReveals } from "./reveal.js";

// Module scripts run after the HTML is parsed, so each feature can bind directly.
initNavigation();
initCapabilities();
initEngraving();
initReveals();

const topLinks = document.querySelectorAll('a[href="/"]');
topLinks.forEach(elem => {
  elem.addEventListener('click', event => {
    event.preventDefault();
    scroll(0, 0);
    history.replaceState(null, null, new URL(location.pathname, location.origin).toString());
  });
});

document.getElementById("copyright-year").textContent = new Date().getFullYear();
