const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
        minlength: [3, 'Product name must be at least 3 characters'],
        maxlength: [200, 'Product name cannot exceed 200 characters'],
        index: true
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        lowercase: true,
        trim: true,
        enum: {
            values: ['tops', 'bottoms', 'dresses', 'outerwear', 'accessories', 'shoes'],
            message: '{VALUE} is not a valid category'
        },
        index: true
    },
    subCategory: {
        type: String,
        required: [true, 'Sub-category is required'],
        trim: true,
        maxlength: [100, 'Sub-category name too long']
    },
    gender: {
        type: String,
        required: [true, 'Gender is required'],
        lowercase: true,
        enum: {
            values: ['men', 'women', 'unisex'],
            message: '{VALUE} is not a valid gender'
        },
        index: true
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true,
        minlength: [10, 'Description must be at least 10 characters'],
        maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative'],
        max: [100000000, 'Price is too high'],
        index: true
    },
    sizes: [{
        type: String,
        uppercase: true,
        enum: {
            values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
            message: '{VALUE} is not a valid size'
        }
    }],
    colors: [{
        type: String,
        trim: true,
        maxlength: [50, 'Color name too long']
    }],
    material: {
        type: String,
        trim: true,
        maxlength: [100, 'Material name too long']
    },
    occasions: [{
        type: String,
        lowercase: true,
        enum: {
            values: ['casual', 'formal', 'sports', 'party', 'work', 'beach'],
            message: '{VALUE} is not a valid occasion'
        }
    }],
    style: [{
        type: String,
        lowercase: true,
        enum: {
            values: ['classic', 'modern', 'vintage', 'sporty', 'boho', 'minimalist'],
            message: '{VALUE} is not a valid style'
        }
    }],
    imageUrl: {
        type: String,
        trim: true,
        maxlength: [500, 'Image URL too long']
    },
    inStock: {
        type: Boolean,
        default: true,
        index: true
    },
    stock: {
        type: Number,
        default: 0,
        min: [0, 'Stock cannot be negative']
    },
    featured: {
        type: Boolean,
        default: false,
        index: true
    },
    viewCount: {
        type: Number,
        default: 0,
        min: 0
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Compound indexes for common queries
ProductSchema.index({ category: 1, gender: 1 });
ProductSchema.index({ price: 1, inStock: 1 });
ProductSchema.index({ category: 1, price: 1 });
ProductSchema.index({ inStock: 1, featured: 1, createdAt: -1 });
ProductSchema.index({ name: 'text', description: 'text' }); // Text search index

// Virtual for availability status
ProductSchema.virtual('isAvailable').get(function() {
    return this.inStock && this.stock > 0;
});

// Pre-save middleware to auto-update inStock based on stock
ProductSchema.pre('save', function(next) {
    if (this.isModified('stock')) {
        this.inStock = this.stock > 0;
    }
    next();
});

// Instance method to increment view count
ProductSchema.methods.incrementViewCount = async function() {
    this.viewCount += 1;
    return this.save();
};

module.exports = mongoose.model('Product', ProductSchema);
