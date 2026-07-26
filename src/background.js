chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message && message.type === 'IG_FOLLOW_ANALYZER_BATCH') {
    const payload = message.payload;
    const listType = payload.listType; // 'followers' or 'following'
    const incomingUsers = payload.users || [];
    
    if (incomingUsers.length === 0) return;

    // Get current capture mode if set, or just use listType
    chrome.storage.local.get(['captureMode', listType], (result) => {
      const captureMode = result.captureMode;
      // If a mode is explicitly set and it doesn't match the incoming data, ignore it
      if (captureMode && captureMode !== listType && captureMode !== 'both') {
        return;
      }

      const existingUsers = result[listType] || [];
      const userMap = new Map();
      
      // Load existing users into map to deduplicate by pk
      existingUsers.forEach(u => userMap.set(String(u.pk), u));
      
      // Add incoming users
      incomingUsers.forEach(u => userMap.set(String(u.pk), u));
      
      const updatedUsers = Array.from(userMap.values());
      
      chrome.storage.local.set({ [listType]: updatedUsers }, () => {
        console.log(`IG Follow Analyzer: Saved ${updatedUsers.length} total users to ${listType}`);
      });
    });
  }
});

chrome.action.onClicked.addListener((tab) => {
  chrome.tabs.sendMessage(tab.id, { type: 'TOGGLE_UI' }).catch(() => {
    console.log('IG Follow Analyzer: Could not send toggle message, page might not be fully loaded.');
  });
});
