import { useState } from "react";

// Dữ liệu mẫu cho trang cá nhân (sử dụng BASE_URL để ảnh trong public/ chạy đúng khi deploy)
const PROFILE_DATA = {
  name: "Châu Gia Huy",
  handle: "@chau_gia_huy",
  bio: "Thích code web, chụp ảnh và chia sẻ những khoảnh khắc hằng ngày.",
  // Có thể đổi sang ảnh trong máy: `${import.meta.env.BASE_URL}stories/vannhon.jpg`
  avatar: "https://picsum.photos/seed/profile-huy/240/240",
  followers: 128,
  following: 84,
  photos: [
    `${import.meta.env.BASE_URL}stories/real.jpg`,
    `${import.meta.env.BASE_URL}stories/neymar.jpg`,
    `${import.meta.env.BASE_URL}stories/real2.jpg`,
    `${import.meta.env.BASE_URL}stories/barca.jpg`,
    `${import.meta.env.BASE_URL}stories/nhen.jpg`,
    `${import.meta.env.BASE_URL}stories/meo.jpg`,
  ]
};

// Trang cá nhân: hiển thị avatar, thông số, tiểu sử và lưới ảnh
function ProfilePage() {
  // Đọc avatar đã lưu từ localStorage (nếu có) để không bị mất khi chuyển tab hoặc F5
  const [avatarUrl, setAvatarUrl] = useState(
    () => localStorage.getItem("letters-profile-avatar") || PROFILE_DATA.avatar
  );

  // Đọc file ảnh người dùng chọn từ máy thành chuỗi Base64 rồi lưu vào state + localStorage
  function handleAvatarChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarUrl(reader.result);
        localStorage.setItem("letters-profile-avatar", reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  return (
    <section className="ig-profile-page">
      <div className="ig-profile-header">
        <div className="ig-profile-avatar-col">
          <div className="ig-profile-avatar">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={PROFILE_DATA.name}
                className="ig-profile-avatar-img"
              />
            ) : (
              PROFILE_DATA.name.charAt(0).toUpperCase()
            )}
          </div>

          <label className="ig-profile-upload-btn">
            Đổi ảnh đại diện
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleAvatarChange}
            />
          </label>
        </div>

        <div className="ig-profile-info">
          <h2 className="ig-profile-name">{PROFILE_DATA.name}</h2>
          <div className="ig-profile-handle">{PROFILE_DATA.handle}</div>

          <div className="ig-profile-stats">
            <span>
              <strong>{PROFILE_DATA.photos.length}</strong> bài viết
            </span>
            <span>
              <strong>{PROFILE_DATA.followers}</strong> người theo dõi
            </span>
            <span>
              <strong>{PROFILE_DATA.following}</strong> đang theo dõi
            </span>
          </div>

          <p className="ig-profile-bio">{PROFILE_DATA.bio}</p>
        </div>
      </div>

      <div className="ig-profile-grid">
        {PROFILE_DATA.photos.map((photo, idx) => (
          <div key={idx} className="ig-profile-grid-item">
            <img src={photo} alt={`Ảnh cá nhân ${idx + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProfilePage;
