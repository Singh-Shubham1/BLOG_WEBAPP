// ==========================================
// EDITOR MODAL & FORM CONTROLLER
// ==========================================

// DOM Elements for Editor Form
const editorModal = document.getElementById("editor-modal");
const postForm = document.getElementById("post-form");
const editPostIdInput = document.getElementById("edit-post-id");
const postTitleInput = document.getElementById("post-title");
const postCategorySelect = document.getElementById("post-category");
const postAuthorInput = document.getElementById("post-author");
const postImageInput = document.getElementById("post-image");
const postExcerptInput = document.getElementById("post-excerpt");
const postBodyInput = document.getElementById("post-body");
const modalTitleText = document.getElementById("modal-title");
const btnSavePost = document.getElementById("btn-save-post");

const btnCloseModal = document.getElementById("btn-close-modal");
const btnCancelPost = document.getElementById("btn-cancel-post");

// Fallback images for different categories if the user doesn't provide one
const CATEGORY_FALLBACK_IMAGES = {
  technology: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
  design: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80",
  development: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
  career: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80"
};

// Setup Listeners for the Modal closing
if (btnCloseModal) btnCloseModal.addEventListener("click", closeEditorModal);
if (btnCancelPost) btnCancelPost.addEventListener("click", closeEditorModal);

// Close if clicked outside modal body
editorModal.addEventListener("click", (e) => {
  if (e.target === editorModal) {
    closeEditorModal();
  }
});

// ESC key to close modal
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !editorModal.classList.contains("hidden")) {
    closeEditorModal();
  }
});

// Handle Form Submission
postForm.addEventListener("submit", (e) => {
  e.preventDefault();
  saveFormValues();
});

// ==========================================
// CORE FUNCTIONS
// ==========================================

function openEditorModal(postId = null) {
  if (postId) {
    // Editing an existing post
    const post = state.posts.find(p => p.id === postId);
    if (!post) return;

    modalTitleText.textContent = "Edit Article";
    btnSavePost.textContent = "Save Changes";
    editPostIdInput.value = post.id;
    postTitleInput.value = post.title;
    postCategorySelect.value = post.category;
    postAuthorInput.value = post.author;
    postExcerptInput.value = post.excerpt;
    postBodyInput.value = post.body;
    
    // If image matches a fallback, show empty, otherwise show URL
    const isFallback = Object.values(CATEGORY_FALLBACK_IMAGES).includes(post.image);
    postImageInput.value = isFallback ? "" : post.image;
  } else {
    // Creating a new post
    modalTitleText.textContent = "Create New Article";
    btnSavePost.textContent = "Publish Post";
    postForm.reset();
    editPostIdInput.value = "";
  }

  // Display modal
  editorModal.classList.remove("hidden");
  // Disable body scroll when modal is open
  document.body.style.overflow = "hidden";
}

function closeEditorModal() {
  editorModal.classList.add("hidden");
  postForm.reset();
  editPostIdInput.value = "";
  // Enable body scroll
  document.body.style.overflow = "auto";
}

function calculateReadTime(text) {
  const wordsPerMinute = 200;
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

function saveFormValues() {
  const title = postTitleInput.value.trim();
  const category = postCategorySelect.value;
  const author = postAuthorInput.value.trim();
  const userImage = postImageInput.value.trim();
  const excerpt = postExcerptInput.value.trim();
  const body = postBodyInput.value.trim();
  const editId = editPostIdInput.value;

  const image = userImage || CATEGORY_FALLBACK_IMAGES[category] || CATEGORY_FALLBACK_IMAGES.technology;
  const readTime = calculateReadTime(body);

  if (editId) {
    // Update existing post
    const postIndex = state.posts.findIndex(p => p.id === editId);
    if (postIndex !== -1) {
      state.posts[postIndex] = {
        ...state.posts[postIndex],
        title,
        category,
        author,
        image,
        excerpt,
        body,
        readTime,
        // Preserve date, likes, and comments
      };
      
      savePostsToLocalStorage();
      closeEditorModal();
      
      // If we are currently in detail view, re-render the detail screen
      if (state.currentView === "detail" && state.activePostId === editId) {
        navigateTo("detail", editId);
      } else {
        navigateTo("home");
      }
    }
  } else {
    // Create new post
    const newPost = {
      id: "post-" + Date.now(),
      title,
      category,
      author,
      excerpt,
      body,
      image,
      date: new Date().toISOString(),
      likes: 0,
      comments: [],
      readTime
    };

    state.posts.unshift(newPost); // Add to the top of list
    savePostsToLocalStorage();
    closeEditorModal();
    navigateTo("home");
  }
}
