const state = { products: [], status: 'loading', query: '', sort: 'newest' };
const listeners = new Set();

export const getState = () => state;
export const subscribe = (listener) => listeners.add(listener);
export const setState = (patch) => {
    Object.assign(state, patch);
    listeners.forEach((listener) => listener(state));
};

const sorters = {
    newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
};

export const selectVisible = ({ products, query, sort }) => {
    const text = query.trim().toLowerCase();
    return products
        .filter((p) => `${p.name} ${p.description ?? ''}`.toLowerCase().includes(text))
        .sort(sorters[sort]);
};
