import { $, $$ } from './utils/dom.js';
import * as api from './api/productsApi.js';
import { getState, setState, subscribe } from './state/store.js';
import { renderGallery } from './ui/gallery.js';
import { renderHero } from './ui/hero.js';
import { initViewer, openViewer } from './ui/viewer.js';
import { initUploadForm } from './ui/uploadForm.js';
import { reveal } from './ui/reveal.js';
import { toast } from './ui/toast.js';

const load = async () => {
    setState({ status: 'loading' });
    try {
        const products = await api.fetchProducts();
        renderHero(products);
        setState({ products, status: 'ready' });
    } catch {
        setState({ status: 'error' });
    }
};

const openUpload = initUploadForm({
    onSubmit: async (data) => {
        const product = await api.createProduct(data);
        const products = [product, ...getState().products];
        renderHero(products);
        setState({ products, status: 'ready' });
        toast('התמונה נוספה לקולקציה');
    },
});

initViewer({
    onRemove: async ({ _id }) => {
        try {
            await api.deactivateProduct(_id);
            const products = getState().products.filter((p) => p._id !== _id);
            renderHero(products);
            setState({ products });
            toast('התמונה הוסרה');
            return true;
        } catch (err) {
            toast(err.message, 'error');
            return false;
        }
    },
});

subscribe((state) => renderGallery(state, { onOpen: openViewer, onRetry: load, onAdd: openUpload }));

$$('[data-action="open-upload"]').forEach((button) => button.addEventListener('click', openUpload));
$$('dialog [data-close]').forEach((button) => button.addEventListener('click', () => button.closest('dialog').close()));
$('#search').addEventListener('input', (e) => setState({ query: e.target.value }));
$('#sort').addEventListener('change', (e) => setState({ sort: e.target.value }));
window.addEventListener('scroll', () => $('#topbar').classList.toggle('is-scrolled', window.scrollY > 40), { passive: true });
reveal(...$$('.reveal'));

load();
