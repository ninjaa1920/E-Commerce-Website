import Product from "../models/productModel.js";
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

// 2. CREATE PRODUCT
export const createProduct = async (req, res) => {
    try {
        const { name, price, image,description } = req.body;
        const product = await Product.create({ name, price, image,description });
        res.status(201).json(product);
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

// 3. UPDATE PRODUCT
export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price,image,description } = req.body;

        const product = await Product.findByIdAndUpdate(
            id,
            { name, price,image,description },
            { new: true }
        );

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

// 4. DELETE PRODUCT
export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};