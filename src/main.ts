import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/components.css";
import "./styles/sections.css";
import "./styles/animations.css";
import { initAnimations } from "./components/animations.ts";
import { initMobileNav } from "./components/mobile-nav.ts";
import { initFloatCta } from "./components/float-cta.ts";
import { initQuoteForm } from "./components/quote-form.ts";

document.querySelector("#y")!.textContent = String(new Date().getFullYear());
initQuoteForm();
initMobileNav();
initFloatCta();
initAnimations();
