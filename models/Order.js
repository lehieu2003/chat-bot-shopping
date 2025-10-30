const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define order item schema
const OrderItemSchema = new Schema({
    product: {
        type: Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    quantity: {
        type: Number,
        required: true,
        min: 1
    },
    size: {
        type: String
    },
    color: {
        type: String
    },
    // Snapshot of product details at time of purchase
    imageUrl: String
}, { _id: true });

// Define order schema
const OrderSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    orderNumber: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    items: [OrderItemSchema],

    // Payment information
    payment: {
        method: {
            type: String,
            enum: ['momo', 'cod', 'bank_transfer'],
            default: 'momo'
        },
        status: {
            type: String,
            enum: ['pending', 'completed', 'failed', 'refunded', 'cancelled'],
            default: 'pending',
            index: true
        },
        transactionId: {
            type: String,
            index: true
        },
        amount: {
            type: Number,
            required: true,
            min: 0
        },
        currency: {
            type: String,
            default: 'VND'
        },
        paidAt: Date,

        // MoMo specific fields
        momoData: {
            orderId: String,
            requestId: String,
            signature: String,
            resultCode: Number,
            message: String
        }
    },

    // Order status
    status: {
        type: String,
        enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
        default: 'pending',
        index: true
    },

    // Shipping information
    shipping: {
        address: {
            street: String,
            city: String,
            province: String,
            postalCode: String,
            country: {
                type: String,
                default: 'Vietnam'
            }
        },
        phone: String,
        notes: String,
        trackingNumber: String,
        shippedAt: Date,
        deliveredAt: Date
    },

    // Totals
    subtotal: {
        type: Number,
        required: true,
        min: 0
    },
    shippingFee: {
        type: Number,
        default: 0,
        min: 0
    },
    tax: {
        type: Number,
        default: 0,
        min: 0
    },
    discount: {
        type: Number,
        default: 0,
        min: 0
    },
    total: {
        type: Number,
        required: true,
        min: 0
    },

    // Metadata
    notes: String,
    cancelReason: String,
    refundReason: String,

}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Indexes for common queries
OrderSchema.index({ createdAt: -1 });
OrderSchema.index({ user: 1, createdAt: -1 });
OrderSchema.index({ 'payment.status': 1, createdAt: -1 });

// Virtual for order total items count
OrderSchema.virtual('itemCount').get(function() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
});

// Method to check if order can be cancelled
OrderSchema.methods.canBeCancelled = function() {
    return ['pending', 'processing'].includes(this.status) &&
           this.payment.status !== 'completed';
};

// Static method to generate unique order number
OrderSchema.statics.generateOrderNumber = async function() {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `ORD-${timestamp}-${random}`;
};

module.exports = mongoose.model('Order', OrderSchema);
