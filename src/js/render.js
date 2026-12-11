import { data } from "./data.js";

function renderSubSections(sub = []) {
  return sub
    .map(
      (section) => `
        <div class="p-12">
          ${section.h3 ? `<h3>${section.h3}</h3>` : ""}
          ${
            Array.isArray(section.li)
              ? `<ul>${section.li.map((item) => `<li>${item}</li>`).join("")}</ul>`
              : ""
          }
        </div>
      `
    )
    .join("");
}

function renderBlock(block) {
  if (block.type === "card") {
    const paragraphs = Array.isArray(block.p)
      ? block.p.map((text) => `<p>${text}</p>`).join("")
      : "";

    return `
      <div class="block">
        ${block.h2 ? `<h2>${block.h2}</h2>` : ""}
        <div class="surface p-24">
          ${paragraphs}
          ${renderSubSections(block.sub)}
        </div>
      </div>
    `;
  }

  return "";
}

export function renderSidebar(activeChapterKey) {
  const sidebar = document.getElementById("docs-sidebar");
  if (!sidebar) return;

  const links = Object.entries(data)
    .map(([key, chapter]) => {
      const isActive = key === activeChapterKey ? "active" : "";
      return `
        <li>
          <button type="button" class="nav-btn ${isActive}" data-chapter="${key}">
            ${chapter.title}
          </button>
        </li>
      `;
    })
    .join("");

  sidebar.innerHTML = `<nav><ul>${links}</ul></nav>`;
}

export function renderChapter(chapterKey) {
  const chapter = data[chapterKey];
  const container = document.getElementById("docs-content");

  if (!chapter || !container) return;

  container.innerHTML = chapter.blocks.map(renderBlock).join("");
  renderSidebar(chapterKey);
}

document.getElementById("docs-sidebar")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-chapter]");
  if (!btn) return;

  const chapterKey = btn.dataset.chapter;
  renderChapter(chapterKey);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const defaultChapter = Object.keys(data)[0];
if (defaultChapter) {
  renderChapter(defaultChapter);
}
