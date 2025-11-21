document.addEventListener('DOMContentLoaded', () => {
  const counterButton = document.getElementById('counter-button');
  const counterDisplay = document.getElementById('counter-display');

  // Initialize display
  chrome.storage.local.get('count', ({ count }) => {
    counterDisplay.textContent = count || 0;
  });

  // Listen for clicks
  counterButton.addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'increment' });
  });

  // Listen for storage changes
  chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'local' && changes.count) {
      counterDisplay.textContent = changes.count.newValue;
    }
  });
});
