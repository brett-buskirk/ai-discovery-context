// The "About" dialog: a plain-language answer to "what is this site?" for first-time visitors. A native
// <dialog>, so focus handling, Esc to close, and the backdrop come from the browser.
import { el, externalLink } from "./dom";

function section(title: string, ...body: (Node | string)[]): HTMLElement {
  return el("section", {}, el("h3", {}, title), ...body);
}

export function renderAbout(sourceUrl: string): { button: HTMLButtonElement; dialog: HTMLDialogElement } {
  const close = el("button", { type: "button", class: "secondary" }, "Close");
  const dialog = el(
    "dialog",
    { class: "about", "aria-labelledby": "about-title" },
    // Focusable only from script (tabindex -1), so opening the dialog can focus the heading.
    el("h2", { id: "about-title", tabindex: "-1" }, "About AI Context Discovery"),
    el(
      "p",
      {},
      "An interactive look at what an AI agent actually sends to and receives from the Claude API, one API " +
        "call at a time. Part of the AI Discovery series.",
    ),
    section(
      "The idea",
      el(
        "p",
        {},
        "The model has no memory between requests. So an agent's app sends the whole conversation on every " +
          "call: the system prompt, the tool definitions, and every earlier message and tool result. This page " +
          "shows each of those calls, and what it costs as the conversation grows.",
      ),
    ),
    section(
      "Two ways to use it",
      el(
        "ul",
        {},
        el("li", {}, el("strong", {}, "Watch a recording. "), "Free, and no API key needed. Real conversations play back step by step."),
        el(
          "li",
          {},
          el("strong", {}, "Chat live. "),
          "Paste your own Anthropic API key, pick a model, and send a message or pick a scenario. The page calls " +
            "the API straight from your browser.",
        ),
      ),
    ),
    section(
      "The agent",
      el(
        "p",
        {},
        "A simulated support agent for Northwind Outfitters, a made-up outdoor gear store. It can look up " +
          "customers and orders, list a customer's orders, issue refunds, and hand off to a human, all with " +
          "sample data. It isn't a general-purpose chatbot.",
      ),
    ),
    section(
      "What you'll see",
      el(
        "ul",
        {},
        el("li", {}, "Every API call, grouped under the message that caused it, with the exact request and response."),
        el("li", {}, "Which parts of each request were resent and which are new."),
        el("li", {}, "Tokens and cost per call and in total, from the API's own usage numbers."),
        el("li", {}, "What prompt caching changes, what a human reviewer receives on a handoff, and how models compare."),
      ),
    ),
    section(
      "Your API key",
      el(
        "p",
        {},
        "It stays in this tab's memory and is never saved; closing or reloading the page clears it. The page " +
          "loads no third-party code and can only connect to api.anthropic.com. Use a dedicated key with a low " +
          "spend limit. A short conversation costs a few cents, or a fraction of a cent on Haiku.",
      ),
    ),
    el(
      "p",
      { class: "note" },
      "Unofficial educational project, not affiliated with or endorsed by Anthropic. ",
      externalLink(sourceUrl, "Source code on GitHub"),
      ".",
    ),
    el("div", { class: "row about-actions" }, close),
  );

  const button = el("button", { type: "button", class: "secondary about-button", "aria-haspopup": "dialog" }, "About");
  button.addEventListener("click", () => {
    // showModal gives focus trapping and Esc-to-close; the attribute fallback is for environments without it.
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    // A modal moves focus to its first focusable element, which here is the source link near the bottom, so
    // the browser scrolled the dialog down to it. Focus the heading instead and start from the top, every
    // time it opens.
    dialog.querySelector<HTMLElement>("#about-title")?.focus({ preventScroll: true });
    dialog.scrollTop = 0;
  });
  close.addEventListener("click", () => {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    button.focus();
  });
  return { button, dialog };
}
