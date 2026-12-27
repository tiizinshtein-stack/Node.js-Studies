import { el } from '../utils/dom.js';

export const framedArt = (product, { frame = 'gold', mode = 'frame' } = {}) => {
    const img = el('img', { className: 'frame__img', src: product.imagePath, alt: product.name, loading: 'lazy' });
    const node = el('div', { className: 'frame' }, el('div', { className: 'frame__mat' }, img));
    Object.assign(node.dataset, { frame, mode });
    return node;
};
