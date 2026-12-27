import multer from "multer";
import path from "path";

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/'))
        return cb(null, true);
    else
        cb(new Error('the file must be image!'))
}

//הגדרת פרטים איפה התמונה תישמר ואיך יקרא לה
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'src/uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    },

})

const upload = multer({
    storage: storage,
    limits: { fileSize: 3 * 1024 * 1024   }, //3MB
    fileFilter: fileFilter,
});


export default upload;