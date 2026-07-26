(function() {
  // Inject the fetch/xhr hook into the main page context
  const script = document.createElement('script');
  script.src = chrome.runtime.getURL('src/injected.js');
  script.onload = function() {
    this.remove();
  };
  (document.head || document.documentElement).appendChild(script);

  // Listen for messages from the injected script
  window.addEventListener('message', function(event) {
    // We only accept messages from ourselves
    if (event.source !== window) return;

    if (event.data && event.data.type === 'IG_FOLLOW_ANALYZER_BATCH') {
      // Relay to the background script
      chrome.runtime.sendMessage(event.data);
    }
  });
})();
