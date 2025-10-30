const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define cart item schema
const CartItemSchema = new Schema({
    product: {
        type: Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
        index: true
    },
    quantity: {
        type: Number,
        default: 1,
        min: [1, 'Quantity must be at least 1'],
        max: [100, 'Quantity cannot exceed 100']
    },
    size: {
        type: String,
        trim: true,
        uppercase: true,
        enum: {
            values: ['XS', 'S', 'M', 'L', 'XL', 'XXL', ''],
            message: '{VALUE} is not a valid size'
        }
    },
    color: {
        type: String,
        trim: true,
        maxlength: [50, 'Color name too long']
    },
    addedAt: {
        type: Date,
        default: Date.now
    }
}, { _id: true });

// Define message schema for chat history
const MessageSchema = new Schema({
    role: {
        type: String,
        enum: {
            values: ['user', 'assistant'],
            message: '{VALUE} is not a valid role'
        },
        required: [true, 'Message role is required']
    },
    content: {
        type: String,
        required: [true, 'Message content is required'],
        maxlength: [10000, 'Message content too long']
    },
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    }
}, { _id: true });

// Define user schema
const UserSchema = new Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
        trim: true,
        minlength: [3, 'Username must be at least 3 characters'],
        maxlength: [30, 'Username cannot exceed 30 characters'],
        match: [/^[a-zA-Z0-9_-]+$/, 'Username can only contain letters, numbers, underscores and hyphens']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        maxlength: [100, 'Email cannot exceed 100 characters'],
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
        index: true
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [8, 'Password must be at least 8 characters'],
        select: false // Don't return password by default in queries
    },
    preferences: {
        budget: {
            min: {
                type: Number,
                default: 0,
                min: [0, 'Minimum budget cannot be negative']
            },
            max: {
                type: Number,
                default: 2000000,
                min: [0, 'Maximum budget cannot be negative'],
                validate: {
                    validator: function(value) {
                        return value >= this.preferences.budget.min;
                    },
                    message: 'Maximum budget must be greater than or equal to minimum budget'
                }
            }
        },
        favoriteColors: {
            type: [String],
            validate: {
                validator: function(arr) {
                    return arr.length <= 10;
                },
                message: 'Cannot have more than 10 favorite colors'
            }
        },
        favoriteStyles: {
            type: [String],
            validate: {
                validator: function(arr) {
                    return arr.length <= 10;
                },
                message: 'Cannot have more than 10 favorite styles'
            }
        },
        sizes: {
            tops: {
                type: String,
                trim: true,
                uppercase: true,
                enum: {
                    values: ['XS', 'S', 'M', 'L', 'XL', 'XXL', ''],
                    message: '{VALUE} is not a valid size'
                }
            },
            bottoms: {
                type: String,
                trim: true,
                uppercase: true,
                enum: {
                    values: ['XS', 'S', 'M', 'L', 'XL', 'XXL', ''],
                    message: '{VALUE} is not a valid size'
                }
            },
            shoes: {
                type: String,
                trim: true
            }
        }
    },
    chatHistory: {
        type: [MessageSchema],
        validate: {
            validator: function(arr) {
                return arr.length <= 1000; // Prevent excessive chat history
            },
            message: 'Chat history too large'
        }
    },
    shoppingCart: {
        type: [CartItemSchema],
        validate: {
            validator: function(arr) {
                return arr.length <= 50; // Prevent cart abuse
            },
            message: 'Shopping cart cannot exceed 50 items'
        }
    },
    isActive: {
        type: Boolean,
        default: true,
        index: true
    },
    lastLogin: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true, // Adds createdAt and updatedAt automatically
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Indexes for common queries
UserSchema.index({ email: 1 }, { unique: true, sparse: true });
UserSchema.index({ createdAt: -1 });
UserSchema.index({ isActive: 1, lastLogin: -1 });

// Virtual for cart total items
UserSchema.virtual('cartItemCount').get(function() {
    return this.shoppingCart.reduce((sum, item) => sum + item.quantity, 0);
});

// Virtual for cart total value (requires populated products)
UserSchema.virtual('cartTotal').get(function() {
    return this.shoppingCart.reduce((sum, item) => {
        if (item.product && item.product.price) {
            return sum + (item.product.price * item.quantity);
        }
        return sum;
    }, 0);
});

// Pre-save middleware to update lastLogin
UserSchema.pre('save', function(next) {
    if (this.isModified('password')) {
        // Password is already hashed in controller
        this.lastLogin = new Date();
    }
    next();
});

module.exports = mongoose.model('User', UserSchema);
