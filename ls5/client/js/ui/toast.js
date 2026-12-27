import { $, el } from '../utils/dom.js';

export const toast = (text, type = 'success') => {
    const root = $('#toasts');
    const node = el('div', { className: `toast toast--${type}`, textContent: text });
    root.append(node);
    // Re-opening the popover puts it above any open dialog
    root.hidePopover();
    root.showPopover();
    setTimeout(() => node.remove(), 3500);
};
