// ==========================================
// SEED DATA FOR BLOG POSTS
// ==========================================
const SEED_POSTS = [
  {
    id: "seed-post-1",
    title: "The Future of AI in User Experience Design",
    category: "technology",
    author: "Elena Rostova",
    excerpt: "Explore how generative artificial intelligence is redefining user experiences, workflow productivity, and the collaborative interface design landscape.",
    body: `<h2>The Paradigm Shift in UX</h2>
<p>Artificial intelligence is no longer just a futuristic concept or an automated backend utility. It has actively integrated into the creative suites of modern designers. From wireframing assistants to automated user persona generators, generative AI is accelerating workflows and changing how we define digital experiences.</p>

<p>Historically, designers spent hours on high-fidelity mockups, grid alignments, and dummy copy generation. Today, AI-powered design systems can generate complete layouts from a simple text prompt. However, this does not mean the designer's role is obsolete. Rather, the designer's focus is shifting from execution to curation and strategic alignment.</p>

<blockquote>"AI will not replace designers, but designers who use AI will replace those who don't."</blockquote>

<h2>Designing for and with AI</h2>
<p>As we build these new intelligent interfaces, we face unique design challenges. How do we design for unpredictability? A generative search engine does not return static links; it compiles dynamic answers on the fly. Interfaces must become fluid, adapting to user inputs in real-time. This is the concept of <i>generative UI</i>—where the layout shifts depending on context and intent.</p>

<p>We must also consider trust. When an interface makes decisions, provides suggestions, or auto-fills details, the user needs to feel secure. Micro-copy, clear indicator states, and seamless "undo" actions are crucial UI components that establish transparency between the machine and the user.</p>

<h2>Conclusion</h2>
<p>The intersection of AI and UX is a fertile ground for innovation. By embracing these tools as collaborative partners, design teams can spend less time on repetitive manual configurations and more time solving deep, human-centric product problems.</p>`,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    date: "2026-07-02T10:00:00.000Z",
    likes: 42,
    comments: [
      {
        id: "c1",
        author: "Marcus Chen",
        text: "Incredible read! Generative UI is definitely something we'll see a lot more of in the coming years. Great insights into trust and transparency.",
        date: "2026-07-03T14:20:00.000Z"
      },
      {
        id: "c2",
        author: "Sarah Jenkins",
        text: "Totally agree. Curating and editing AI inputs has become 40% of my job already. It's actually really exciting!",
        date: "2026-07-04T08:15:00.000Z"
      }
    ],
    readTime: 4
  },
  {
    id: "seed-post-2",
    title: "Mastering CSS Grid and Flexbox: A Complete Visual Guide",
    category: "development",
    author: "David Miller",
    excerpt: "A deep dive into advanced CSS layouts. Learn how to mix and match Flexbox and Grid to build robust, component-driven, and highly responsive page layouts.",
    body: `<h2>Choosing the Right Tool for the Job</h2>
<p>One of the most common questions in modern web development remains: <i>"Should I use CSS Grid or Flexbox?"</i> The answer is simple: use both. While Grid is designed for two-dimensional layouts (rows AND columns), Flexbox is optimal for one-dimensional layouts (either a row OR a column).</p>

<p>Understanding this distinction is key to creating clean, maintainable stylesheets. Let's look at how we can integrate both technologies inside a modern card layout.</p>

<h2>The Multi-Grid Dashboard Layout</h2>
<p>To build a modern dashboard, we can start with a top-level grid container. This defines our global structure: the navigation sidebar, the header, and the main card area. Inside the cards, however, we often want vertical alignment, flexible buttons, or inline avatars. This is where Flexbox excels.</p>

<pre><code style="background-color: var(--pill-bg); padding: 16px; display: block; border-radius: 8px; font-family: monospace; font-size: 0.9rem; margin-bottom: 20px;">
.dashboard-grid {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-rows: auto 1fr;
}

.card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
</code></pre>

<h2>Responsive Layouts without Media Queries</h2>
<p>One of the greatest features of CSS Grid is its ability to build responsive grids without writing a single media query. By using the <code>minmax()</code> function and the <code>auto-fill</code> keyword, the browser automatically wraps cards when the screen shrinks.</p>

<p>This layout technique guarantees that your design adapts instantly to mobile viewports, tablets, and high-resolution monitors without bloated styling sheets.</p>`,
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    date: "2026-06-28T09:15:00.000Z",
    likes: 87,
    comments: [
      {
        id: "c3",
        author: "Lara Croft",
        text: "The auto-fill trick completely changed how I build websites. No more writing 10 media queries for a simple grid of cards!",
        date: "2026-06-29T11:40:00.000Z"
      }
    ],
    readTime: 3
  },
  {
    id: "seed-post-3",
    title: "Navigating Your Career Paths in the Modern Tech Landscape",
    category: "career",
    author: "Sofia Alessi",
    excerpt: "Feeling lost in the rapidly evolving software engineering, design, and product fields? Discover strategic ways to stay relevant and grow your career.",
    body: `<h2>The Rise of the T-Shaped Professional</h2>
<p>In today's fast-paced tech industry, specialization alone is no longer enough. The industry highly values 'T-Shaped' professionals: individuals with deep expertise in one specific area (the vertical bar of the T) coupled with broad general knowledge of related fields (the horizontal bar).</p>

<p>For example, a front-end developer who understands the basics of user experience design and web accessibility is far more valuable to a product team than one who only writes HTML and CSS. They can communicate effectively across departments, reduce handoff friction, and make informed technical decisions.</p>

<h2>Continuous Learning Without Burnout</h2>
<p>With new frameworks, libraries, and tools emerging almost weekly, it's easy to fall victim to FOMO (Fear Of Missing Out). The key to avoiding burnout is to focus on foundational principles rather than fleeting trends.</p>

<p>Mastering data structures, clean code, UX heuristics, and system architecture will serve you far longer than learning the syntax of the latest JavaScript framework that might be replaced next year. Allocate a small portion of your week—say, two hours—to explore new technologies, but spend the majority of your time honing core skills.</p>

<h2>Building a Personal Brand</h2>
<p>Lastly, don't underestimate the power of visibility. Writing blogs (like on this platform!), contributing to open source, or speaking at local meetups establishes your expertise. It creates opportunities that standard job applications simply cannot match.</p>`,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    date: "2026-06-25T14:30:00.000Z",
    likes: 56,
    comments: [],
    readTime: 5
  }
];

// ==========================================
// APPLICATION STATE
// ==========================================
let state = {
  posts: [],
  currentFilter: "all",
  searchQuery: "",
  sortBy: "newest",
  currentView: "home", // "home" or "detail"
  activePostId: null
};

// ==========================================
// GLOBAL EVENT LISTENERS & DOM ELEMENTS
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

// DOM Elements
const searchInput = document.getElementById("search-input");
const categoryPills = document.getElementById("category-pills");
const sortSelect = document.getElementById("sort-select");
const btnCreatePost = document.getElementById("btn-create-post");
const btnEmptyCreate = document.getElementById("btn-empty-create");
const brandLogo = document.getElementById("brand-logo");
const themeToggle = document.getElementById("theme-toggle");
const homeScreen = document.getElementById("home-screen");
const detailScreen = document.getElementById("detail-screen");
const btnBack = document.getElementById("btn-back");

// ==========================================
// CORE INITIALIZATION
// ==========================================
function initApp() {
  // Load posts from localStorage or initialize with seed data (Migration to 'bs_posts')
  const storedPosts = localStorage.getItem("bs_posts") || localStorage.getItem("df_posts");
  if (storedPosts) {
    state.posts = JSON.parse(storedPosts);
    // Ensure all seed posts are updated if using old key
    savePostsToLocalStorage();
  } else {
    state.posts = [...SEED_POSTS];
    savePostsToLocalStorage();
  }

  // Load and apply theme preference
  initTheme();

  // Initial Render
  renderApp();

  // Setup Event Listeners
  setupCoreListeners();
}

function savePostsToLocalStorage() {
  localStorage.setItem("bs_posts", JSON.stringify(state.posts));
}

// ==========================================
// BOOKMARK HELPER FUNCTIONS
// ==========================================
function getBookmarkedPosts() {
  const bookmarked = localStorage.getItem("bs_bookmarks") || localStorage.getItem("df_bookmarks");
  return bookmarked ? JSON.parse(bookmarked) : [];
}

function saveBookmarkedPosts(bookmarkedArray) {
  localStorage.setItem("bs_bookmarks", JSON.stringify(bookmarkedArray));
}

window.toggleBookmark = function(event, postId) {
  if (event) event.stopPropagation(); // Stop navigation trigger
  const bookmarked = getBookmarkedPosts();
  const index = bookmarked.indexOf(postId);
  if (index > -1) {
    bookmarked.splice(index, 1);
  } else {
    bookmarked.push(postId);
  }
  saveBookmarkedPosts(bookmarked);
  
  // Re-render views
  renderApp();
  if (state.currentView === "detail" && state.activePostId === postId) {
    if (typeof renderPostDetail === "function") {
      renderPostDetail(postId);
    }
  }
};

// ==========================================
// THEME MANAGEMENT
// ==========================================
function initTheme() {
  const savedTheme = localStorage.getItem("bs_theme") || localStorage.getItem("df_theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    document.body.classList.remove("dark-mode");
    themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem("bs_theme", isDark ? "dark" : "light");
  themeToggle.innerHTML = isDark 
    ? '<i class="fa-solid fa-sun"></i>' 
    : '<i class="fa-solid fa-moon"></i>';
}

// ==========================================
// ROUTING / VIEW NAVIGATION
// ==========================================
function navigateTo(view, postId = null) {
  state.currentView = view;
  state.activePostId = postId;

  if (view === "home") {
    homeScreen.classList.remove("hidden");
    detailScreen.classList.add("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    renderApp();
  } else if (view === "detail") {
    homeScreen.classList.add("hidden");
    detailScreen.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (typeof renderPostDetail === "function") {
      renderPostDetail(postId);
    }
  }
}

// ==========================================
// CORE LISTENERS
// ==========================================
function setupCoreListeners() {
  // Theme toggle click
  themeToggle.addEventListener("click", toggleTheme);

  // Logo / Brand click
  brandLogo.addEventListener("click", (e) => {
    e.preventDefault();
    state.currentFilter = "all";
    state.searchQuery = "";
    searchInput.value = "";
    
    // Update pills styling
    const pills = categoryPills.querySelectorAll(".pill");
    pills.forEach(pill => {
      if (pill.dataset.category === "all") pill.classList.add("active");
      else pill.classList.remove("active");
    });
    
    navigateTo("home");
  });

  // Search functionality
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    renderApp();
  });

  // Category filter click
  categoryPills.addEventListener("click", (e) => {
    if (e.target.classList.contains("pill")) {
      const pills = categoryPills.querySelectorAll(".pill");
      pills.forEach(pill => pill.classList.remove("active"));
      
      e.target.classList.add("active");
      state.currentFilter = e.target.dataset.category;
      renderApp();
    }
  });

  // Sorting
  sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderApp();
  });

  // Modal actions
  btnCreatePost.addEventListener("click", () => {
    if (typeof openEditorModal === "function") {
      openEditorModal();
    }
  });

  btnEmptyCreate.addEventListener("click", () => {
    if (typeof openEditorModal === "function") {
      openEditorModal();
    }
  });

  // Back to Feed
  btnBack.addEventListener("click", () => {
    navigateTo("home");
  });
}

// ==========================================
// RENDER CONTROLLER
// ==========================================
function renderApp() {
  if (state.currentView === "home") {
    renderHome();
  }
}

function renderHome() {
  const postsGrid = document.getElementById("posts-grid");
  const featuredContainer = document.getElementById("featured-post-container");
  const emptyState = document.getElementById("empty-state");

  const bookmarkedIds = getBookmarkedPosts();

  // Get filtered and sorted posts
  let filteredPosts = state.posts.filter(post => {
    let matchesCategory = false;
    if (state.currentFilter === "all") {
      matchesCategory = true;
    } else if (state.currentFilter === "bookmarked") {
      matchesCategory = bookmarkedIds.includes(post.id);
    } else {
      matchesCategory = post.category === state.currentFilter;
    }

    const matchesSearch = post.title.toLowerCase().includes(state.searchQuery) ||
                          post.excerpt.toLowerCase().includes(state.searchQuery) ||
                          post.author.toLowerCase().includes(state.searchQuery) ||
                          post.body.toLowerCase().includes(state.searchQuery);
    return matchesCategory && matchesSearch;
  });

  // Sort posts
  filteredPosts.sort((a, b) => {
    if (state.sortBy === "newest") {
      return new Date(b.date) - new Date(a.date);
    } else if (state.sortBy === "oldest") {
      return new Date(a.date) - new Date(b.date);
    } else if (state.sortBy === "likes") {
      return b.likes - a.likes;
    }
    return 0;
  });

  // Clear current HTML
  postsGrid.innerHTML = "";
  featuredContainer.innerHTML = "";

  if (filteredPosts.length === 0) {
    emptyState.classList.remove("hidden");
    featuredContainer.classList.add("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  // Show Featured Hero Post only in "All" view with no search
  let startIdx = 0;
  if (state.currentFilter === "all" && state.searchQuery === "" && filteredPosts.length > 0) {
    featuredContainer.classList.remove("hidden");
    const featured = filteredPosts[0];
    featuredContainer.innerHTML = createFeaturedPostHTML(featured);
    startIdx = 1;
  } else {
    featuredContainer.classList.add("hidden");
  }

  // Render remainder in the grid
  const gridItems = filteredPosts.slice(startIdx);
  
  if (gridItems.length === 0 && startIdx === 1) {
    postsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 20px;">No other articles available.</div>`;
  } else {
    gridItems.forEach(post => {
      postsGrid.appendChild(createPostCardElement(post));
    });
  }
}

// ==========================================
// TEMPLATE BUILDERS & UI UTILITIES
// ==========================================
function getInitials(name) {
  if (!name) return "U";
  const parts = name.split(" ");
  if (parts.length > 1) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return parts[0][0].toUpperCase();
}

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
}

function createFeaturedPostHTML(post) {
  const bookmarkedIds = getBookmarkedPosts();
  const isBookmarked = bookmarkedIds.includes(post.id);

  return `
    <div class="featured-card" onclick="navigateTo('detail', '${post.id}')">
      <div class="featured-image-wrapper">
        <img src="${post.image}" alt="${post.title}" loading="lazy">
        <span class="featured-badge">${post.category}</span>
        <button class="card-bookmark-btn ${isBookmarked ? 'bookmarked' : ''}" onclick="toggleBookmark(event, '${post.id}')" aria-label="Bookmark post" title="Bookmark post">
          <i class="${isBookmarked ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
        </button>
      </div>
      <div class="featured-content">
        <div class="featured-meta">
          <span>${formatDate(post.date)}</span>
          <span class="dot"></span>
          <span>${post.readTime} min read</span>
          <span class="dot"></span>
          <span><i class="fa-regular fa-thumbs-up"></i> ${post.likes}</span>
        </div>
        <h1 class="featured-title">${post.title}</h1>
        <p class="featured-excerpt">${post.excerpt}</p>
        <div class="featured-author-box">
          <div class="author-avatar">${getInitials(post.author)}</div>
          <div class="author-info">
            <div class="author-name">${post.author}</div>
            <div class="author-role">Author</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function createPostCardElement(post) {
  const bookmarkedIds = getBookmarkedPosts();
  const isBookmarked = bookmarkedIds.includes(post.id);

  const card = document.createElement("div");
  card.className = "post-card";
  card.onclick = () => navigateTo("detail", post.id);

  card.innerHTML = `
    <div class="card-img-wrapper">
      <img src="${post.image}" alt="${post.title}" loading="lazy">
      <span class="card-badge">${post.category}</span>
      <button class="card-bookmark-btn ${isBookmarked ? 'bookmarked' : ''}" onclick="toggleBookmark(event, '${post.id}')" aria-label="Bookmark post" title="Bookmark post">
        <i class="${isBookmarked ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
      </button>
    </div>
    <div class="card-content">
      <div class="card-meta">
        <span>${formatDate(post.date)}</span>
        <span>•</span>
        <span>${post.readTime} min read</span>
      </div>
      <h3 class="card-title">${post.title}</h3>
      <p class="card-excerpt">${post.excerpt}</p>
      <div class="card-footer">
        <div class="card-author">
          <div class="author-avatar avatar-small">${getInitials(post.author)}</div>
          <span class="card-author-name">${post.author}</span>
        </div>
        <div class="card-actions">
          <span class="likes"><i class="fa-regular fa-thumbs-up"></i> ${post.likes}</span>
          <span><i class="fa-regular fa-comment"></i> ${post.comments.length}</span>
        </div>
      </div>
    </div>
  `;
  return card;
}
