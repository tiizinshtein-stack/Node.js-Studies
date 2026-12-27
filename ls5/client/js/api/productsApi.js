import { API_URL } from '../config.js';

const request = async (url, options) => {
    const response = await fetch(url, options);
    // Errors that do not come from the controller may not be JSON
    const body = await response.json().catch(() => null);
    if (!response.ok)
        throw new Error(body?.message ?? `הבקשה נכשלה (${response.status})`);
    return body;
};

export const fetchProducts = () => request(API_URL);
export const createProduct = (formData) => request(API_URL, { method: 'POST', body: formData });
export const deactivateProduct = (id) => request(`${API_URL}/${id}/deactivate`, { method: 'PATCH' });
