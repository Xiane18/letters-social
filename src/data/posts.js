export const storiesData = [
  { id: 1, label: "Tin của bạn", initial: "+", isAdd: true },
  { id: 2, label: "minh_anh", initial: "M" },
  { id: 3, label: "hoangnam", initial: "H" },
  { id: 4, label: "ngoc_tram", initial: "N" },
  { id: 5, label: "thanh_tung", initial: "T" },
  { id: 6, label: "linhchi", initial: "L" },
  { id: 7, label: "quang_huy", initial: "Q" }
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
    time: "2 giờ trước",
    content:
      "TÔI SẼ MUA IPHONE MỚI!",
    likes: 12,
    comments: [
      { id: 1, user: "hoangnam", text: "Trời ơi cậu làm như cậu hay lắm!" },
      { id: 2, user: "ngoc_tram", text: "xấu quá." }
    ]
  },
  {
    id: 2,
    author: "Trần Thị B",
    time: "4 giờ trước",
    content:
      "Tìm người ăn bún bò chung.",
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
    time: "6 giờ trước",
    content:
      "100 năm nữa tôi sẽ ra sao?",
    likes: 15,
    comments: []
  },
  {
    id: 4,
    author: "Phạm Ngọc Trâm",
    time: "1 ngày trước",
    content:
      "nếu bạn biết thì bạn biết còn nếu không thì không .",
    likes: 21,
    comments: [{ id: 1, user: "thanh_tung", text: "Chuẩn bài luôn!" }]
  },
  {
    id: 5,
    author: "Đỗ Thanh Tùng",
    time: "2 ngày trước",
    content: "Ngày mới xui xeo~.",
    likes: 9,
    comments: []
  }
];