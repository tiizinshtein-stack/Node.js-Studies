import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./dal/mongoDbConnect.js";
import userRouter from "./routes/userRouter.js";
import logTimeMiddleware from "./middlwers/log_middelwers.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/authRouter.js";
import { verifyToken } from "./middlwers/token_middelwer.js";


const app = express();
await connectDB();


app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use("/", logTimeMiddleware)

app.use("/", authRouter);
app.get("/", (req, res) => {
    res.send("Welcome to the User Management API");
});

app.use(verifyToken); // Apply the token verification middleware to all routes below this line
app.use("/users", userRouter);


const PORT = process.env.PORT || 5000;



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});