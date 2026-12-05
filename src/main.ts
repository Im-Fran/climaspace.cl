import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/components.css";
import "./styles/sections.css";
import { initQuoteForm } from "./components/quote-form.ts";

document.querySelector("#y")!.textContent = String(new Date().getFullYear());
initQuoteForm();
