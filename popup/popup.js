// popup/popup.js
document.addEventListener("DOMContentLoaded", async () => {
  const container = document.querySelector("#tab-select");
  const tabs = await browser.tabs.query({ currentWindow: true });

  renderTabs(tabs, container);
});

const searchInput = document.querySelector("#tab-search");
searchInput.addEventListener("input", async (event) => {
  const query = event.target.value.toLowerCase();
  const container = document.querySelector("#tab-select");

  const tabs = await browser.tabs.query({ currentWindow: true });

  filteredTabs = tabs.filter(
    (tab) =>
      (tab.title && tab.title.toLowerCase().includes(query)) ||
      (tab.url && tab.url.toLowerCase().includes(query))
  );
  renderTabs(filteredTabs, container);
});

function renderTabs(tabs, container) {
  container.innerHTML = ""; // clear old entries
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
