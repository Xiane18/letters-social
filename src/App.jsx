import { useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [activeNav, setActiveNav] = useState("home");
  const [showFeed, setShowFeed] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  function handleSelectNav(navId) {
    setActiveNav(navId);
    if (navId === "post") {
      setShowFeed(true);
      setIsCreateOpen((prev) => !prev);
    }
  }

  return (
    <div className="ig-app-layout">
      <Header
        activeNav={activeNav}
        setActiveNav={handleSelectNav}
        showFeed={showFeed}
        onToggleFeed={() => setShowFeed((prev) => !prev)}
      />

      <main className="ig-center-main">
        {showFeed ? (
          <NewsFeed
            isCreateOpen={isCreateOpen}
            setIsCreateOpen={setIsCreateOpen}
          />
        ) : (
          <div className="ig-hidden-feed">
            Bảng tin đang được ẩn. Nhấn <strong>Hiện bảng tin</strong> để hiển thị lại.
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;