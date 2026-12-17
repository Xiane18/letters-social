import { useEffect, useRef, useState } from "react";
import PostCard from "./PostCard";
import { postsData, storiesData } from "../data/posts";

// Bảng tin chính: quản lý danh sách bài viết, tìm kiếm, đăng bài và xem Story
function NewsFeed({ isCreateOpen, setIsCreateOpen, searchFocusCount }) {
  // State lưu danh sách bài viết (khởi tạo từ dữ liệu mẫu postsData)
  const [posts, setPosts] = useState(postsData);
  // State của form tạo bài viết mới
  const [author, setAuthor] = useState("Châu Gia Huy");
  const [content, setContent] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // State cho thanh tìm kiếm và popup xem ảnh Story
  const [searchQuery, setSearchQuery] = useState("");
  const [activeStory, setActiveStory] = useState(null);
  // useRef để tham chiếu trực tiếp tới thẻ input tìm kiếm và gọi .focus()
  const searchInputRef = useRef(null);

  // Tự động cập nhật tiêu đề tab trình duyệt theo số lượng bài viết hiện có
  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  // Tự động focus vào ô tìm kiếm khi bấm nút Search ở sidebar trái
  useEffect(() => {
    if (searchFocusCount > 0 && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchFocusCount]);

  // Lắng nghe phím Esc để đóng popup Story và dọn dẹp sự kiện khi unmount
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setActiveStory(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Xử lý đăng bài viết mới: kiểm tra nội dung rỗng rồi thêm bài mới lên đầu mảng
  function handleCreatePost(e) {
    e.preventDefault();
    const trimmedContent = content.trim();
    const trimmedAuthor = author.trim() || "Châu Gia Huy";

    if (!trimmedContent) {
      setErrorMsg("Bạn chưa nhập nội dung bài viết.");
      return;
    }

    const newPost = {
      id: Date.now(),
      author: trimmedAuthor,
      time: "Vừa xong",
      content: trimmedContent,
      likes: 0,
      comments: []
    };

    setPosts((prev) => [newPost, ...prev]);
    setContent("");
    setErrorMsg("");
    setIsCreateOpen(false);
  }

  // Mở popup Story khi bấm vào một Story có ảnh (bỏ qua nút thêm tin của bạn)
  function handleOpenStory(story) {
    if (story.isAdd || !story.storyImage) return;
    setActiveStory(story);
  }

  // Lọc danh sách bài viết không phân biệt hoa thường theo tên tác giả hoặc nội dung
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPosts = posts.filter((post) => {
    if (!normalizedQuery) return true;
    return (
      post.author.toLowerCase().includes(normalizedQuery) ||
      post.content.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <section className="ig-feed-col">
      {/* Thanh tìm kiếm */}
      <div className="ig-search-wrap">
        <span className="ig-search-icon" aria-hidden="true">⌕</span>
        <input
          ref={searchInputRef}
          type="text"
          className="ig-search-input"
          placeholder="Tìm kiếm bài viết theo người đăng hoặc nội dung..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="ig-search-clear"
            onClick={() => setSearchQuery("")}
            aria-label="Xóa từ khóa tìm kiếm"
          >
            ✕
          </button>
        )}
      </div>

      {/* Hàng Story */}
      <div className="ig-stories-row">
        {storiesData.map((story) => (
          <button
            key={story.id}
            type="button"
            className={`ig-story-card ${story.storyImage ? "is-clickable" : ""}`}
            onClick={() => handleOpenStory(story)}
          >
            <div className={`ig-story-ring ${story.isAdd ? "is-add" : ""}`}>
              <div className="ig-story-inner">
                {story.storyImage ? (
                  <img
                    src={story.storyImage}
                    alt={story.label}
                    className="ig-story-thumb"
                  />
                ) : (
                  story.initial
                )}
              </div>
            </div>
            <span className="ig-story-label">{story.label}</span>
          </button>
        ))}
      </div>

      {/* Thanh mở nhanh form đăng bài */}
      <div className="create-post-bar">
        <button
          type="button"
          className="open-create-btn"
          onClick={() => setIsCreateOpen((prev) => !prev)}
        >
          {isCreateOpen ? "Đóng khung đăng bài" : "+ Đăng bài viết mới"}
        </button>
      </div>

      {/* Form đăng bài viết mới */}
      {isCreateOpen && (
        <form className="create-post-card" onSubmit={handleCreatePost}>
          <div className="create-post-title">Tạo bài viết mới</div>

          <div className="create-field">
            <label htmlFor="post-author-input">Người đăng</label>
            <input
              id="post-author-input"
              type="text"
              className="create-input"
              placeholder="Tên người đăng..."
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </div>

          <div className="create-field">
            <label htmlFor="post-content-input">Nội dung (STT)</label>
            <textarea
              id="post-content-input"
              rows={3}
              className="create-textarea"
              placeholder="Hôm nay bạn đang nghĩ gì?"
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
            />
          </div>

          {errorMsg && <p className="create-error">{errorMsg}</p>}

          <div className="create-actions">
            <button
              type="button"
              className="create-cancel-btn"
              onClick={() => {
                setIsCreateOpen(false);
                setErrorMsg("");
              }}
            >
              Hủy
            </button>
            <button type="submit" className="create-submit-btn">
              Đăng bài
            </button>
          </div>
        </form>
      )}

      {/* Danh sách bài viết (đã lọc theo từ khóa) */}
      <div className="ig-posts-stack">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post, index) => (
            <PostCard
              key={post.id}
              index={index}
              author={post.author}
              avatar={post.avatar}
              time={post.time}
              content={post.content}
              image={post.image}
              initialLikes={post.likes}
              initialComments={post.comments}
            />
          ))
        ) : (
          <div className="ig-empty-search">
            Không tìm thấy bài viết nào khớp với từ khóa "<strong>{searchQuery}</strong>".
          </div>
        )}
      </div>

      {/* Popup xem ảnh Story */}
      {activeStory && (
        <div
          className="ig-story-modal-overlay"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="ig-story-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ig-story-modal-header">
              <div className="ig-story-modal-user">
                <div className="ig-story-modal-avatar">
                  {activeStory.storyImage ? (
                    <img
                      src={activeStory.storyImage}
                      alt={activeStory.label}
                      className="ig-story-thumb"
                    />
                  ) : (
                    activeStory.initial
                  )}
                </div>
                <div>
                  <div className="ig-story-modal-name">{activeStory.label}</div>
                  {activeStory.storyTime && (
                    <div className="ig-story-modal-time">{activeStory.storyTime}</div>
                  )}
                </div>
              </div>
              <button
                type="button"
                className="ig-story-modal-close"
                onClick={() => setActiveStory(null)}
                aria-label="Đóng story"
              >
                ✕
              </button>
            </div>

            <div className="ig-story-modal-body">
              <img
                src={activeStory.storyImage}
                alt={`Story của ${activeStory.label}`}
                className="ig-story-modal-image"
              />
            </div>

            {activeStory.storyCaption && (
              <div className="ig-story-modal-caption">
                {activeStory.storyCaption}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default NewsFeed;