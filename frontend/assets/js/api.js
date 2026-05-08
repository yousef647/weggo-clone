// assets/js/api.js
(function () {
  const USE_MOCK = false;        // Must be false
  const API_BASE_URL = "http://localhost:5000";   // Important

  async function fetchJson(url) {
    try {
      console.log("Fetching:", url);   // For debugging
      const res = await fetch(url, { 
        headers: { "Accept": "application/json" },
        credentials: "include"
      });
      
      if (!res.ok) {
        console.error("API Error:", res.status, res.statusText);
        throw new Error(`HTTP ${res.status}`);
      }
      
      return await res.json();
    } catch (err) {
      console.error("Fetch failed:", err);
      throw err;
    }
  }

  window.WeggoAPI = {
    async getCategories() {
      if (USE_MOCK) return window.WEGGO_MOCK.categories;
      return fetchJson(`${API_BASE_URL}/api/categories`);
    },

    async getFeed(tab) {
      if (USE_MOCK) return window.WEGGO_MOCK.feeds[tab] || [];
      return fetchJson(`${API_BASE_URL}/api/feed?tab=${encodeURIComponent(tab)}`);
    },

    async getPremium() {
      if (USE_MOCK) return window.WEGGO_MOCK.premium;
      return fetchJson(`${API_BASE_URL}/api/premium`);
    }
  };

  console.log("✅ WeggoAPI initialized with real backend");
})();