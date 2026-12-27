import { $ } from '../utils/dom.js';
import { validateProduct, validateImage } from '../utils/validate.js';

export const initUploadForm = ({ onSubmit }) => {
    const dialog = $('#upload');
    const form = $('#uploadForm');
    const input = form.elements.image;
    const dropzone = $('#dropzone');
    const preview = $('#preview');
    const error = $('#formError');
    const submit = $('[type="submit"]', form);

    const showPreview = () => {
        URL.revokeObjectURL(preview.src);
        const file = input.files[0];
        error.textContent = file ? validateImage(file) : '';
        const valid = Boolean(file) && !error.textContent;
        preview.hidden = !valid;
        $('#dropText').hidden = valid;
        if (valid) preview.src = URL.createObjectURL(file);
    };

    input.addEventListener('change', showPreview);
    ['dragenter', 'dragover'].forEach((type) => dropzone.addEventListener(type, (e) => {
        e.preventDefault();
        dropzone.classList.add('is-over');
    }));
    ['dragleave', 'drop'].forEach((type) => dropzone.addEventListener(type, (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-over');
    }));
    dropzone.addEventListener('drop', (e) => {
        input.files = e.dataTransfer.files;
        showPreview();
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = new FormData(form);
        error.textContent = validateProduct(data);
        if (error.textContent) return;

        submit.disabled = true;
        try {
            await onSubmit(data);
            form.reset();
            showPreview();
            dialog.close();
        } catch (err) {
            error.textContent = err.message;
        } finally {
            submit.disabled = false;
        }
    });

    return () => dialog.showModal();
};
