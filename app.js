const results = [
  {
    type: "FDX",
    source: "Moonwater / Draft 04",
    title: "Diner scene matches an important character pattern",
    body: "Maya uses humor to avoid showing grief in three late-night scenes. The workspace connects this moment to the project note: \"comedy first, pain second, never reversed.\"",
    confidence: 94,
  },
  {
    type: "Lyrics",
    source: "Songs / In Bloom",
    title: "Newest chorus carries the same emotional contrast",
    body: "The chorus uses bright surface language with darker subtext underneath, making it a useful reference for the character's voice.",
    confidence: 88,
  },
  {
    type: "PDF",
    source: "Character Bible",
    title: "Timeline mismatch found before the next draft pass",
    body: "The screenplay says the father left in 2008. The character bible says 2011. The workspace flags the conflict before it becomes a continuity issue.",
    confidence: 81,
  },
];

const library = [
  ["Screenplays", "18 files", "Final Draft, Fountain, PDF"],
  ["Lyrics", "302 files", "Songs, hooks, album notes"],
  ["Research", "74 files", "PDFs, web clips, transcripts"],
  ["Mood Boards", "41 boards", "Images, references, palettes"],
];

const memories = [
  ["Voice rule", "Lead characters deflect pain with precise jokes. Do not make the humor random; it should protect a wound."],
  ["Canon", "The Moonwater timeline treats 2008 as the emotional rupture year unless the writer explicitly revises it."],
  ["Taste", "Prefer grounded, tactile descriptions over abstract emotional labeling in scene action."],
  ["Workflow", "When editing .fdx files, propose changes as reviewable patches before touching the source draft."],
];

const modules = [
  ["Files", "Local Folder Access", "Choose which project folders are searchable and which files can be edited."],
  ["Search", "Creative Recall", "Find scenes, lyrics, research notes, image references, and outlines by meaning, not filename."],
  ["Review", "Human Approval", "Every suggested change is shown clearly before it is accepted into the draft."],
  ["Drafts", "Screenplay Formatting", "Preserve scene headings, character names, dialogue blocks, notes, and revision structure."],
  ["Memory", "Creative Preferences", "Keep durable project rules, canon, voice notes, and accepted or rejected edit patterns."],
  ["Export", "Delivery Ready", "Prepare approved updates for Final Draft, PDFs, outlines, and client-facing review packets."],
];

const resultGrid = document.querySelector("#resultsGrid");
const libraryGrid = document.querySelector("#libraryGrid");
const memoryList = document.querySelector("#memoryList");
const moduleGrid = document.querySelector("#moduleGrid");
const indexedCount = document.querySelector("#indexedCount");

function renderResults(items = results) {
  resultGrid.innerHTML = items
    .map(
      (item) => `
        <article class="card">
          <div class="card-top">
            <span class="type">${item.type}</span>
            <span>${item.source}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.body}</p>
          <div class="confidence" aria-label="${item.confidence}% confidence">
            <span style="width: ${item.confidence}%"></span>
          </div>
        </article>
      `
    )
    .join("");
}

function renderLibrary() {
  libraryGrid.innerHTML = library
    .map(
      ([name, count, detail]) => `
        <article class="library-tile">
          <span>${detail}</span>
          <strong>${count}</strong>
          <p>${name}</p>
        </article>
      `
    )
    .join("");
}

function renderMemory() {
  memoryList.innerHTML = memories
    .map(
      ([title, body]) => `
        <article class="memory-item">
          <h3>${title}</h3>
          <p>${body}</p>
        </article>
      `
    )
    .join("");
}

function renderModules() {
  moduleGrid.innerHTML = modules
    .map(
      ([label, title, body]) => `
        <article class="module">
          <strong>${label}</strong>
          <h3>${title}</h3>
          <p>${body}</p>
        </article>
      `
    )
    .join("");
}

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((panel) => panel.classList.remove("active"));
    button.classList.add("active");
    document.querySelector(`#${button.dataset.panel}`).classList.add("active");
  });
});

document.querySelector("#searchButton").addEventListener("click", () => {
  const query = document.querySelector("#queryInput").value.trim();
  const customized = results.map((item, index) => ({
    ...item,
    body:
      index === 0 && query
        ? `Matched your search against scenes, dialogue, lyrics, and saved project memory. ${item.body}`
        : item.body,
  }));
  renderResults(customized);
});

document.querySelector("#runIndex").addEventListener("click", () => {
  let current = 14280;
  const target = 15136;
  const timer = window.setInterval(() => {
    current += 107;
    indexedCount.textContent = Math.min(current, target).toLocaleString();
    if (current >= target) window.clearInterval(timer);
  }, 80);
});

document.querySelector("#applyEdit").addEventListener("click", (event) => {
  event.currentTarget.textContent = "Update approved";
  event.currentTarget.disabled = true;
});

document.querySelector("#openBrief").addEventListener("click", () => {
  document.querySelector("#briefDialog").showModal();
});

renderResults();
renderLibrary();
renderMemory();
renderModules();
