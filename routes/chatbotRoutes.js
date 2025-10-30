const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const auth = require('../middleware/auth');
const {
    messageValidation,
    addToCartValidation,
    updateCartValidation,
    removeFromCartValidation,
    searchProductsValidation,
    paymentValidation
} = require('../middleware/validators/chatValidator');
const { chatLimiter, paymentLimiter } = require('../middleware/rateLimiter');

// MoMo callback endpoint (must be BEFORE auth middleware)
// This endpoint is called by MoMo's servers, not by authenticated users
router.post('/momo/callback', chatController.momoCallback);

// Apply auth middleware to all other chatbot routes
router.use(auth);

// Endpoint xử lý tin nhắn (with rate limiting)
router.post('/message', chatLimiter, messageValidation, chatController.processMessage);

// Endpoint lấy lịch sử chat
router.get('/history/:userId', chatController.getChatHistory);

// Endpoint cập nhật thông tin người dùng
router.put('/user/:userId', chatController.updateUser);

// Endpoint lấy sản phẩm gợi ý
router.get('/recommendations', searchProductsValidation, chatController.getRecommendations);

// Endpoint lấy thông tin chi tiết sản phẩm
router.get('/product/:productId', chatController.getProductDetails);

// Endpoint lấy các sản phẩm tương tự
router.get('/similar-products', chatController.getSimilarProducts);

// Endpoint thêm sản phẩm vào giỏ hàng
router.post('/cart', addToCartValidation, chatController.addToCart);

// Endpoint lấy thông tin giỏ hàng
router.get('/cart', chatController.getCart);

// Endpoint cập nhật số lượng sản phẩm trong giỏ hàng
router.put('/cart/update', updateCartValidation, chatController.updateCartItem);

// Endpoint xóa sản phẩm khỏi giỏ hàng
router.delete('/cart/remove', removeFromCartValidation, chatController.removeCartItem);

// Endpoint for payment cart (with strict rate limiting)
router.post('/cart/payment', paymentLimiter, paymentValidation, chatController.paymentCart);

// Endpoint for checking MoMo transaction status
router.post('/momo/check-status', chatController.checkMomoTransactionStatus);

module.exports = router;
