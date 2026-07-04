# BlogSphere // Modern Client-Side Blogging Platform

BlogSphere is a premium, fully responsive, and feature-rich client-side blogging web application. Built entirely with vanilla **HTML5, CSS3, and JavaScript**, it serves as a complete Capstone Project demonstrating advanced UI/UX layouts, state-driven rendering, and browser storage persistence.

## 🌟 Key Features

### 1. Modern & Premium UI/UX
- **Sleek Light/Dark Mode**: Smooth CSS transitions between themes, persisted automatically in `localStorage`.
- **Glassmorphism Design**: Elegant overlays, backdrop blurs, custom scrollbars, and micro-hover animations.
- **Full Responsiveness**: Powered by CSS Grid (`auto-fill`) and Flexbox, looking stunning on desktops, tablets, and mobile screens.

### 2. Full CRUD Operations
- **Create**: Write and publish articles using a visual modal, featuring auto-calculated read times and category-based Unsplash cover photos.
- **Read**: Dynamic transition to full article view showing clean typography, category tags, author cards, and dates.
- **Update**: Edit existing articles on-the-fly, preserving its likes, comments, and publishing date.
- **Delete**: Safely delete articles with confirmation dialogs (also auto-clears them from bookmarks).

### 3. Interactive Engagement Features
- **Dynamic Bookmarking**: Save articles from the feed or the detail view header. Stop propagation allows bookmarking directly from cards without navigating away.
- **Filter by Bookmark**: Filter the homepage grid to show only your saved articles.
- **Likes System**: Like/unlike posts with persistent memory preventing duplicate likes.
- **Comments System**: Threaded-like comment feed where readers can submit comments that immediately render and persist.
- **Category Filter Pills**: Quick filters (All, Technology, Design, Development, Career) and Sort options (Newest, Oldest, Popularity).
- **Real-Time Search**: Live searching across titles, excerpts, authors, and article body text.

## 🛠️ Tech Stack

- **Structure**: Semantic HTML5 markup
- **Styling**: Modern CSS3 (Variables, Grid, Flexbox, custom keyframe animations)
- **Logic**: Vanilla ES6+ JavaScript (Client-side routing, Event delegation, State management)
- **Data Persistence**: HTML5 LocalStorage API
- **Icons**: FontAwesome v6.4.0
- **Typography**: Google Fonts (Outfit & Inter)

## 📁 File Structure

```text
blog-webapp/
├── index.html     # HTML structure, screens, and modals
├── style.css      # Core styles, responsiveness, variables & themes
├── app.js         # Global state controller, rendering, search & filters
├── editor.js      # Write/Edit modal forms, form validator, read-time calculator
├── detail.js      # Post detail renderer, comment system, likes & bookmarks toggle
└── README.md      # Project documentation
