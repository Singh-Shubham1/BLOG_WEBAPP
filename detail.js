// ==========================================
// POST DETAIL SCREEN CONTROLLER
// ==========================================

const fullPostContent = document.getElementById("full-post-content");

// Track liked posts in localStorage (Migration to 'bs_liked_posts')
function getLikedPosts() {
  const liked = localStorage.getItem("bs_liked_posts") || localStorage.getItem("df_liked_posts");
  return liked ? JSON.parse(liked) : [];
}

function saveLikedPosts(likedArray) {
  localStorage.setItem("bs_liked_posts", JSON.stringify(likedArray));
}

// Renders the detailed post view
function renderPostDetail(postId) {
  const post = state.posts.find(p => p.id === postId);
  if (!post) {
    fullPostContent.innerHTML = `<div class="error-msg">Article not found.</div>`;
    return;
  }

  const likedPosts = getLikedPosts();
  const isLiked = likedPosts.includes(postId);
  
  // Bookmarks check
  const bookmarkedPosts = getBookmarkedPosts();
  const isBookmarked = bookmarkedPosts.includes(postId);

  const formattedDate = formatDate(post.date);
  const initials = getInitials(post.author);

  let htmlContent = `
    <!-- Post Category & Title -->
    <div class="detail-header">
      <span class="detail-category">${post.category}</span>
      <h1 class="detail-title">${post.title}</h1>
      
      <div class="detail-meta-wrapper">
        <div class="post-author-card">
          <div class="author-avatar">${initials}</div>
          <div class="author-info">
            <div class="author-name">${post.author}</div>
            <div class="author-role">Author • ${formattedDate}</div>
          </div>
        </div>

        <div class="detail-admin-actions">
          <button class="btn btn-icon btn-bookmark ${isBookmarked ? 'bookmarked' : ''}" id="detail-bookmark-btn" title="Bookmark post">
            <i class="${isBookmarked ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
          </button>
          <button class="btn btn-icon btn-edit" id="detail-edit-btn" title="Edit post">
            <i class="fa-regular fa-pen-to-square"></i>
          </button>
          <button class="btn btn-icon btn-delete" id="detail-delete-btn" title="Delete post">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Post Cover Image -->
    <img src="${post.image}" alt="${post.title}" class="detail-cover" loading="lazy">

    <!-- Post Content Body -->
    <div class="detail-body">
      ${post.body}
    </div>

    <!-- Likes Section -->
    <div class="detail-likes-section">
      <button id="like-button" class="btn-like ${isLiked ? 'liked' : ''}">
        <i class="fa-solid fa-thumbs-up"></i>
        <span id="like-text">${isLiked ? 'Liked' : 'Like this post'}</span>
        <span>•</span>
        <span id="like-count">${post.likes}</span>
      </button>
    </div>

    <!-- Comments Section Wrapper -->
    <div class="comments-section">
      <h3 class="comments-title" id="comments-count-title">Comments (${post.comments.length})</h3>
      
      <!-- New Comment Form -->
      <form id="comment-form" class="comment-form">
        <div class="comment-form-row">
          <input type="text" id="comment-author-input" required placeholder="Your name...">
        </div>
        <div class="form-group">
          <textarea id="comment-text-input" rows="3" required placeholder="Share your feedback or questions on this article..."></textarea>
        </div>
        <button type="submit" class="btn btn-primary">Post Comment</button>
      </form>

      <!-- Comments List -->
      <div class="comment-list" id="comments-list-box">
        <!-- Rendered by renderComments() -->
      </div>
    </div>
  `;

  fullPostContent.innerHTML = htmlContent;

  // Setup detail action listeners
  document.getElementById("detail-bookmark-btn").addEventListener("click", () => {
    // Call global toggleBookmark function from app.js
    if (typeof toggleBookmark === "function") {
      toggleBookmark(null, post.id);
    }
  });

  document.getElementById("detail-edit-btn").addEventListener("click", () => {
    openEditorModal(post.id);
  });

  document.getElementById("detail-delete-btn").addEventListener("click", () => {
    confirmDeletePost(post.id);
  });

  document.getElementById("like-button").addEventListener("click", () => {
    handleLikeToggle(post.id);
  });

  document.getElementById("comment-form").addEventListener("submit", (e) => {
    e.preventDefault();
    handleAddComment(post.id);
  });

  // Initial render of comments list
  renderComments(post.comments);
}

// ==========================================
// COMMENTS RENDERING & MANAGEMENT
// ==========================================

function renderComments(comments) {
  const commentsListBox = document.getElementById("comments-list-box");
  commentsListBox.innerHTML = "";

  if (comments.length === 0) {
    commentsListBox.innerHTML = `<div style="color: var(--text-muted); font-style: italic; text-align: center; padding: 20px 0;">No comments yet. Be the first to share your thoughts!</div>`;
    return;
  }

  const sortedComments = [...comments].sort((a, b) => new Date(b.date) - new Date(a.date));

  sortedComments.forEach(comment => {
    const commentItem = document.createElement("div");
    commentItem.className = "comment-item";
    
    const initials = getInitials(comment.author);
    const dateFormatted = formatDate(comment.date);

    commentItem.innerHTML = `
      <div class="author-avatar comment-avatar">${initials}</div>
      <div class="comment-content-box">
        <div class="comment-meta">
          <span class="comment-author-name">${comment.author}</span>
          <span class="comment-date">${dateFormatted}</span>
        </div>
        <div class="comment-text">${comment.text}</div>
      </div>
    `;
    commentsListBox.appendChild(commentItem);
  });
}

function handleAddComment(postId) {
  const nameInput = document.getElementById("comment-author-input");
  const textInput = document.getElementById("comment-text-input");

  const author = nameInput.value.trim();
  const text = textInput.value.trim();

  if (!author || !text) return;

  const postIndex = state.posts.findIndex(p => p.id === postId);
  if (postIndex === -1) return;

  const newComment = {
    id: "comment-" + Date.now(),
    author,
    text,
    date: new Date().toISOString()
  };

  state.posts[postIndex].comments.push(newComment);
  savePostsToLocalStorage();

  nameInput.value = "";
  textInput.value = "";

  const post = state.posts[postIndex];
  document.getElementById("comments-count-title").textContent = `Comments (${post.comments.length})`;
  renderComments(post.comments);
}

// ==========================================
// LIKES HANDLER
// ==========================================

function handleLikeToggle(postId) {
  const postIndex = state.posts.findIndex(p => p.id === postId);
  if (postIndex === -1) return;

  const likedPosts = getLikedPosts();
  const likeBtn = document.getElementById("like-button");
  const likeText = document.getElementById("like-text");
  const likeCount = document.getElementById("like-count");

  const alreadyLiked = likedPosts.includes(postId);

  if (alreadyLiked) {
    state.posts[postIndex].likes = Math.max(0, state.posts[postIndex].likes - 1);
    const index = likedPosts.indexOf(postId);
    if (index > -1) likedPosts.splice(index, 1);
    
    likeBtn.classList.remove("liked");
    likeText.textContent = "Like this post";
  } else {
    state.posts[postIndex].likes += 1;
    likedPosts.push(postId);
    
    likeBtn.classList.add("liked");
    likeText.textContent = "Liked";
  }

  likeCount.textContent = state.posts[postIndex].likes;

  saveLikedPosts(likedPosts);
  savePostsToLocalStorage();
}

// ==========================================
// DELETE POST
// ==========================================

function confirmDeletePost(postId) {
  const confirmDelete = confirm("Are you sure you want to permanently delete this article?");
  if (confirmDelete) {
    state.posts = state.posts.filter(p => p.id !== postId);
    savePostsToLocalStorage();
    
    const liked = getLikedPosts().filter(id => id !== postId);
    saveLikedPosts(liked);

    // Clean bookmarks list
    if (typeof getBookmarkedPosts === "function") {
      const bookmarked = getBookmarkedPosts().filter(id => id !== postId);
      if (typeof saveBookmarkedPosts === "function") {
        saveBookmarkedPosts(bookmarked);
      }
    }

    navigateTo("home");
  }
}
