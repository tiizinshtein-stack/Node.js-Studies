import { $, el } from '../utils/dom.js';
import { formatPrice } from '../utils/format.js';
import { selectVisible } from '../state/store.js';
import { framedArt } from './framedArt.js';
import { reveal } from './reveal.js';

const FRAMES = ['gold', 'black', 'oak', 'white'];

const tilt = (button) => {
    const frame = button.firstElementChild;
    button.addEventListener('pointermove', (e) => {
        const box = button.getBoundingClientRect();
        frame.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * 12}deg`);
        frame.style.setProperty('--rx', `${(0.5 - (e.clientY - box.top) / box.height) * 10}deg`);
    });
    button.addEventListener('pointerleave', () => frame.removeAttribute('style'));
};

const card = (product, index, onOpen) => {
    const frame = FRAMES[index % FRAMES.length];
    const button = el('button', { type: 'button', className: 'card__button', onclick: () => onOpen(product, frame) },
        framedArt(product, { frame }));
    button.setAttribute('aria-label', `צפייה בתמונה ${product.name}`);
    tilt(button);

    const node = el('article', { className: 'card reveal' }, button,
        el('h3', { className: 'card__name', textContent: product.name }),
        el('p', { className: 'price', textContent: formatPrice(product.price) }));
    node.style.setProperty('--delay', `${(index % 4) * 0.1}s`);
    return node;
};

const message = (text, label, action) => el('div', { className: 'empty' },
    el('p', { textContent: text }),
    el('button', { type: 'button', className: 'btn', textContent: label, onclick: action }));

export const renderGallery = (state, { onOpen, onRetry, onAdd }) => {
    const root = $('#gallery');
    const visible = selectVisible(state);
    $('#count').textContent = state.status === 'ready' ? `${visible.length} תמונות` : '';

    if (state.status === 'loading')
        return root.replaceChildren(...Array.from({ length: 4 }, () => el('div', { className: 'skeleton' })));
    if (state.status === 'error')
        return root.replaceChildren(message('לא הצלחנו לטעון את התמונות', 'ניסיון נוסף', onRetry));
    if (!state.products.length)
        return root.replaceChildren(message('עדיין אין תמונות בקולקציה', 'הוספת התמונה הראשונה', onAdd));
    if (!visible.length)
        return root.replaceChildren(el('div', { className: 'empty', textContent: 'לא נמצאו תמונות מתאימות' }));

    const cards = visible.map((product, i) => card(product, i, onOpen));
    root.replaceChildren(...cards);
    reveal(...cards);
};
