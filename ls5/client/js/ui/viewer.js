import { $, $$, el } from '../utils/dom.js';
import { formatPrice } from '../utils/format.js';
import { framedArt } from './framedArt.js';

const dialog = $('#viewer');
const stage = $('#stage');
const removeButton = $('#deactivate');
let current = null;

const choice = (name) => $(`input[name="${name}"]:checked`, dialog).value;

const room = () => el('div', { className: 'room' },
    ...['light', 'floor', 'console', 'vase', 'vase room__vase--small'].map((part) => el('div', { className: `room__${part}` })));

const apply = () => {
    const mode = choice('mode');
    Object.assign(stage.dataset, { mode, wall: choice('wall') });
    Object.assign($('.frame', stage).dataset, { mode: mode === 'plain' ? 'plain' : 'frame', frame: choice('frame') });
    stage.style.setProperty('--art-size', `${$('#size').value}cqh`);
    $$('[data-for="wall"]', dialog).forEach((node) => { node.hidden = mode !== 'wall'; });
    $('[data-for="framed"]', dialog).hidden = mode === 'plain';
};

const disarm = () => {
    removeButton.classList.remove('is-armed');
    removeButton.textContent = 'הסרה מהקולקציה';
};

export const openViewer = (product, frame) => {
    current = product;
    $('#viewerTitle').textContent = product.name;
    $('#viewerPrice').textContent = formatPrice(product.price);
    $('#viewerDesc').textContent = product.description ?? '';
    $(`input[name="frame"][value="${frame}"]`, dialog).checked = true;
    stage.replaceChildren(room(), framedArt(product, { frame }));
    disarm();
    apply();
    dialog.showModal();
};

export const initViewer = ({ onRemove }) => {
    dialog.addEventListener('input', apply);
    // Two clicks are required before removing
    removeButton.addEventListener('click', async () => {
        if (!removeButton.classList.contains('is-armed')) {
            removeButton.classList.add('is-armed');
            removeButton.textContent = 'לחצו שוב לאישור';
            return;
        }
        removeButton.disabled = true;
        if (await onRemove(current)) dialog.close();
        removeButton.disabled = false;
        disarm();
    });
};
