const productModel = require("../models/productModel")

async function addProduct(req, res) {
    try {
        const data = { ...req.body }
        if (req.file) {
            data.image = req.file.filename
        }
        const product = await productModel.create(data)
        res.status(201).json(product)
    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}

async function getAllProducts(req, res) {
    try {
        const { search, category, minPrice, maxPrice, sort, page = 1, limit = 10 } = req.query;

        // Build database query filters
        const query = {};

        // 1. Search filter (case-insensitive regex)
        if (search) {
            query.name = { $regex: search, $options: "i" };
        }

        // 2. Category filter
        if (category) {
            query.category = category;
        }

        // 3. Price range filter
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        // 4. Sorting logic
        let sortBy = { createdAt: -1 }; // default: newest first
        if (sort === "priceAsc") sortBy = { price: 1 };
        if (sort === "priceDesc") sortBy = { price: -1 };

        // 5. Pagination calculation
        const skip = (Number(page) - 1) * Number(limit);

        const products = await productModel.find(query)
            .sort(sortBy)
            .skip(skip)
            .limit(Number(limit));

        const totalProducts = await productModel.countDocuments(query);

        res.json({
            products,
            page: Number(page),
            pages: Math.ceil(totalProducts / Number(limit)),
            totalProducts
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

async function getProductById(req, res) {
    try {
        const product = await productModel.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

async function updateProduct(req, res) {
    try {
        const data = { ...req.body };
        if (req.file) {
            data.image = req.file.filename;
        }
        const product = await productModel.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

async function deleteProduct(req, res) {
    try {
        const product = await productModel.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json({ message: "Product deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

module.exports = {
    addProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
};