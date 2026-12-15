import { useState } from "react";
import { suggestionsData } from "../data/posts";

function Footer() {
  const [followed, setFollowed] = useState([]);

  function toggleFollow(id) {
    setFollowed((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <aside className="ig-sidebar-right">
      <div className="ig-account-card">
        <div className="ig-account-left">
          <div className="ig-avatar-circle">H</div>
          <div>
            <div className="ig-account-handle">chau_gia_huy</div>
            <div className="ig-account-name">Châu Gia Huy</div>
          </div>
        </div>
        <button type="button" className="ig-link-blue">
          Chuyển
        </button>
      </div>

      <div className="ig-suggest-box">
        <div className="ig-suggest-head">
          <span>Gợi ý cho bạn</span>
          <button type="button" className="ig-link-light">
            Xem tất cả
          </button>
        </div>

        <ul className="ig-suggest-list">
          {suggestionsData.map((person) => {
            const isFollowed = followed.includes(person.id);
            return (
              <li key={person.id} className="ig-suggest-row">
                <div className="ig-suggest-user">
                  <div className="ig-suggest-avatar">{person.initial}</div>
                  <div>
                    <div className="ig-suggest-handle">{person.handle}</div>
                    <div className="ig-suggest-sub">{person.sub}</div>
                  </div>
                </div>
                <button
                  type="button"
                  className={`ig-follow-btn ${isFollowed ? "is-followed" : ""}`}
                  onClick={() => toggleFollow(person.id)}
                >
                  {isFollowed ? "Đang theo dõi" : "Theo dõi"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <footer className="ig-right-footer">
        <p>Giới thiệu · Trợ giúp · Quyền riêng tư</p>
        <p>© 2026 LETTERS SOCIAL MINI · Thực hành React Buổi 5</p>
      </footer>
    </aside>
  );
}

export default Footer;