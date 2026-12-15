import { useEffect, useState } from "react";
import PostCard from "./PostCard";
import { postsData, storiesData } from "../data/posts";

function NewsFeed({ isCreateOpen, setIsCreateOpen }) {
  const [posts, setPosts] = useState(postsData);
  const [author, setAuthor] = useState("Châu Gia Huy");
  const [content, setContent] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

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

  return (
    <section className="ig-feed-col">
      <div className="ig-stories-row">
        {storiesData.map((story) => (
          <div key={story.id} className="ig-story-card">
            <div className={`ig-story-ring ${story.isAdd ? "is-add" : ""}`}>
              <div className="ig-story-inner">{story.initial}</div>
            </div>
            <span className="ig-story-label">{story.label}</span>
          </div>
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

      <div className="ig-posts-stack">
        {posts.map((post, index) => (
          <PostCard
            key={post.id}
            index={index}
            author={post.author}
            time={post.time}
            content={post.content}
            initialLikes={post.likes}
            initialComments={post.comments}
          />
        ))}
      </div>
    </section>
  );
}

export default NewsFeed;