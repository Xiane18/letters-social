import { useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import MessagesPanel from "./components/MessagesPanel";
import ProfilePage from "./components/ProfilePage";
import FloatingChat from "./components/FloatingChat";
import "./App.css";

function App() {
  // Tab đang chọn ở menu trái (home, messages, profile, search, post...)
  const [activeNav, setActiveNav] = useState("home");
  // Trạng thái ẩn hoặc hiện bảng tin ở cột giữa
  const [showFeed, setShowFeed] = useState(true);
  // Bật/tắt form đăng bài viết mới
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  // Bộ đếm để tự động đưa con trỏ vào ô tìm kiếm mỗi khi bấm nút Search
  const [searchFocusCount, setSearchFocusCount] = useState(0);
  // Giao diện Sáng/Tối, đọc lại từ localStorage để không bị mất khi F5
  const [theme, setTheme] = useState(
    () => localStorage.getItem("letters-theme") || "dark"
  );

  // Chuyển đổi qua lại giữa giao diện tối ("dark") và sáng ("light")
  function handleToggleTheme() {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      localStorage.setItem("letters-theme", next);
      return next;
    });
  }

  // Xử lý khi người dùng bấm chọn một mục ở thanh điều hướng bên trái
  function handleSelectNav(navId) {
    setActiveNav(navId);
    if (navId === "post") {
      setShowFeed(true);
      setIsCreateOpen((prev) => !prev);
    }
    if (navId === "search") {
      setShowFeed(true);
      setSearchFocusCount((prev) => prev + 1);
    }
  }

  return (
    /* Bố cục 3 cột: Sidebar trái (Header) - Nội dung chính (main) - Gợi ý phải (Footer) */
    <div className={`ig-app-layout ${theme === "light" ? "theme-light" : ""}`}>
      <Header
        activeNav={activeNav}
        setActiveNav={handleSelectNav}
        showFeed={showFeed}
        onToggleFeed={() => setShowFeed((prev) => !prev)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Điều hướng có điều kiện: chọn tab nào thì hiển thị component tương ứng */}
      <main className="ig-center-main">
        {activeNav === "messages" ? (
          <MessagesPanel />
        ) : activeNav === "profile" ? (
          <ProfilePage />
        ) : showFeed ? (
          <NewsFeed
            isCreateOpen={isCreateOpen}
            setIsCreateOpen={setIsCreateOpen}
            searchFocusCount={searchFocusCount}
          />
        ) : (
          <div className="ig-hidden-feed">
            Bảng tin đang được ẩn. Nhấn <strong>Hiện bảng tin</strong> để hiển thị lại.
          </div>
        )}
      </main>

      <Footer />

      {/* Box chat nhỏ ở góc phải màn hình (ẩn khi đang mở trang Messages toàn màn hình) */}
      {activeNav !== "messages" && <FloatingChat />}
    </div>
  );
}

export default App;