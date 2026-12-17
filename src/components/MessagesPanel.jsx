import { useState } from "react";

// Dữ liệu hội thoại mẫu ban đầu cho mục Messages
const INITIAL_CHATS = [
  {
    id: "Van_Nhon",
    name: "Nguyễn Văn Nhơn",
    initial: "M",
    avatar: `${import.meta.env.BASE_URL}stories/vannhon.jpg`,
    messages: [
      { id: 1, sender: "other", text: "Tao thích mày...." },
      { id: 2, sender: "me", text: "biến đi ba" }
    ]
  },
  {
    id: "Tất hùng",
    name: "Tat_Hung",
    initial: "H",
    avatar: `${import.meta.env.BASE_URL}stories/hung.jpg`,
    messages: [
      { id: 1, sender: "other", text: "anh Nhơn thích anh à?" },
      { id: 2, sender: "me", text: "đúng rồi sao z" },
      { id: 1, sender: "other", text: "tại em thích ảnh..." },
      { id: 2, sender: "me", text: "kệ mày" }
    ]
  },
  {
    id: "Khánh Phong",
    name: "Khánh Phong",
    initial: "P",
    avatar: `${import.meta.env.BASE_URL}stories/phong.jpg`,
    messages: [
      { id: 1, sender: "other", text: "nhớ a..." }
    ]
  }
];

// Khung nhắn tin: bên trái chọn người chat, bên phải hiển thị và gửi tin nhắn
function MessagesPanel() {
  // Toàn bộ danh sách các cuộc trò chuyện
  const [chats, setChats] = useState(INITIAL_CHATS);
  // ID người đang được chọn để nhắn tin
  const [selectedId, setSelectedId] = useState(INITIAL_CHATS[0].id);
  // Nội dung tin nhắn đang nhập ở ô input
  const [text, setText] = useState("");

  // Tìm cuộc trò chuyện đang mở dựa trên selectedId
  const activeChat = chats.find((c) => c.id === selectedId) || chats[0];

  // Gửi tin nhắn mới: tìm đúng cuộc trò chuyện đang mở và nối tin nhắn vào cuối mảng messages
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

  return (
    <section className="ig-chat-box">
      {/* Danh sách người chat bên trái */}
      <div className="ig-chat-sidebar">
        <div className="ig-chat-title">Tin nhắn</div>
        {chats.map((chat) => (
          <button
            key={chat.id}
            type="button"
            className={`ig-chat-user-btn ${chat.id === activeChat.id ? "is-active" : ""}`}
            onClick={() => setSelectedId(chat.id)}
          >
            <span className="ig-chat-avatar">
            {chat.avatar ? (
                <img src={chat.avatar} alt={chat.name} className="ig-chat-avatar-img" />
            ) : (
                chat.initial
            )}
            </span>
            <span className="ig-chat-user-name">{chat.name}</span>
          </button>
        ))}
      </div>

      {/* Khung hội thoại bên phải */}
      <div className="ig-chat-main">
        <div className="ig-chat-header">
          <span className="ig-chat-avatar">
        {activeChat.avatar ? (
            <img src={activeChat.avatar} alt={activeChat.name} className="ig-chat-avatar-img" />
        ) : (
            activeChat.initial
        )}
        </span>
          <strong>{activeChat.name}</strong>
        </div>

        <div className="ig-chat-messages">
          {activeChat.messages.map((msg) => (
            <div
              key={msg.id}
              className={`ig-chat-bubble ${msg.sender === "me" ? "is-me" : "is-other"}`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <form className="ig-chat-form" onSubmit={handleSend}>
          <input
            type="text"
            className="ig-chat-input"
            placeholder="Nhập tin nhắn..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit" className="ig-chat-send-btn">
            Gửi
          </button>
        </form>
      </div>
    </section>
  );
}

export default MessagesPanel;