require('dotenv').config();

// Validate required environment variables
const requiredEnvVars = ['MOMO_ACCESS_KEY', 'MOMO_SECRET_KEY', 'MOMO_PARTNER_CODE'];
const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
  throw new Error(`Missing required MoMo environment variables: ${missingVars.join(', ')}`);
}

module.exports = {
  accessKey: process.env.MOMO_ACCESS_KEY,
  secretKey: process.env.MOMO_SECRET_KEY,
  orderInfo: process.env.MOMO_ORDER_INFO || 'pay with MoMo',
  partnerCode: process.env.MOMO_PARTNER_CODE,
  redirectUrl: process.env.MOMO_REDIRECT_URL || 'http://localhost:5000/views/home.html',
  ipnUrl: process.env.MOMO_IPN_URL, // IPN callback URL - must be publicly accessible
  requestType: process.env.MOMO_REQUEST_TYPE || 'payWithMethod',
  extraData: process.env.MOMO_EXTRA_DATA || '',
  orderGroupId: process.env.MOMO_ORDER_GROUP_ID || '',
  autoCapture: process.env.MOMO_AUTO_CAPTURE === 'false' ? false : true,
  lang: process.env.MOMO_LANG || 'vi',
  // Use test endpoint in development, production endpoint in production
  apiUrl: process.env.NODE_ENV === 'production'
    ? 'https://payment.momo.vn/v2/gateway/api/create'
    : 'https://test-payment.momo.vn/v2/gateway/api/create'
};
