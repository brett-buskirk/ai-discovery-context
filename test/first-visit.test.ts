import { describe, expect, it, vi } from "vitest";
import { SCENARIOS } from "../src/northwind/scenarios";
import { renderApp } from "../src/ui/app";

function setup() {
  const root = document.createElement("main");
  document.body.replaceChildren(root);
  renderApp(root, { replayDelay: async () => {} });
  const panels = () => {
    const [sample, recordings] = [...root.querySelectorAll<HTMLDetailsElement>("details.sample-sheet")];
    return { sample: sample!, recordings: recordings! };
  };
  return { root, panels };
}

describe("page title", () => {
  it("says AI Context Discovery at the top", () => {
    const { root } = setup();
    expect(root.querySelector("h1")?.textContent).toBe("AI Context Discovery");
  });
});

describe("About", () => {
  it("opens a dialog that explains the site, and closes it again", () => {
    const { root } = setup();
    const button = [...root.querySelectorAll<HTMLButtonElement>("header button")].find((b) => b.textContent === "About")!;
    const dialog = root.querySelector<HTMLDialogElement>("dialog.about")!;
    expect(dialog.open).toBe(false);

    button.click();
    expect(dialog.open).toBe(true);
    expect(dialog.querySelector("h2")?.textContent).toBe("About AI Context Discovery");
    const headings = [...dialog.querySelectorAll("h3")].map((h) => h.textContent);
    expect(headings).toEqual(["The idea", "Two ways to use it", "The agent", "What you'll see", "Your API key"]);
    expect(dialog.textContent).toContain("no API key needed");
    expect(dialog.textContent).toContain("isn't a general-purpose chatbot");
    expect(dialog.querySelector("a")?.rel).toBe("noopener noreferrer");

    [...dialog.querySelectorAll("button")].find((b) => b.textContent === "Close")!.click();
    expect(dialog.open).toBe(false);
  });

  it("starts at the top every time it opens, with focus on its heading", () => {
    const { root } = setup();
    const button = [...root.querySelectorAll<HTMLButtonElement>("header button")].find((b) => b.textContent === "About")!;
    const dialog = root.querySelector<HTMLDialogElement>("dialog.about")!;
    const close = [...dialog.querySelectorAll("button")].find((b) => b.textContent === "Close")!;

    button.click();
    expect(dialog.scrollTop).toBe(0);
    expect(document.activeElement).toBe(dialog.querySelector("h2"));

    // Scrolled to the bottom and closed, then reopened: back at the top.
    dialog.scrollTop = 500;
    close.click();
    button.click();
    expect(dialog.scrollTop).toBe(0);
    expect(document.activeElement).toBe(dialog.querySelector("h2"));
  });
});

describe("dropdowns", () => {
  it("are labelled by whether they need a key, and start closed", () => {
    const { panels } = setup();
    const { sample, recordings } = panels();
    expect(sample.querySelector("summary")?.textContent).toBe("Sample data and scenarios to try (API key needed)");
    expect(recordings.querySelector("summary")?.textContent).toBe("Recorded conversations (no key needed)");
    expect(sample.open).toBe(false);
    expect(recordings.open).toBe(false);
  });

  it("close the scenario list once a scenario is picked, and still fill the message box", () => {
    const { root, panels } = setup();
    const { sample } = panels();
    sample.open = true;
    sample.querySelector<HTMLButtonElement>(".scenarios button")!.click();
    expect(sample.open).toBe(false);
    expect(root.querySelector<HTMLInputElement>("#message")!.value).toBe(SCENARIOS[0]!.prompt);
  });

  it("close the recordings list once a recording is picked, and still play it", async () => {
    const { root, panels } = setup();
    const { recordings } = panels();
    recordings.open = true;
    recordings.querySelector<HTMLButtonElement>(".recordings button")!.click();
    expect(recordings.open).toBe(false);
    await vi.waitFor(() => expect(root.querySelectorAll(".timeline .call").length).toBeGreaterThan(0));
  });
});
