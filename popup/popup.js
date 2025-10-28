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
  renderTabs(tabs, container);
});

async function handleSearchInput(event, container) {
  const query = event.target.value.toLowerCase();
  const tabs = await browser.tabs.query({ currentWindow: true });
  const filteredTabs = tabs.filter(
    (tab) =>
      (tab.title && tab.title.toLowerCase().includes(query)) ||
      (tab.url && tab.url.toLowerCase().includes(query))
  );
  renderTabs(filteredTabs, container);
}

function renderTabs(tabs, container) {
  container.innerHTML = ""; // clear old entries

  if (tabs.length >= 10) {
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
