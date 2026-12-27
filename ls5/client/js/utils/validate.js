import { MIN_PRICE, MAX_FILE_SIZE } from '../config.js';

export const validateImage = (file) => {
    if (!file?.size) return 'יש לצרף תמונה';
    if (!file.type.startsWith('image/')) return 'אפשר להעלות קובצי תמונה בלבד';
    if (file.size > MAX_FILE_SIZE) return 'התמונה גדולה מ-3MB';
    return '';
};

export const validateProduct = (formData) => {
    if (!formData.get('name').trim()) return 'יש למלא שם';
    if (Number(formData.get('price')) < MIN_PRICE) return `המחיר המינימלי הוא ${MIN_PRICE} ₪`;
    return validateImage(formData.get('image'));
};
