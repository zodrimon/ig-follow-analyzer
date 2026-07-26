document.addEventListener('DOMContentLoaded', () => {
  const btnCaptureFollowers = document.getElementById('btnCaptureFollowers');
  const btnCaptureFollowing = document.getElementById('btnCaptureFollowing');
  const currentModeDisplay = document.getElementById('currentModeDisplay');
  const countFollowers = document.getElementById('countFollowers');
  const countFollowing = document.getElementById('countFollowing');
  const btnCompare = document.getElementById('btnCompare');
  const btnReset = document.getElementById('btnReset');
  const resultsDiv = document.getElementById('results');

  const compareFollowLists = module.exports.compareFollowLists;

  let currentComparison = null;

  chrome.storage.local.get(['captureMode', 'followers', 'following'], (data) => {
    const mode = data.captureMode || 'followers';
    setMode(mode);
    updateCounts(data.followers?.length || 0, data.following?.length || 0);
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local') {
      if (changes.followers || changes.following) {
        chrome.storage.local.get(['followers', 'following'], (data) => {
          updateCounts(data.followers?.length || 0, data.following?.length || 0);
        });
      }
    }
  });

  function setMode(mode) {
    chrome.storage.local.set({ captureMode: mode }, () => {
      currentModeDisplay.textContent = mode === 'followers' ? 'Followers' : 'Following';
      if (mode === 'followers') {
        btnCaptureFollowers.classList.add('active');
        btnCaptureFollowing.classList.remove('active');
      } else {
        btnCaptureFollowing.classList.add('active');
        btnCaptureFollowers.classList.remove('active');
      }
    });
  }

  function updateCounts(fCount, fwCount) {
    countFollowers.textContent = fCount;
    countFollowing.textContent = fwCount;
  }

  btnCaptureFollowers.addEventListener('click', () => setMode('followers'));
  btnCaptureFollowing.addEventListener('click', () => setMode('following'));

  btnCompare.addEventListener('click', () => {
    chrome.storage.local.get(['followers', 'following'], (data) => {
      const followers = data.followers || [];
      const following = data.following || [];
      
      currentComparison = compareFollowLists(followers, following);
      renderResults(currentComparison);
    });
  });

  function renderResults(results) {
    resultsDiv.innerHTML = '';
    resultsDiv.classList.remove('hidden');

    const sections = [
      { title: 'Not Following Back', data: results.notFollowingBack },
      { title: 'Mutual', data: results.mutual },
      { title: 'Fans', data: results.fans }
    ];

    const exportDiv = document.createElement('div');
    exportDiv.className = 'export-actions';
    exportDiv.style.marginBottom = '12px';
    exportDiv.innerHTML = `
      <button id="btnExportCsv" class="btn">Export CSV</button>
      <button id="btnExportJson" class="btn">Export JSON</button>
    `;
    resultsDiv.appendChild(exportDiv);

    document.getElementById('btnExportCsv').addEventListener('click', () => exportData('csv', results));
    document.getElementById('btnExportJson').addEventListener('click', () => exportData('json', results));

    sections.forEach((sec, idx) => {
      const sectionEl = document.createElement('div');
      sectionEl.className = 'result-section';

      const header = document.createElement('div');
      header.className = 'result-header';
      header.innerHTML = `<span>${sec.title} (${sec.data.length})</span> <span>▼</span>`;
      
      const body = document.createElement('div');
      body.className = 'result-body';
      
      const filterInput = document.createElement('input');
      filterInput.type = 'text';
      filterInput.placeholder = 'Search username...';
      filterInput.style.width = '100%';
      filterInput.style.marginBottom = '8px';
      filterInput.style.padding = '4px';
      filterInput.style.boxSizing = 'border-box';
      body.appendChild(filterInput);

      const listContainer = document.createElement('div');
      body.appendChild(listContainer);

      const renderList = (filterText = '') => {
        listContainer.innerHTML = '';
        const filtered = sec.data.filter(u => u.username.toLowerCase().includes(filterText.toLowerCase()));
        filtered.forEach(u => {
          const row = document.createElement('div');
          row.className = 'user-row';
          row.innerHTML = `
            <span class="user-name">${u.username}</span>
            <span class="user-full">${u.full_name}</span>
          `;
          listContainer.appendChild(row);
        });
      };
      
      renderList();

      filterInput.addEventListener('input', (e) => {
        renderList(e.target.value);
      });

      header.addEventListener('click', () => {
        body.classList.toggle('open');
      });

      sectionEl.appendChild(header);
      sectionEl.appendChild(body);
      resultsDiv.appendChild(sectionEl);
    });
  }

  function exportData(format, data) {
    let content, mimeType, filename;
    
    if (format === 'json') {
      content = JSON.stringify(data, null, 2);
      mimeType = 'application/json';
      filename = 'instagram_analysis.json';
    } else {
      const rows = [['Category', 'PK', 'Username', 'Full Name']];
      const addRows = (category, users) => {
        users.forEach(u => rows.push([category, u.pk, u.username, u.full_name]));
      };
      addRows('Not Following Back', data.notFollowingBack);
      addRows('Mutual', data.mutual);
      addRows('Fans', data.fans);
      
      content = rows.map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
      mimeType = 'text/csv';
      filename = 'instagram_analysis.csv';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  btnReset.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all captured data?')) {
      chrome.storage.local.clear(() => {
        updateCounts(0, 0);
        resultsDiv.innerHTML = '';
        resultsDiv.classList.add('hidden');
        currentComparison = null;
        setMode('followers');
      });
    }
  });
});
