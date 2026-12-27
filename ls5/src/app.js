import express from "express";
import connectDB from "./config/db.js";
import productRouter from "./routes/product.router.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
connectDB()

app.use(express.json());
app.use(express.static('client'));
app.use('/uploads', express.static('src/uploads'));
app.use('/products', productRouter);

app.listen(process.env.PORT, () => {
    console.log(`I am running at http://127.0.0.1:${process.env.PORT}`);
});

