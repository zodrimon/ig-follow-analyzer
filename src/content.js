(function() {
  // Inject the fetch/xhr hook into the main page context
  const script = document.createElement('script');
  script.src = chrome.runtime.getURL('src/injected.js');
  script.onload = function() {
    this.remove();
  };
  (document.head || document.documentElement).appendChild(script);

  // Listen for messages from the injected script and background
  window.addEventListener('message', function(event) {
    if (event.source !== window) return;

    if (event.data && event.data.type === 'IG_FOLLOW_ANALYZER_BATCH') {
      chrome.runtime.sendMessage(event.data);
    }
  });

  let uiContainer = null;

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message && message.type === 'TOGGLE_UI') {
      if (uiContainer) {
        uiContainer.style.display = uiContainer.style.display === 'none' ? 'flex' : 'none';
      } else {
        createUI();
      }
    }
  });

  function createUI() {
    uiContainer = document.createElement('div');
    uiContainer.style.position = 'fixed';
    uiContainer.style.top = '20px';
    uiContainer.style.right = '20px';
    uiContainer.style.width = '420px';
    uiContainer.style.height = '650px';
    uiContainer.style.zIndex = '2147483647'; // Max z-index
    uiContainer.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    uiContainer.style.borderRadius = '8px';
    uiContainer.style.overflow = 'hidden';
    uiContainer.style.backgroundColor = '#f8f9fa';
    uiContainer.style.display = 'flex';
    uiContainer.style.flexDirection = 'column';

    const dragHandle = document.createElement('div');
    dragHandle.style.height = '36px';
    dragHandle.style.backgroundColor = '#0095f6';
    dragHandle.style.cursor = 'move';
    dragHandle.style.display = 'flex';
    dragHandle.style.alignItems = 'center';
    dragHandle.style.padding = '0 12px';
    dragHandle.style.fontWeight = 'bold';
    dragHandle.style.fontSize = '14px';
    dragHandle.style.color = '#fff';
    dragHandle.style.userSelect = 'none';
    dragHandle.textContent = 'IG Follow Analyzer (Drag me)';
    
    const closeBtn = document.createElement('span');
    closeBtn.textContent = '×';
    closeBtn.style.marginLeft = 'auto';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.fontSize = '24px';
    closeBtn.style.lineHeight = '1';
    closeBtn.onclick = () => uiContainer.style.display = 'none';
    dragHandle.appendChild(closeBtn);

    uiContainer.appendChild(dragHandle);

    const iframe = document.createElement('iframe');
    iframe.src = chrome.runtime.getURL('src/popup.html');
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = 'none';
    iframe.style.flexGrow = '1';
    uiContainer.appendChild(iframe);

    document.body.appendChild(uiContainer);

    let isDragging = false;
    let startX, startY, initialX, initialY;

    dragHandle.addEventListener('mousedown', (e) => {
      if (e.target === closeBtn) return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      initialX = uiContainer.offsetLeft;
      initialY = uiContainer.offsetTop;
      
      iframe.style.pointerEvents = 'none'; // Prevent iframe from eating mouse events
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      uiContainer.style.left = `${initialX + dx}px`;
      uiContainer.style.top = `${initialY + dy}px`;
      uiContainer.style.right = 'auto'; // release right positioning
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
      iframe.style.pointerEvents = 'auto';
    });
  }
})();
