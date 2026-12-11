import { data } from "./data.js";

function renderSubSections(sub = []) {
  return sub
    .map(
      (section) => `
        <div class="p-12">
          ${section.h3 ? `<h3>${section.h3}</h3>` : ""}
          ${Array.isArray(section.li)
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
      ? block.p.map((text) => `<p>${text}</p>`).join("") : "";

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

export function renderChapter(chapterKey) {
  const chapter = data[chapterKey];
  const container = document.getElementById("docs-content");

  if (!chapter) return;

  container.innerHTML = chapter.blocks.map(renderBlock).join("");
}

renderChapter("intro");
