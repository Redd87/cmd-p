// popup/popup.js
document.addEventListener("DOMContentLoaded", async () => {
  const container = document.querySelector("#tab-select");
  const searchInput = document.querySelector("#tab-search");

  if (searchInput) {
    searchInput.focus();
    searchInput.addEventListener("input", (event) =>
      handleSearchInput(event, container)
    );
  }

  const tabs = await browser.tabs.query({ currentWindow: true });
  renderTabs(tabs, container, true);
});

document.addEventListener("keydown", (e) => {
  if (!(e.key === "ArrowDown" || e.key === "ArrowUp")) return;
  const container = document.querySelector("#tab-select");
  const items = container.querySelectorAll(".tab-item");
  if (items.length === 0) return;

  let focusedIndex = -1;
  items.forEach((item, index) => {
    if (item === document.activeElement) {
      focusedIndex = index;
    }
  });

  if (e.key === "ArrowDown") {
    focusedIndex = (focusedIndex + 1) % items.length;
  } else if (e.key === "ArrowUp") {
    focusedIndex = (focusedIndex - 1 + items.length) % items.length;
  }

  items[focusedIndex].focus();
});

async function handleSearchInput(event, container) {
  const query = event.target.value.toLowerCase();
  const tabs = await browser.tabs.query({ currentWindow: true });
  const filteredTabs = tabs.filter(
    (tab) =>
      (tab.title && tab.title.toLowerCase().includes(query)) ||
      (tab.url && tab.url.toLowerCase().includes(query))
  );
  renderTabs(filteredTabs, container, false);
}

function renderTabs(tabs, container, limit) {
  container.innerHTML = ""; // clear old entries

  if (limit && tabs.length >= 10) {
    tabs = tabs.slice(0, 10);
  }

  tabs.forEach((tab) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "tab-item";
    item.textContent = tab.title || tab.url;
    item.addEventListener("click", () =>
      browser.tabs.update(tab.id, { active: true })
    );
    container.appendChild(item);
  });
}
