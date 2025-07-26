    const data = [
      {
        id: 1,
        title: "Beyond Earth",
        year: 2019,
        category: "Movie",
        rating: "PG",
        trending: true,
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/2863e92d-7e2c-472b-93ff-19f801eff6b9.png",
        description: "A stunning sci-fi journey beyond our planet."
      },
      {
        id: 2,
        title: "Bottom Gear",
        year: 2021,
        category: "Movie",
        rating: "PG",
        trending: true,
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/7f872635-b4fa-4022-9a67-44c0de763bd6.png",
        description: "High-speed automotive adventures and thrills."
      },
      {
        id: 3,
        title: "Undiscovered Cities",
        year: 2019,
        category: "TV Series",
        rating: "E",
        trending: true,
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/be6b82eb-ad00-4273-a7e5-88fe6d4d8b94.png",
        description: "Exploring hidden and lesser-known cities around the world."
      },
      {
        id: 4,
        title: "The Great Lands",
        year: 2019,
        category: "Movie",
        rating: "PG",
        trending: false,
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c5dfc079-7d36-4ab3-87a4-819f65c86aa9.png",
        description: "Majestic landscapes and natural wonders."
      },
      {
        id: 5,
        title: "The Diary",
        year: 2019,
        category: "TV Series",
        rating: "PG",
        trending: false,
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/828ee0c7-e0df-436d-8639-aca777d685bd.png",
        description: "Life stories captured in a personal diary format."
      },
      {
        id: 6,
        title: "Earth's Untouched",
        year: 2017,
        category: "Movie",
        rating: "18+",
        trending: false,
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/36d86ada-e0cd-423e-a698-1e967243cd95.png",
        description: "Raw and unfiltered look at untouched nature."
      },
      {
        id: 7,
        title: "No Land Beyond",
        year: 2019,
        category: "Movie",
        rating: "E",
        trending: false,
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f1211fab-8f45-4b1b-a47e-f556cf1af656.png",
        description: "A personal journey beyond borders."
      },
      {
        id: 8,
        title: "During The Hunt",
        year: 2016,
        category: "TV Series",
        rating: "PG",
        trending: false,
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/4257c6e3-43f0-48d3-a90d-034c508092ed.png",
        description: "Tracking animal behavior in the wild."
      },
      {
        id: 9,
        title: "Autosecret The Series",
        year: 2016,
        category: "Movie",
        rating: "PG",
        trending: false,
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/774949d4-ecb4-43af-b871-3769360e516c.png",
        description: "Automotive mystery drama."
      },
      {
        id: 10,
        title: "Some Answer II",
        year: 2017,
        category: "Movie",
        rating: "E",
        trending: false,
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/78a5a3ac-8147-4838-846c-74ba90260dcf.png",
        description: "Sequel to a mysterious story."
      },
      {
        id: 11,
        title: "Below Echo",
        year: 2016,
        category: "TV Series",
        rating: "PG",
        trending: false,
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/79adae9b-1f92-402b-b128-e6ea80308dba.png",
        description: "Exploration of underground worlds."
      }
    ];

    let appState = {
      currentPage: 'home',
      bookmarks: new Set(),
      searchQuery: '',
      isLoggedIn: false,
      username: ''
    };

    function loadBookmarks() {
      const saved = localStorage.getItem(`bookmarks_${appState.username}`);
      if (saved) {
        try {
          const arr = JSON.parse(saved);
          appState.bookmarks = new Set(arr);
        } catch {}
      }
    }

    function saveBookmarks() {
      if (appState.isLoggedIn) {
        const arr = Array.from(appState.bookmarks);
        localStorage.setItem(`bookmarks_${appState.username}`, JSON.stringify(arr));
      }
    }

    function createBookmarkIcon(id, isBookmarked) {
      const fillColor = isBookmarked ? 'white' : 'none';
      const strokeColor = isBookmarked ? '#000000cc' : 'white';
      const svg = `
        <svg 
          data-id="${id}" 
          class="bookmark-icon ${isBookmarked ? 'bookmarked' : ''}" 
          xmlns="http://www.w3.org/2000/svg" 
          width="12" height="14" 
          viewBox="0 0 12 14" 
          fill="${fillColor}" 
          stroke="${strokeColor}" 
          stroke-width="1.5"
          stroke-linejoin="round" 
          stroke-linecap="round"
          role="img" 
          aria-label="Bookmark"
          tabindex="0"
          >
          <path d="M10 0H2C1.46957 0 0.960859 0.210714 0.585786 0.585786C0.210714 0.960859 0 1.46957 0 2V14L6 11L12 14V2C12 1.46957 11.7893 0.960859 11.4142 0.585786C11.0391 0.210714 10.5304 0 10 0Z"/>
        </svg>`;
      return svg;
    }

    function escapeHTML(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }

    function createMediaCard(item, largeCard = false) {
      const isBookmarked = appState.bookmarks.has(item.id);
      const bookmarkSVG = createBookmarkIcon(item.id, isBookmarked);
      const year = escapeHTML(item.year);
      const category = escapeHTML(item.category);
      const rating = escapeHTML(item.rating);
      const title = escapeHTML(item.title);
      const altText = `${title} - ${year} - ${category}, rating ${rating}`;
      return `
        <article
          class="${largeCard ? 'w-[26rem] min-w-[26rem] md:w-[30rem] md:min-w-[30rem] rounded-xl overflow-hidden relative cursor-pointer group' : 'w-52 min-w-[13rem] rounded-lg overflow-hidden relative cursor-pointer group'} bg-[#161D2F]"
          tabindex="0"
          aria-label="${title}, released in ${year}, category ${category}, rating ${rating}"
          data-id="${item.id}"
        >
          <img 
            src="${item.image}" 
            alt="${altText}" 
            class="object-cover w-full h-40 md:h-48 group-hover:brightness-90 transition duration-300" 
            loading="lazy"
            onerror="this.onerror=null;this.src='https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/3cc3b3ee-1ff0-474f-9d6c-a60ed52cc97b.png';"
          />
          <button 
            class="absolute top-4 right-4 p-1 bg-[#10141E80] rounded-full hover:bg-[#10141Ecc] focus:outline-none focus:ring-2 focus:ring-white transition"
            aria-label="${isBookmarked ? 'Remove bookmark from ' + title : 'Add bookmark to ' + title}"
            data-id="${item.id}"
            data-bookmark-btn
            ${appState.isLoggedIn ? '' : 'disabled'}
          >
            ${bookmarkSVG}
          </button>
          <div class="absolute bottom-4 left-4 right-4 text-white">
            <p class="text-xs text-[#FFFFFFB3] mb-1 select-none">
              <span>${year}</span>
              <span aria-hidden="true" class="mx-1">•</span>
              <span>
                <svg class="inline h-3 w-3 mr-1" fill="currentColor" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M6 10 H14" stroke="#FFF" stroke-width="1.5" />
                  <rect x="5" y="7" width="2" height="6" stroke="#FFF" stroke-width="1.5" fill="none" rx="0.5" ry="0.5"/>
                  <rect x="13" y="7" width="2" height="6" stroke="#FFF" stroke-width="1.5" fill="none" rx="0.5" ry="0.5"/>
                </svg>
                ${category}
              </span>
              <span aria-hidden="true" class="mx-1">•</span>
              <span>${rating}</span>
            </p>
            <h3 class="text-md font-semibold truncate-ellipsis">${title}</h3>
          </div>
        </article>
      `;
    }

    function createSection(title, items, largeCards = false) {
      const cardsHTML = items.map(item => createMediaCard(item, largeCards)).join('');
      return `
        <section aria-label="${title}" class="flex flex-col">
          <h2 class="text-lg font-semibold mb-6">${title}</h2>
          <div class="flex overflow-x-auto gap-5 scrollbar-thin scrollbar-hide">
            ${cardsHTML}
          </div>
        </section>
      `;
    }

    function filterItems() {
      const q = appState.searchQuery.toLowerCase();
      let filtered = data;

      switch(appState.currentPage) {
        case 'home':
          filtered = data;
          break;
        case 'movies':
          filtered = data.filter(i => i.category.toLowerCase() === 'movie');
          break;
        case 'tvseries':
          filtered = data.filter(i => i.category.toLowerCase() === 'tv series');
          break;
        case 'bookmarks':
          filtered = data.filter(i => appState.bookmarks.has(i.id));
          break;
      }

      if (q.trim() !== '') {
        filtered = filtered.filter(item => item.title.toLowerCase().includes(q));
      }
      return filtered;
    }

    function renderContent() {
      const contentEl = document.getElementById('content-sections');
      const pageTitleEl = document.getElementById('page-title');

      contentEl.innerHTML = '';

      if (!appState.isLoggedIn) {
        contentEl.innerHTML = `<p class="text-[#5A698F] text-center my-6">Please log in to view content.</p>`;
        pageTitleEl.textContent = 'Welcome';
        return;
      }

      const items = filterItems();

      if (appState.currentPage === 'home') {
        const trendingItems = items.filter(i => i.trending);
        const recommendedItems = items.filter(i => !i.trending);

        pageTitleEl.textContent = 'Trending';

        if (appState.searchQuery.trim() !== '') {
          if (items.length === 0) {
            contentEl.innerHTML = `<p class="text-[#5A698F] text-center my-6">No results found for "${appState.searchQuery}"</p>`;
          } else {
            contentEl.innerHTML = createSection('Search results', items, false);
          }
        } else {
          contentEl.innerHTML =
            createSection('Trending', trendingItems, true) +
            createSection('Recommended for you', recommendedItems, false);
        }
      } else {
        if (appState.currentPage === 'movies') {
          pageTitleEl.textContent = 'Movies';
        } else if (appState.currentPage === 'tvseries') {
          pageTitleEl.textContent = 'TV Series';
        } else if (appState.currentPage === 'bookmarks') {
          pageTitleEl.textContent = 'Bookmarks';
        }

        if (items.length === 0) {
          contentEl.innerHTML = `<p class="text-[#5A698F] text-center my-6">No results found${appState.searchQuery ? ` for "${appState.searchQuery}"` : ''}.</p>`;
        } else {
          contentEl.innerHTML = createSection(pageTitleEl.textContent, items, false);
        }
      }

      attachBookmarkListeners();
    }

    function attachBookmarkListeners() {
      const buttons = document.querySelectorAll('button[data-bookmark-btn]');
      buttons.forEach(button => {
        button.onclick = toggleBookmarkEvent;
        button.onkeydown = e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleBookmarkEvent(e);
          }
        };
      });
    }

    function toggleBookmarkEvent(e) {
      if (!appState.isLoggedIn) return;
      const id = parseInt(e.currentTarget.getAttribute('data-id'), 10);
      if (appState.bookmarks.has(id)) {
        appState.bookmarks.delete(id);
      } else {
        appState.bookmarks.add(id);
      }
      saveBookmarks();
      renderContent();
    }

    function navClickHandler(e) {
      const id = e.currentTarget.id;
      let page;
      switch (id) {
        case 'nav-home': page = 'home'; break;
        case 'nav-movies': page = 'movies'; break;
        case 'nav-tv': page = 'tvseries'; break;
        case 'nav-bookmarks': page = 'bookmarks'; break;
        case 'logout-button': 
          handleLogout();
          return;
        default: page = 'home';
      }
      if(page !== appState.currentPage){
        appState.currentPage = page;
        appState.searchQuery = '';
        document.getElementById('search-input').value = '';
        updateActiveNav();
        renderContent();
      }
    }

    function updateActiveNav() {
      document.querySelectorAll('.nav-button').forEach(btn => {
        btn.querySelector('svg')?.classList.remove('active');
      });
      switch (appState.currentPage) {
        case 'home': document.getElementById('nav-home').querySelector('svg').classList.add('active'); break;
        case 'movies': document.getElementById('nav-movies').querySelector('svg').classList.add('active'); break;
        case 'tvseries': document.getElementById('nav-tv').querySelector('svg').classList.add('active'); break;
        case 'bookmarks': document.getElementById('nav-bookmarks').querySelector('svg').classList.add('active'); break;
      }
    }

    function searchInputHandler(e) {
      appState.searchQuery = e.target.value;
      renderContent();
    }

    function addKeyboardFocusNav() {
      document.querySelectorAll('.nav-button').forEach(btn => {
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            btn.click();
          }
        });
      });
    }

    function showLoginModal() {
      document.getElementById('login-modal').classList.remove('modal-hidden');
      document.getElementById('login-modal').classList.add('modal-visible');
      document.getElementById('username-input').focus();
    }

    function hideLoginModal() {
      document.getElementById('login-modal').classList.remove('modal-visible');
      document.getElementById('login-modal').classList.add('modal-hidden');
      document.getElementById('username-input').value = '';
      document.getElementById('password-input').value = '';
    }

    function handleLogin() {
      const username = document.getElementById('username-input').value.trim();
      const password = document.getElementById('password-input').value;
      
      if (username && password) {
        const storedUser = localStorage.getItem(`user_${username}`);
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          if (userData.password === password) {
            appState.isLoggedIn = true;
            appState.username = username;
            document.getElementById('auth-button').title = `Logged in as ${username}`;
            document.getElementById('logout-button').classList.remove('hidden');
            document.getElementById('search-input').disabled = false;
            loadBookmarks();
            hideLoginModal();
            renderContent();
          } else {
            alert('Incorrect password');
          }
        } else {
          localStorage.setItem(`user_${username}`, JSON.stringify({ username, password }));
          appState.isLoggedIn = true;
          appState.username = username;
          document.getElementById('auth-button').title = `Logged in as ${username}`;
          document.getElementById('logout-button').classList.remove('hidden');
          document.getElementById('search-input').disabled = false;
          hideLoginModal();
          renderContent();
        }
      } else {
        alert('Please enter both username and password');
      }
    }

    function handleLogout() {
      saveBookmarks();
      appState.isLoggedIn = false;
      appState.username = '';
      appState.bookmarks.clear();
      appState.currentPage = 'home';
      appState.searchQuery = '';
      document.getElementById('search-input').value = '';
      document.getElementById('auth-button').title = 'User Profile';
      document.getElementById('logout-button').classList.add('hidden');
      document.getElementById('search-input').disabled = true;
      updateActiveNav();
      renderContent();
    }

    function init() {
      loadBookmarks();
      
      document.querySelectorAll('.nav-button').forEach(btn => {
        btn.addEventListener('click', navClickHandler);
      });
      addKeyboardFocusNav();

      document.getElementById('search-input').addEventListener('input', searchInputHandler);
      
      document.getElementById('auth-button').addEventListener('click', () => {
        if (!appState.isLoggedIn) {
          showLoginModal();
        }
      });

      document.getElementById('login-submit').addEventListener('click', handleLogin);
      document.getElementById('login-cancel').addEventListener('click', hideLoginModal);
      
      document.getElementById('username-input').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          document.getElementById('password-input').focus();
        }
      });
      
      document.getElementById('password-input').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          handleLogin();
        }
      });

      if (!appState.isLoggedIn) {
        document.getElementById('search-input').disabled = true;
      }

      updateActiveNav();
      renderContent();
    }

    window.onload = init;
