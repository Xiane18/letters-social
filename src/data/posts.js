// Dữ liệu mẫu cho hàng Story ở đầu bảng tin (BASE_URL đảm bảo đúng đường dẫn trên GitHub Pages)
export const storiesData = [
  {
    id: 1,
    label: "Tin của bạn",
    initial: "+",
    isAdd: true,
    storyImage: `${import.meta.env.BASE_URL}stories/toi.jpg` // đổi thành tên ảnh của bạn trong public/stories/
  },
  {
    id: 2,
    label: "Van_Nhon",
    initial: "N",
    storyTime: "2 giờ trước",
    storyCaption: "Cảm thấy mình đẹp trai!",
    storyImage: `${import.meta.env.BASE_URL}stories/vannhon.jpg`
  },
  {
    id: 3,
    label: "KhanhPhong18",
    initial: "P",
    storyTime: "3 giờ trước",
    storyCaption: "Căng cực cùng với....",
    storyImage: `${import.meta.env.BASE_URL}stories/phong.jpg`
  },
  {
    id: 4,
    label: "P_Huy",
    initial: "H",
    storyTime: "5 giờ trước",
    storyCaption: "Góc học tập hôm nay",
    storyImage: `${import.meta.env.BASE_URL}stories/PHuy.jpg`
  },
  {
    id: 5,
    label: "Tat_Hung",
    initial: "T",
    storyTime: "7 giờ trước",
    storyCaption: "Chán cơm thèm phở ghê ",
    storyImage: `${import.meta.env.BASE_URL}stories/hung.jpg`
  },
  {
    id: 6,
    label: "linhchi",
    initial: "L",
    storyTime: "9 giờ trước",
    storyCaption: "Hoàng hôn đẹp quá mọi người ơi",
    storyImage: "https://picsum.photos/seed/linhchi/540/900"
  },
  {
    id: 7,
    label: "quang_huy",
    initial: "Q",
    storyTime: "12 giờ trước",
    storyCaption: "Code xuyên đêm",
    storyImage: "https://picsum.photos/seed/quanghuy/540/900"
  }
];

export const suggestionsData = [
  { id: 1, handle: "minh_anh", sub: "Gợi ý cho bạn", initial: "A" },
  { id: 2, handle: "quoc_bao", sub: "Có thể bạn biết", initial: "B" },
  { id: 3, handle: "hoai_nam", sub: "Gợi ý cho bạn", initial: "N" }
];

export const postsData = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    avatar: "https://picsum.photos/seed/avatar-minhanh/120/120",
    time: "2 giờ trước",
    content:
      "TÔI SẼ MUA IPHONE MỚI!",
    image: "https://picsum.photos/seed/post-iphone/800/500",
    likes: 12,
    comments: [
      { id: 1, user: "hoangnam", text: "Trời ơi cậu làm như cậu hay lắm!" },
      { id: 2, user: "ngoc_tram", text: "xấu quá." }
    ]
  },
  {
    id: 2,
    author: "Trần Thị B",
    avatar: "https://picsum.photos/seed/avatar-thib/120/120",
    time: "4 giờ trước",
    content:
      "Tìm người ăn bún bò chung.",
    image: "https://picsum.photos/seed/post-bunbo/800/500",
    likes: 8,
    comments: [
      {
        id: 1,
        user: "chau_gia_huy",
        text: "đi ăn mình đi má."
      }
    ]
  },
  {
    id: 3,
    author: "Lê Hoàng Nam",
    avatar: "https://picsum.photos/seed/avatar-hoangnam/120/120",
    time: "6 giờ trước",
    content:
      "100 năm nữa tôi sẽ ra sao?",
    image: "https://picsum.photos/seed/post-future/800/500",
    likes: 15,
    comments: []
  },
  {
    id: 4,
    author: "Phạm Ngọc Trâm",
    avatar: "https://picsum.photos/seed/avatar-ngoctram/120/120",
    time: "1 ngày trước",
    content:
      "nếu bạn biết thì bạn biết còn nếu không thì không .",
    image: "https://picsum.photos/seed/post-chill/800/500",
    likes: 21,
    comments: [{ id: 1, user: "thanh_tung", text: "Chuẩn bài luôn!" }]
  },
  {
    id: 5,
    author: "Đỗ Thanh Tùng",
    avatar: "https://picsum.photos/seed/avatar-thanhtung/120/120",
    time: "2 ngày trước",
    content: "Ngày mới xui xeo~.",
    image: "https://picsum.photos/seed/post-newday/800/500",
    likes: 9,
    comments: []
  }
];