import { isBusy, isEmail, post, setBusy } from './api.js';

export function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    const status = form.querySelector('[data-status]');
    const button = form.querySelector('[type="submit"]');
    const { email } = form.elements;

    email.addEventListener('input', () => email.removeAttribute('aria-invalid'));

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (isBusy(button)) return;

        if (!isEmail(email.value.trim())) {
            status.textContent = 'Enter a full email address, such as name@company.com.';
            email.setAttribute('aria-invalid', 'true');
            email.focus();
            return;
        }

        status.textContent = '';
        const done = setBusy(button, 'Sending…');

        try {
            const result = await post('/subscribe', { email: email.value.trim() });
            status.textContent = result?.requiresConfirmation
                ? 'Almost done. Open the email I just sent you to confirm.'
                : 'Thank you. You are subscribed.';
            form.reset();
        } catch (error) {
            status.textContent = error.messages?.join(' ') || 'You are not subscribed yet, because the server could not be reached. Try again later.';
        } finally {
            done();
        }
    });
}
