import { createUser, loginUser } from "../dal/crud/userCrud.js";
import {createToken} from "../middlwers/token_middelwer.js";
import express from "express";

const authRouter = express.Router();

authRouter.post('/login', async (req, res) => {
    try {
        const { userName, userPassword } = req.body;
        const currentuser = await loginUser(userName, userPassword);
        if (!currentuser) {
            res.status(403).send('user name or password is not valid plees sing in');
        }
        else {
            let token = createToken(currentuser, res);
        }
    }
    catch (err) {
        console.log(err);
        res.status(500).send('Internal server error');
    }
    
})

authRouter.post("/signin", async (req, res) => {
    const {username, email, password} = req.body;
    try {
        const newUser = await createUser({username, email, password});
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})

export default authRouter;