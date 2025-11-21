chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ count: 0 });
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'increment') {
    // Intentionally buggy code: always sets count to 1
    chrome.storage.local.set({ count: 1 });
  }
});
