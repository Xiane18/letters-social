import { useState } from "react";

const REACTIONS = [
  { id: "like", label: "Thích", emoji: "👍" },
  { id: "love", label: "Yêu thích", emoji: "❤️" },
  { id: "haha", label: "Haha", emoji: "😂" },
  { id: "wow", label: "Wow", emoji: "😮" },
  { id: "sad", label: "Buồn", emoji: "😢" },
  { id: "angry", label: "Phẫn nộ", emoji: "😡" }
];

function PostCard({
  index,
  author,
  time,
  content,
  image,
  initialLikes,
  initialComments = []
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [selectedReaction, setSelectedReaction] = useState("like");
  const [hasReacted, setHasReacted] = useState(false);

  const [comments, setComments] = useState(initialComments);
  const [commentText, setCommentText] = useState("");

  function handleAddLike(reactionId) {
    if (reactionId) {
      setSelectedReaction(reactionId);
    }
    setLikes((prev) => prev + 1);
    setHasReacted(true);
  }

  function handleAddComment(e) {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;

    setComments((prev) => [
      ...prev,
      {
        id: Date.now(),
        user: "chau_gia_huy",
        text: trimmed
      }
    ]);
    setCommentText("");
  }

  const currentReaction =
    REACTIONS.find((item) => item.id === selectedReaction) || REACTIONS[0];

  return (
    <article className="ig-post-card">
      <div className="ig-post-top">
        <div className="ig-post-user-wrap">
          <span className="ig-stt">#{index + 1}</span>
          <div>
            <h3 className="ig-post-author">{author}</h3>
            <span className="ig-post-time">{time}</span>
          </div>
        </div>
        <span className="ig-post-stats">
          {likes} lượt thích · {comments.length} bình luận
        </span>
      </div>

      {content && <p className="ig-post-content">{content}</p>}

      {image && (
        <div className="ig-post-photo-wrap">
          <img
            src={image}
            alt={content || "Ảnh bài đăng"}
            className="ig-post-photo"
          />
        </div>
      )}

      {/* Cụm thích + hover hiện bảng cảm xúc */}
      <div className="like-wrap">
        <div className="reaction-popup" role="group" aria-label="Chọn cảm xúc">
          {REACTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              title={item.label}
              className={`reaction-icon-btn ${
                hasReacted && selectedReaction === item.id ? "is-picked" : ""
              }`}
              onClick={() => handleAddLike(item.id)}
            >
              {item.emoji}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`like-pill-btn ${hasReacted ? "is-liked" : ""}`}
          onClick={() => handleAddLike()}
        >
          <span className="like-emoji">
            {hasReacted ? currentReaction.emoji : "👍"}
          </span>
          <span>{hasReacted ? currentReaction.label : "Thích"}</span>
          <span className="like-divider">·</span>
          <span className="like-count">{likes}</span>
        </button>
      </div>

      {/* Phần bình luận */}
      <div className="ig-comments-section">
        {comments.length > 0 && (
          <ul className="ig-comment-list">
            {comments.map((cmt) => (
              <li key={cmt.id} className="ig-comment-item">
                <strong className="ig-comment-user">{cmt.user}</strong>
                <span className="ig-comment-body">{cmt.text}</span>
              </li>
            ))}
          </ul>
        )}

        <form className="ig-comment-form" onSubmit={handleAddComment}>
          <input
            type="text"
            className="ig-comment-input"
            placeholder="Viết bình luận..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <button type="submit" className="ig-comment-btn">
            Gửi
          </button>
        </form>
      </div>
    </article>
  );
}

export default PostCard;