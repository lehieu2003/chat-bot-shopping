const crypto = require('crypto');

/**
 * Generate MoMo payment signature
 * @param {Object} params - Payment parameters
 * @param {String} secretKey - MoMo secret key
 * @returns {String} HMAC SHA256 signature
 */
function generateSignature(params, secretKey) {
    const {
        accessKey,
        amount,
        extraData = '',
        ipnUrl,
        orderId,
        orderInfo,
        partnerCode,
        redirectUrl,
        requestId,
        requestType
    } = params;

    // Create raw signature string (must be in alphabetical order)
    const rawSignature =
        'accessKey=' + accessKey +
        '&amount=' + amount +
        '&extraData=' + extraData +
        '&ipnUrl=' + ipnUrl +
        '&orderId=' + orderId +
        '&orderInfo=' + orderInfo +
        '&partnerCode=' + partnerCode +
        '&redirectUrl=' + redirectUrl +
        '&requestId=' + requestId +
        '&requestType=' + requestType;

    // Generate HMAC SHA256 signature
    const signature = crypto
        .createHmac('sha256', secretKey)
        .update(rawSignature)
        .digest('hex');

    return signature;
}

/**
 * Verify MoMo callback signature
 * @param {Object} callbackData - Data received from MoMo callback
 * @param {String} secretKey - MoMo secret key
 * @returns {Boolean} True if signature is valid
 */
function verifyCallbackSignature(callbackData, secretKey) {
    const {
        accessKey,
        amount,
        extraData = '',
        message,
        orderId,
        orderInfo,
        orderType,
        partnerCode,
        payType,
        requestId,
        responseTime,
        resultCode,
        transId,
        signature: receivedSignature
    } = callbackData;

    // Create raw signature string for callback (must match MoMo's order)
    const rawSignature =
        'accessKey=' + accessKey +
        '&amount=' + amount +
        '&extraData=' + extraData +
        '&message=' + message +
        '&orderId=' + orderId +
        '&orderInfo=' + orderInfo +
        '&orderType=' + orderType +
        '&partnerCode=' + partnerCode +
        '&payType=' + payType +
        '&requestId=' + requestId +
        '&responseTime=' + responseTime +
        '&resultCode=' + resultCode +
        '&transId=' + transId;

    // Generate expected signature
    const expectedSignature = crypto
        .createHmac('sha256', secretKey)
        .update(rawSignature)
        .digest('hex');

    // Compare signatures using timing-safe comparison
    return crypto.timingSafeEqual(
        Buffer.from(receivedSignature),
        Buffer.from(expectedSignature)
    );
}

/**
 * Check if MoMo callback indicates successful payment
 * @param {Number|String} resultCode - MoMo result code
 * @returns {Boolean} True if payment was successful
 */
function isPaymentSuccessful(resultCode) {
    return resultCode === 0 || resultCode === '0';
}

module.exports = {
    generateSignature,
    verifyCallbackSignature,
    isPaymentSuccessful
};
