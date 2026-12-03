import { state } from "./store.js";
import { OIKOS } from "./catalog.js";

// "auto" follows the phone's light/dark setting (style.css); light/dark override it.
// Inside Oikos (same site, so same storage) the theme follows Oikos's own choice;
// where storage isn't shared (testing Oikos on this computer) the &theme= in the address is used.
export function applyTheme() {
    let t = state.settings.theme;
    if (OIKOS) {
        try { t = localStorage.getItem("byob.theme"); if (t) t = JSON.parse(t); } catch { t = null; }
        if (!t) t = new URLSearchParams(location.search).get("theme");
        t = t === "light" || t === "dark" ? t : "auto";
    }
    if (t === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.dataset.theme = t;
}
if (OIKOS) addEventListener("storage", (e) => { if (e.key === "byob.theme") applyTheme(); });
