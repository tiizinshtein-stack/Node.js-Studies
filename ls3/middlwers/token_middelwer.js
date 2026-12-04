import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY;

export const createToken = (currentuser, res) => {
    try {
        const token = jwt.sign(
            { userId: currentuser.id },
            SECRET_KEY,
            { expiresIn: '1h' }          // התפוגה בתוך הטוקן עצמו
        );

        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 3600 * 1000, // 1 hour
            path: '/'
        });
        res.send('Login successful');

    }
    catch (err) {
        console.log(err);
        res.status(500).send('Internal server error');
    }
}

export const verifyToken = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).send('Access denied. No token provided.');
    }
    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded;
        next();
    }
    catch (err) {
        console.log(err);
        res.status(401).send('Invalid token.');
    }
}

