import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./dal/nongoDbConnect.js";
import userRouter from "./routes/userRouter.js";

const app = express();
await connectDB();
app.use(cors());
app.use(express.json());
app.use("/users", userRouter);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("Welcome to the User Management API");
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});