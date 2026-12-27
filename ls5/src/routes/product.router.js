import express from "express"
import upload from "../middlewares/upload.middleware.js";
import { createProductController, deactivateProductController, getActiveProductsController } from "../controllers/product.controller.js";

const productRouter = express.Router();

productRouter.post('/', upload.single('image'), createProductController);

productRouter.get('/', getActiveProductsController);

productRouter.patch('/:id/deactivate', deactivateProductController);

export default productRouter;




