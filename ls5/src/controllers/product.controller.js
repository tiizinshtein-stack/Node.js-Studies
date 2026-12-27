import { createProduct, deactivateProduct, getActiveProducts } from "../services/product.service.js";

export const createProductController = async (req, res) => {
    try {
        const newProduct = await createProduct(req.body, req.file);
        res.status(201).json(newProduct);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

export const getActiveProductsController = async (req, res) => {
    try {
        const activeProducts = await getActiveProducts();
        res.status(200).json(activeProducts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const deactivateProductController = async (req, res) => {
    try {
        const deactivedProduct = await deactivateProduct(req.params.id);
        if(!deactivedProduct)
            return res.status(404).json({message: 'product not found'})
        res.status(200).json(deactivedProduct);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};