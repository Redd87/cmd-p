const extensionApi = typeof browser !== "undefined" ? browser : chrome;

let searchInput;
let tabContainer;

document.addEventListener("DOMContentLoaded", async () => {
  tabContainer = document.querySelector("#tab-select");
  searchInput = document.querySelector("#tab-search");

  if (searchInput) {
    searchInput.focus();
    searchInput.addEventListener("input", handleSearchInput);
  }

  const tabs = await extensionApi.tabs.query({ currentWindow: true });
  renderTabs(tabs, tabContainer, true);
});

document.addEventListener("keydown", handleArrowNavigation);
document.addEventListener("keydown", handleEnter);

async function handleSearchInput(event) {
  if (!tabContainer) {
    return;
  }

  const query = event.target.value.toLowerCase();
  const tabs = await extensionApi.tabs.query({ currentWindow: true });
  const filteredTabs = tabs.filter(
    (tab) =>
      (tab.title && tab.title.toLowerCase().includes(query)) ||
      (tab.url && tab.url.toLowerCase().includes(query))
  );

  renderTabs(filteredTabs, tabContainer, false);
}

function handleEnter(event) {
  if (event.key !== "Enter") {
    return;
  }

  const activeElement = document.activeElement;

  activeElement.click();
  // refocus after activation, only works on the current tab, but
  // can otherwise refocus by clicking Tab
  setTimeout(() => searchInput.focus(), 0);
}

function handleArrowNavigation(event) {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") {
    return;
  }

  if (!tabContainer) {
    return;
  }

  const items = Array.from(tabContainer.querySelectorAll(".tab-item"));
  if (items.length === 0) {
    return;
  }

  event.preventDefault();

  const currentIndex = items.findIndex(
    (item) => item === document.activeElement
  );

  let nextIndex = currentIndex;
  if (currentIndex === -1) {
    nextIndex = event.key === "ArrowDown" ? 0 : items.length - 1;
  } else if (event.key === "ArrowDown") {
    nextIndex = (currentIndex + 1) % items.length;
  } else {
    nextIndex = (currentIndex - 1 + items.length) % items.length;
  }

  items[nextIndex].focus();
}

function renderTabs(tabs, container, limitToDefault) {
  if (!container) {
    return;
  }

  container.innerHTML = "";

  const visibleTabs =
    limitToDefault && tabs.length > 10 ? tabs.slice(0, 10) : tabs;

  visibleTabs.forEach((tab) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "tab-item";
    item.textContent = tab.title || tab.url;
    item.addEventListener("click", () =>
      extensionApi.tabs.update(tab.id, { active: true })
    );
    container.appendChild(item);
  });
}
