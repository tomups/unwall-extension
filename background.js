chrome.action.onClicked.addListener((tab) => {
  if (!/^https?:\/\//.test(tab.url ?? "")) return;

  const page = new URL(tab.url);
  if (/(^|\.)unwall\.app\.?$/.test(page.hostname)) return;

  // Unwall.app treats an address without a scheme as HTTPS.
  const scheme = page.protocol === "http:" ? "http://" : "";
  const url = `https://unwall.app/${scheme}${page.host}${page.pathname}${page.search}${page.hash}`;
  chrome.tabs.update(tab.id, { url });
});
