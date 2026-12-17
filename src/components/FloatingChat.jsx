import { useState } from "react";

// Dữ liệu hội thoại mẫu ban đầu cho box chat nhanh ở trang chủ
const INITIAL_QUICK_CHATS = [
  {
    id: "Van_Nhon",
    name: "Nguyễn Văn Nhơn",
    initial: "N",
    avatar: `${import.meta.env.BASE_URL}stories/vannhon.jpg`,
    messages: [
      { id: 1, sender: "other", text: "Tao thích mày...." },
      { id: 2, sender: "me", text: "biến đi ba" }
    ]
  },
  {
    id: "Tat_Hung",
    name: "Tat_Hung",
    initial: "H",
    avatar: `${import.meta.env.BASE_URL}stories/hung.jpg`,
    messages: [
      { id: 1, sender: "other", text: "anh Nhơn thích anh à?" },
      { id: 2, sender: "me", text: "đúng rồi sao z" },
      { id: 3, sender: "other", text: "tại em thích ảnh..." },
      { id: 4, sender: "me", text: "kệ mày" }
    ]
  },
  {
    id: "Khanh_Phong",
    name: "Khánh Phong",
    initial: "P",
    avatar: `${import.meta.env.BASE_URL}stories/phong.jpg`,
    messages: [{ id: 1, sender: "other", text: "nhớ a..." }]
  }
];

// Box chat nhỏ nổi ở góc dưới phải màn hình để nhắn tin nhanh ngay tại trang chủ
function FloatingChat() {
  // Đóng/mở hộp chat nổi
  const [isOpen, setIsOpen] = useState(false);
  // Danh sách các cuộc trò chuyện
  const [chats, setChats] = useState(INITIAL_QUICK_CHATS);
  // Người đang được chọn để nhắn
  const [selectedId, setSelectedId] = useState(INITIAL_QUICK_CHATS[0].id);
  // Nội dung đang nhập
  const [text, setText] = useState("");

  const activeChat = chats.find((c) => c.id === selectedId) || chats[0];

  // Gửi tin nhắn vào cuộc trò chuyện đang mở
  function handleSend(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChat.id
          ? {
              ...chat,
              messages: [
                ...chat.messages,
                { id: Date.now(), sender: "me", text: trimmed }
              ]
            }
          : chat
      )
    );
    setText("");
  }

  // Khi đang thu gọn -> hiển thị nút nổi mở chat
  if (!isOpen) {
    return (
      <button
        type="button"
        className="ig-float-chat-btn"
        onClick={() => setIsOpen(true)}
      >
        <span aria-hidden="true">💬</span>
        <span>Nhắn tin</span>
      </button>
    );
  }

  return (
    <div className="ig-float-chat-box" role="dialog" aria-label="Chat nhanh">
      {/* Thanh tiêu đề box chat */}
      <div className="ig-float-chat-header">
        <div className="ig-float-chat-title-wrap">
          <span className="ig-chat-avatar ig-float-avatar">
            {activeChat.avatar ? (
              <img
                src={activeChat.avatar}
                alt={activeChat.name}
                className="ig-chat-avatar-img"
              />
            ) : (
              activeChat.initial
            )}
          </span>
          <span className="ig-float-chat-name">{activeChat.name}</span>
        </div>

        <button
          type="button"
          className="ig-float-chat-close"
          onClick={() => setIsOpen(false)}
          aria-label="Thu gọn box chat"
        >
          ✕
        </button>
      </div>

      {/* Hàng chọn nhanh người chat */}
      <div className="ig-float-chat-tabs">
        {chats.map((chat) => (
          <button
            key={chat.id}
            type="button"
            className={`ig-float-chat-tab ${
              chat.id === activeChat.id ? "is-active" : ""
            }`}
            onClick={() => setSelectedId(chat.id)}
          >
            {chat.name}
          </button>
        ))}
      </div>

      {/* Nội dung tin nhắn */}
      <div className="ig-float-chat-body">
        {activeChat.messages.map((msg) => (
          <div
            key={msg.id}
            className={`ig-chat-bubble ${
              msg.sender === "me" ? "is-me" : "is-other"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Ô nhập và nút gửi */}
      <form className="ig-float-chat-form" onSubmit={handleSend}>
        <input
          type="text"
          className="ig-chat-input"
          placeholder="Nhắn nhanh..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className="ig-chat-send-btn">
          Gửi
        </button>
      </form>
    </div>
  );
}

export default FloatingChat;
