(function() {
  const originalFetch = window.fetch;
  const originalXHR = window.XMLHttpRequest;

  window.fetch = async function(...args) {
    const response = await originalFetch.apply(this, args);
    
    const clone = response.clone();
    
    const url = typeof args[0] === 'string' ? args[0] : (args[0] && args[0].url ? args[0].url : '');
    
    const match = url.match(/\/api\/v1\/friendships\/.+\/(followers|following)\//);
    if (match) {
      const type = match[1];
      console.log(`IG Follow Analyzer: Intercepted fetch for ${type}`);
      
      clone.json().then(data => {
        if (data && data.users) {
          const extractedUsers = data.users.map(u => ({
            pk: u.pk,
            username: u.username,
            full_name: u.full_name,
            is_private: u.is_private,
            is_verified: u.is_verified
          }));
          
          window.postMessage({
            type: 'IG_FOLLOW_ANALYZER_BATCH',
            payload: {
              listType: type,
              users: extractedUsers,
              has_more: data.has_more,
              next_max_id: data.next_max_id
            }
          }, '*');
        }
      }).catch(err => {
        console.error('IG Follow Analyzer: Error parsing fetch response', err);
      });
    }

    return response;
  };

  class PatchedXHR extends originalXHR {
    constructor() {
      super();
      this.addEventListener('load', function() {
        if (!this.responseURL) return;
        const match = this.responseURL.match(/\/api\/v1\/friendships\/.+\/(followers|following)\//);
        if (match) {
          const type = match[1];
          console.log(`IG Follow Analyzer: Intercepted XHR for ${type}`);
          try {
            const data = JSON.parse(this.responseText);
            if (data && data.users) {
              const extractedUsers = data.users.map(u => ({
                pk: u.pk,
                username: u.username,
                full_name: u.full_name,
                is_private: u.is_private,
                is_verified: u.is_verified
              }));
              
              window.postMessage({
                type: 'IG_FOLLOW_ANALYZER_BATCH',
                payload: {
                  listType: type,
                  users: extractedUsers,
                  has_more: data.has_more,
                  next_max_id: data.next_max_id
                }
              }, '*');
            }
          } catch (err) {
            console.error('IG Follow Analyzer: Error parsing XHR response', err);
          }
        }
      });
    }
  }

  window.XMLHttpRequest = PatchedXHR;
})();
