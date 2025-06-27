# Fashion Advisor Chatbot

Chatbot tư vấn mua quần áo thông minh giúp người dùng tìm kiếm sản phẩm phù hợp, tư vấn phong cách và kích cỡ.

## Tính năng

- Tư vấn tìm kiếm quần áo theo nhiều tiêu chí
- Tư vấn kích cỡ phù hợp với người dùng
- Gợi ý phong cách phối đồ
- Tư vấn trang phục theo dịp
- Cung cấp thông tin về giá cả, chất liệu sản phẩm
- Lưu trữ lịch sử trò chuyện và sở thích cá nhân

## Cài đặt

### Phương pháp 1: Cài đặt thông thường

1. Clone repository:

```bash
git clone https://github.com/yourusername/fashion-advisor-chatbot.git
cd fashion-advisor-chatbot
```

1. Cài đặt các dependencies:

```bash
npm install
```

1. Tạo file .env trong thư mục gốc và cấu hình:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/fashion-chatbot
JWT_SECRET=your_jwt_secret_key_here
```

1. Khởi động ứng dụng:

```bash
npm start
```

### Phương pháp 2: Sử dụng Docker

1. Clone repository:

```bash
git clone https://github.com/yourusername/fashion-advisor-chatbot.git
cd fashion-advisor-chatbot
```

1. Chạy ứng dụng với Docker Compose:

```bash
docker-compose up -d
```

1. Để dừng các container:

```bash
docker-compose down
```

1. Để xem logs:

```bash
docker-compose logs -f
```

1. Để khởi động lại:

```bash
docker-compose restart
```

#### Chi tiết Docker

Ứng dụng này đã được cấu hình để dễ dàng chạy trong Docker với các tính năng:

- Sử dụng Node.js Alpine image để tối ưu kích thước container
- Kết nối tự động đến MongoDB container
- Volume để dữ liệu MongoDB được bảo toàn khi khởi động lại
- Các biến môi trường được cấu hình sẵn

Script hỗ trợ:

- `docker-start.ps1` (Windows PowerShell): Khởi động Docker containers
- `docker-import-products.ps1` (Windows PowerShell): Nhập dữ liệu sản phẩm vào MongoDB

Cấu trúc Docker:

- Dockerfile: Cấu hình container Node.js
- docker-compose.yml: Cấu hình dịch vụ Node.js và MongoDB
- .dockerignore: Loại trừ các tệp không cần thiết

## Cách sử dụng

1. Truy cập vào ứng dụng qua địa chỉ `http://localhost:3000`
2. Bắt đầu trò chuyện với chatbot bằng cách gửi tin nhắn
3. Bạn có thể hỏi chatbot về:
   - Tìm kiếm quần áo: "Tôi muốn tìm áo sơ mi trắng"
   - Tư vấn kích cỡ: "Size áo phù hợp với người cao 1m70, nặng 65kg là gì?"
   - Tư vấn phối đồ: "Mặc gì với quần jean xanh đậm?"
   - Giá cả: "Áo khoác dáng dài giá khoảng bao nhiêu?"
   - Tư vấn theo dịp: "Tôi cần trang phục đi tiệc"

## Cấu trúc dự án

```
fashion-advisor-chatbot/
│
├── models/             # Mô hình dữ liệu mongoose
│   ├── Product.js      # Mô hình sản phẩm
│   └── User.js         # Mô hình người dùng
│
├── routes/             # Định tuyến API
│   └── chatbotRoutes.js
│
├── services/           # Logic xử lý
│   ├── chatbotService.js # Xử lý hội thoại chính
│   ├── nlpService.js    # Xử lý ngôn ngữ tự nhiên
│   └── productService.js # Xử lý truy vấn sản phẩm
│
├── public/             # Tài nguyên tĩnh
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── index.html
│
├── .env                # Biến môi trường
├── app.js              # Entry point
├── package.json
└── README.md
```

## Công nghệ sử dụng

- Node.js và Express - Backend framework
- MongoDB và Mongoose - Cơ sở dữ liệu
- Natural - Thư viện xử lý ngôn ngữ tự nhiên
- HTML/CSS/JavaScript - Frontend
