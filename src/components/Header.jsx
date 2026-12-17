// Thanh điều hướng bên trái: nhận các props trạng thái và hàm callback từ App.jsx
function Header({
  activeNav,
  setActiveNav,
  showFeed,
  onToggleFeed,
  theme,
  onToggleTheme
}) {
  // Danh sách các mục menu chính
  const navItems = [
    { id: "home", label: "Home", icon: "⌂" },
    { id: "reels", label: "Reels", icon: "▶" },
    { id: "messages", label: "Messages", icon: "✉", badge: 1 },
    { id: "search", label: "Search", icon: "⌕" },
    { id: "notifications", label: "Notifications", icon: "♡", dot: true },
    { id: "profile", label: "Profile", icon: "●" }
  ];

  return (
    <aside className="ig-sidebar-left">
      <div className="ig-brand">Letters</div>

      <nav className="ig-nav-list">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`ig-nav-item ${activeNav === item.id ? "is-active" : ""}`}
            onClick={() => setActiveNav(item.id)}
          >
            <span className="ig-nav-icon-box">
              <span className="ig-nav-symbol">{item.icon}</span>
              {item.badge && <span className="ig-badge">{item.badge}</span>}
              {item.dot && <span className="ig-dot" />}
            </span>
            <span className="ig-nav-label">{item.label}</span>
          </button>
        ))}

        <div className="ig-create-group">
          <div className="ig-create-label">Create new</div>
          <button
            type="button"
            className={`ig-nav-item ${activeNav === "post" ? "is-active" : ""}`}
            onClick={() => setActiveNav("post")}
          >
            <span className="ig-nav-icon-box">
              <span className="ig-nav-symbol">⊕</span>
            </span>
            <span className="ig-nav-label">Post</span>
          </button>
        </div>
      </nav>

      <div className="ig-sidebar-footer">
        <button
          type="button"
          className="ig-nav-item"
          onClick={() => setActiveNav("more")}
        >
          <span className="ig-nav-icon-box">
            <span className="ig-nav-symbol">≡</span>
          </span>
          <span className="ig-nav-label">More</span>
        </button>

        <button
          type="button"
          className="ig-toggle-btn"
          onClick={onToggleTheme}
        >
          {theme === "dark" ? "☀ Giao diện sáng" : "🌙 Giao diện tối"}
        </button>

        <button
          type="button"
          className="ig-toggle-btn"
          onClick={onToggleFeed}
        >
          {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
        </button>
      </div>
    </aside>
  );
}

export default Header;