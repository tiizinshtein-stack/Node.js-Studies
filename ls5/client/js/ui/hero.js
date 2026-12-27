import { $ } from '../utils/dom.js';
import { framedArt } from './framedArt.js';

export const renderHero = (products) => {
    const styles = ['gold', 'black', 'oak'];
    const heights = ['260px', '220px', '200px'];
    $('#heroArt').replaceChildren(...products.slice(0, 3).map((product, i) => {
        const art = framedArt(product, { frame: styles[i] });
        art.style.setProperty('--img-max', heights[i]);
        art.style.maxWidth = '55%';
        return art;
    }));
};
