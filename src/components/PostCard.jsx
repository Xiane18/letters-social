import { useState } from "react";

const REACTIONS = [
  { id: "like", label: "Thích", emoji: "👍" },
  { id: "love", label: "Tim", emoji: "❤️" },
  { id: "haha", label: "Haha", emoji: "😂" },
  { id: "wow", label: "Wow", emoji: "😮" }
];

function PostCard({
  index,
  author,
  time,
  content,
  initialLikes,
  initialComments = []
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [selectedReaction, setSelectedReaction] = useState("like");
  const [hasReacted, setHasReacted] = useState(false);

  const [comments, setComments] = useState(initialComments);
  const [commentText, setCommentText] = useState("");

  function handleSelectReaction(reactionId) {
    setSelectedReaction(reactionId);
    if (!hasReacted) {
      setLikes((prev) => prev + 1);
      setHasReacted(true);
    }
  }

  function handleToggleMainLike() {
    if (hasReacted) {
      setLikes((prev) => prev - 1);
      setHasReacted(false);
    } else {
      setLikes((prev) => prev + 1);
      setHasReacted(true);
    }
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

  const activeReaction =
    REACTIONS.find((r) => r.id === selectedReaction) || REACTIONS[0];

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
          {likes} cảm xúc · {comments.length} bình luận
        </span>
      </div>

      <p className="ig-post-content">{content}</p>

      <div className="ig-reaction-row">
        <button
          type="button"
          className={`ig-like-btn ${hasReacted ? "is-active" : ""}`}
          onClick={handleToggleMainLike}
        >
          {activeReaction.emoji} {activeReaction.label} · {likes}
        </button>

        <div className="ig-reaction-list">
          {REACTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              title={item.label}
              className={`ig-emoji-btn ${
                selectedReaction === item.id && hasReacted ? "is-selected" : ""
              }`}
              onClick={() => handleSelectReaction(item.id)}
            >
              {item.emoji}
            </button>
          ))}
        </div>
      </div>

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