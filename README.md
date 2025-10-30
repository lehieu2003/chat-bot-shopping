# Fashion Advisor Chatbot

## Giới thiệu

**Fashion Advisor Chatbot** là một ứng dụng web chatbot thông minh giúp người dùng tư vấn mua sắm quần áo. Hệ thống sử dụng xử lý ngôn ngữ tự nhiên (NLP) để hiểu câu hỏi của người dùng và đưa ra gợi ý sản phẩm phù hợp, tư vấn phong cách, kích cỡ và nhiều tính năng khác.

## Tính năng chính

### 1. Quản lý người dùng
- **Đăng ký tài khoản**: Người dùng có thể tạo tài khoản mới với email và mật khẩu
- **Đăng nhập**: Xác thực người dùng bằng JWT (JSON Web Token)
- **Quản lý hồ sơ**: Lưu trữ thông tin sở thích cá nhân (ngân sách, màu sắc yêu thích, phong cách, kích cỡ)

### 2. Chatbot tư vấn thông minh
- **Tìm kiếm sản phẩm**: Tìm quần áo theo nhiều tiêu chí (loại, giá, màu sắc, chất liệu, phong cách)
- **Tư vấn kích cỡ**: Gợi ý size phù hợp dựa trên chiều cao và cân nặng
- **Tư vấn phong cách**: Gợi ý cách phối đồ và trang phục theo dịp (casual, formal, party, work, beach)
- **Thông tin sản phẩm**: Cung cấp chi tiết về giá cả, chất liệu, màu sắc có sẵn
- **Xử lý ngôn ngữ tự nhiên**: Hiểu câu hỏi bằng tiếng Việt và tiếng Anh

### 3. Giỏ hàng
- **Thêm sản phẩm**: Thêm sản phẩm vào giỏ hàng với lựa chọn size và màu
- **Quản lý giỏ hàng**: Xem, cập nhật số lượng, xóa sản phẩm
- **Hiển thị số lượng**: Icon giỏ hàng hiển thị số sản phẩm đang có

### 4. Lịch sử trò chuyện
- Lưu trữ toàn bộ lịch sử chat của người dùng
- Tự động load lịch sử khi người dùng đăng nhập lại

## Công nghệ sử dụng

### Backend
- **Node.js** v16+: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: Cơ sở dữ liệu NoSQL
- **Mongoose**: ODM cho MongoDB
- **Natural**: Thư viện xử lý ngôn ngữ tự nhiên (NLP)
- **JWT (jsonwebtoken)**: Xác thực người dùng
- **bcryptjs**: Mã hóa mật khẩu

### Frontend
- **HTML5/CSS3**: Giao diện người dùng
- **JavaScript (Vanilla)**: Logic frontend
- **Responsive Design**: Hỗ trợ mobile và desktop

### DevOps
- **Docker & Docker Compose**: Containerization
- **nodemon**: Auto-reload trong development

## Cấu trúc dự án

```
fashion-advisor-chatbot/
│
├── controllers/           # Controllers xử lý logic nghiệp vụ
│   ├── authController.js      # Xử lý đăng ký, đăng nhập
│   └── chatController.js      # Xử lý chat và giỏ hàng
│
├── models/               # Mongoose models
│   ├── Product.js           # Schema sản phẩm
│   └── User.js              # Schema người dùng (bao gồm cart & chat history)
│
├── routes/               # API routes
│   ├── authRoutes.js        # Routes xác thực (/api/auth/*)
│   ├── chatbotRoutes.js     # Routes chatbot (/api/chatbot/*)
│   └── apiTestRoutes.js     # Routes test API
│
├── services/             # Business logic services
│   ├── chatbotService.js    # Logic xử lý hội thoại chính
│   ├── nlpService.js        # Xử lý ngôn ngữ tự nhiên
│   └── productService.js    # Xử lý truy vấn sản phẩm
│
├── middleware/           # Express middleware
│   └── auth.js              # Middleware xác thực JWT
│
├── public/               # Frontend static files
│   ├── css/
│   │   ├── style.css        # Styles chính
│   │   ├── login.css        # Styles trang login
│   │   └── register.css     # Styles trang register
│   ├── js/
│   │   ├── script.js        # Logic chat chính
│   │   ├── login.js         # Logic login
│   │   ├── register.js      # Logic đăng ký
│   │   └── cart.js          # Logic giỏ hàng
│   ├── index.html           # Trang chat chính
│   ├── login.html           # Trang đăng nhập
│   ├── register.html        # Trang đăng ký
│   └── cart.html            # Trang giỏ hàng
│
├── .env                  # Biến môi trường (không commit)
├── .dockerignore         # Files bỏ qua khi build Docker
├── Dockerfile            # Cấu hình Docker image
├── docker-compose.yml    # Cấu hình Docker services
├── app.js                # Entry point của ứng dụng
├── server.js             # Server configuration
├── importProducts.js     # Script import dữ liệu sản phẩm
├── seed.js               # Script seed database
└── package.json          # Dependencies và scripts
```

## Cài đặt và Chạy

### Yêu cầu hệ thống
- Node.js v16 trở lên
- MongoDB v4.4 trở lên (hoặc sử dụng Docker)
- npm hoặc yarn

### Phương pháp 1: Cài đặt thông thường

#### Bước 1: Clone repository
```bash
git clone https://github.com/yourusername/fashion-advisor-chatbot.git
cd fashion-advisor-chatbot
```

#### Bước 2: Cài đặt dependencies
```bash
npm install
```

#### Bước 3: Cấu hình biến môi trường
Tạo file `.env` trong thư mục gốc:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/fashion-chatbot
JWT_SECRET=your_jwt_secret_key_here_change_this_in_production
```

#### Bước 4: Khởi động MongoDB
Đảm bảo MongoDB đang chạy trên máy local:
```bash
# Ubuntu/Debian
sudo systemctl start mongod

# macOS (với Homebrew)
brew services start mongodb-community

# Windows
net start MongoDB
```

#### Bước 5: Import dữ liệu sản phẩm (tùy chọn)
```bash
node importProducts.js
# hoặc
node seed.js
```

#### Bước 6: Khởi động ứng dụng
```bash
# Production mode
npm start

# Development mode (auto-reload)
npm run dev
```

Truy cập ứng dụng tại: `http://localhost:3000`

### Phương pháp 2: Sử dụng Docker (Khuyên dùng)

#### Bước 1: Clone repository
```bash
git clone https://github.com/yourusername/fashion-advisor-chatbot.git
cd fashion-advisor-chatbot
```

#### Bước 2: Khởi động với Docker Compose
```bash
# Khởi động containers (chạy ở background)
docker-compose up -d

# Hoặc chạy ở foreground để xem logs
docker-compose up
```

#### Bước 3: Import dữ liệu sản phẩm (lần đầu tiên)
```bash
# Linux/macOS
./docker-import-products.sh

# Windows PowerShell
.\docker-import-products.ps1
```

#### Các lệnh Docker hữu ích
```bash
# Xem logs
docker-compose logs -f

# Xem logs của service cụ thể
docker-compose logs -f app

# Dừng containers
docker-compose down

# Dừng và xóa volumes (xóa cả database)
docker-compose down -v

# Khởi động lại
docker-compose restart

# Rebuild images
docker-compose up -d --build
```

Truy cập ứng dụng tại: `http://localhost:3000`

#### Chi tiết cấu hình Docker
- **Node.js Alpine image**: Image nhẹ tối ưu kích thước
- **MongoDB container**: Tự động khởi động cùng app
- **Volume persistence**: Dữ liệu MongoDB được lưu trong volume `mongodb_data`
- **Auto-restart**: Containers tự động khởi động lại khi bị lỗi

## Sử dụng

### 1. Đăng ký tài khoản
1. Truy cập `http://localhost:3000/register.html`
2. Điền thông tin: username, email, password
3. Nhập thông tin sở thích (ngân sách, màu sắc, phong cách, kích cỡ)
4. Nhấn "Đăng ký"

### 2. Đăng nhập
1. Truy cập `http://localhost:3000/login.html`
2. Nhập email và password
3. Nhấn "Đăng nhập"
4. Hệ thống sẽ chuyển đến trang chat chính

### 3. Trò chuyện với Chatbot
Bạn có thể hỏi chatbot về:

#### Tìm kiếm sản phẩm
- "Tôi muốn tìm áo sơ mi trắng"
- "Có áo khoác nào dưới 500k không?"
- "Tìm quần jean xanh size M"
- "Cho tôi xem váy đi tiệc"

#### Tư vấn kích cỡ
- "Size áo phù hợp với người cao 1m70, nặng 65kg là gì?"
- "Tôi cao 1m60 nặng 50kg nên mặc size nào?"

#### Tư vấn phối đồ
- "Mặc gì với quần jean xanh đậm?"
- "Gợi ý trang phục đi làm"
- "Tôi cần trang phục đi tiệc"

#### Thông tin giá cả
- "Áo khoác dáng dài giá khoảng bao nhiêu?"
- "Sản phẩm nào dưới 1 triệu?"

#### Thêm vào giỏ hàng
- Sau khi chatbot gợi ý sản phẩm, nhấn nút "Thêm vào giỏ" trên card sản phẩm
- Chọn size và màu sắc
- Xem giỏ hàng bằng cách nhấn icon giỏ hàng ở góc trên

### 4. Quản lý giỏ hàng
1. Nhấn icon giỏ hàng (hiển thị số sản phẩm)
2. Xem danh sách sản phẩm, cập nhật số lượng hoặc xóa
3. Tiến hành thanh toán (nếu có tích hợp)

## API Endpoints

### Authentication
```
POST   /api/auth/register          # Đăng ký người dùng mới
POST   /api/auth/login             # Đăng nhập
GET    /api/auth/me                # Lấy thông tin user hiện tại (cần JWT)
GET    /api/auth/check-user/:email # Kiểm tra user tồn tại (debug)
```

### Chatbot
```
POST   /api/chatbot/message        # Gửi tin nhắn đến chatbot
GET    /api/chatbot/history        # Lấy lịch sử chat (cần JWT)
POST   /api/chatbot/clear-history  # Xóa lịch sử chat (cần JWT)
```

### Shopping Cart
```
GET    /api/chatbot/cart           # Lấy giỏ hàng (cần JWT)
POST   /api/chatbot/cart           # Thêm sản phẩm vào giỏ (cần JWT)
PUT    /api/chatbot/cart/:itemId   # Cập nhật sản phẩm trong giỏ (cần JWT)
DELETE /api/chatbot/cart/:itemId   # Xóa sản phẩm khỏi giỏ (cần JWT)
```

### Products
```
GET    /api/chatbot/products       # Lấy danh sách sản phẩm (có filter)
GET    /api/chatbot/products/:id   # Lấy chi tiết 1 sản phẩm
```

## Database Schema

### User Model
```javascript
{
  username: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  preferences: {
    budget: { min: Number, max: Number },
    favoriteColors: [String],
    favoriteStyles: [String],
    sizes: { tops: String, bottoms: String, shoes: String }
  },
  chatHistory: [{
    role: String ('user' | 'assistant'),
    content: String,
    timestamp: Date
  }],
  shoppingCart: [{
    product: ObjectId (ref: Product),
    quantity: Number,
    size: String,
    color: String
  }]
}
```

### Product Model
```javascript
{
  name: String,
  category: String (tops|bottoms|dresses|outerwear|accessories|shoes),
  subCategory: String,
  gender: String (men|women|unisex),
  description: String,
  price: Number,
  sizes: [String] (XS|S|M|L|XL|XXL),
  colors: [String],
  material: String,
  occasions: [String] (casual|formal|sports|party|work|beach),
  style: [String] (classic|modern|vintage|sporty|boho|minimalist),
  imageUrl: String,
  inStock: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Testing

### Chạy tests
```bash
npm test
```

### Test API với Postman
Import collection từ file `postman_collection.json` (nếu có)

### Test endpoints với curl
```bash
# Đăng ký
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"123456"}'

# Đăng nhập
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}'

# Gửi message (cần token)
curl -X POST http://localhost:3000/api/chatbot/message \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"message":"Tìm áo sơ mi trắng"}'
```

## Troubleshooting

### MongoDB connection error
```bash
# Kiểm tra MongoDB có đang chạy không
# Linux/macOS
sudo systemctl status mongod

# Windows
sc query MongoDB

# Nếu dùng Docker, kiểm tra container
docker ps | grep mongo
```

### Port 3000 đã được sử dụng
```bash
# Tìm process đang dùng port 3000
# Linux/macOS
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Hoặc đổi port trong file .env
PORT=3001
```

### Docker containers không start
```bash
# Xem logs để debug
docker-compose logs

# Rebuild containers
docker-compose down
docker-compose up --build

# Xóa volumes và rebuild từ đầu
docker-compose down -v
docker-compose up --build
```

### Lỗi JWT token invalid
- Token có thể đã hết hạn, cần đăng nhập lại
- Kiểm tra JWT_SECRET trong file .env phải giống nhau
- Clear localStorage trong browser và đăng nhập lại

## Đóng góp

Contributions luôn được chào đón! Để đóng góp:

1. Fork repository
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## Roadmap

### Các tính năng dự định phát triển:
- [ ] Tích hợp AI/ML models mạnh hơn (GPT, Claude API)
- [ ] Hệ thống đánh giá và review sản phẩm
- [ ] Tích hợp thanh toán online (VNPay, MoMo, Stripe)
- [ ] Hệ thống tracking đơn hàng
- [ ] Gợi ý sản phẩm dựa trên lịch sử mua hàng
- [ ] Tích hợp AR/VR thử đồ ảo
- [ ] Mobile app (React Native/Flutter)
- [ ] Admin dashboard quản lý sản phẩm
- [ ] Multi-language support
- [ ] Social login (Google, Facebook)

## License

MIT License - xem file [LICENSE](LICENSE) để biết thêm chi tiết

## Liên hệ

- Email: support@fashionadvisor.com
- GitHub: [https://github.com/yourusername/fashion-advisor-chatbot](https://github.com/yourusername/fashion-advisor-chatbot)
- Website: [https://fashionadvisor.com](https://fashionadvisor.com)

## Credits

Dự án được phát triển bởi [Your Name/Team Name]

Sử dụng các thư viện và công nghệ mã nguồn mở:
- Node.js
- Express.js
- MongoDB
- Natural NLP
- và nhiều thư viện khác (xem `package.json`)

---

**Happy Shopping with AI!**
