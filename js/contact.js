import { CONTACT_EMAIL } from './config.js';
import { isBusy, isEmail, post, setBusy } from './api.js';

// Some email apps on Windows drop links longer than about 2,000 characters.
const MAX_MAILTO_LENGTH = 1900;

// Limits match SubmitContactForm.Validator in the API.
const RULES = {
    firstName: (v) => (v ? '' : 'Enter your first name.'),
    lastName: (v) => (v ? '' : 'Enter your last name.'),
    email: (v) => {
        if (!v) return 'Enter your email address.';
        return isEmail(v) ? '' : 'Enter a full email address, such as name@company.com.';
    },
    mobile: (v) => (!v || /^\+?[\d\s().-]{7,50}$/.test(v) ? '' : 'Enter a phone number using digits, or leave this empty.'),
    subject: (v) => (v ? '' : 'Enter a subject.'),
    message: (v) => (v ? '' : 'Write your message.')
};

export function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = form.querySelector('[data-status]');
    const button = form.querySelector('[type="submit"]');
    const fields = Object.keys(RULES).map((name) => form.elements[name]);

    for (const field of fields) {
        field.addEventListener('blur', () => field.value && validate(field));
        field.addEventListener('input', () => field.hasAttribute('aria-invalid') && validate(field));
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (isBusy(button)) return;

        const invalid = fields.filter((field) => !validate(field));
        if (invalid.length) {
            showSummary(status, invalid);
            return;
        }

        const message = readMessage(form);
        if (form.elements.website.value) {
            showFailure(status, 'Your message was not sent.', message);
            return;
        }

        status.hidden = true;
        const done = setBusy(button, 'Sending…');

        try {
            const result = await post('/contact-us', message);
            showSuccess(status, message.firstName, result?.referenceId);
            form.reset();
        } catch (error) {
            showFailure(status, describe(error), message);
        } finally {
            done();
        }
    });

    initServiceLinks(form.elements.subject);
}

function readMessage(form) {
    const read = (name) => form.elements[name].value.trim();

    return {
        firstName: read('firstName'),
        lastName: read('lastName'),
        // Earlier API versions expect a single name. The current one ignores it.
        name: `${read('firstName')} ${read('lastName')}`,
        email: read('email'),
        mobile: read('mobile'),
        subject: read('subject'),
        message: read('message')
    };
}

function validate(field) {
    const error = RULES[field.name](field.value.trim());
    const id = `${field.id}-error`;
    let note = document.getElementById(id);

    if (!error) {
        note?.remove();
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
        return true;
    }

    if (!note) {
        note = element('p', { id, className: 'field__error' });
        field.after(note);
    }
    note.textContent = error;
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', id);
    return false;
}

function describe(error) {
    switch (error.kind) {
        case 'network': return 'Your message was not sent, because the server could not be reached.';
        case 'rate-limit': return 'Your message was not sent, because too many were sent in a short time. Wait a minute and try again.';
        case 'rejected': return `Your message was not accepted. ${error.messages.join(' ')}`.trim();
        default: return 'Your message was not sent, because of a problem on the server.';
    }
}

function showSummary(status, invalid) {
    const list = element('ul');
    for (const field of invalid) {
        const link = element('a', { href: `#${field.id}`, textContent: RULES[field.name](field.value.trim()) });
        link.addEventListener('click', (event) => {
            event.preventDefault();
            field.focus();
        });
        const item = element('li');
        item.append(link);
        list.append(item);
    }
    show(status, element('strong', { textContent: 'Check these fields' }), list);
}

function showSuccess(status, firstName, reference) {
    show(
        status,
        element('strong', { textContent: 'Message sent' }),
        element('p', { textContent: `Thank you, ${firstName}. I will reply by email.${reference ? ` Your reference is ${reference}.` : ''}` })
    );
    status.classList.add('form-status--success');
}

// Nothing is lost on failure: the form keeps its text, and email is offered instead.
function showFailure(status, reason, message) {
    const subject = encodeURIComponent(message.subject);
    const body = encodeURIComponent(`${message.message}\n\n${message.name}\n${message.mobile}`.trim());
    const full = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    const fits = full.length <= MAX_MAILTO_LENGTH;

    show(
        status,
        element('strong', { textContent: reason }),
        element('p', { textContent: `What you wrote is still in the form.${fits ? '' : ' Copy it into the email, as it is too long to carry over.'}` }),
        element('a', { href: fits ? full : `mailto:${CONTACT_EMAIL}?subject=${subject}`, textContent: 'Send it by email instead' })
    );
}

function show(status, ...content) {
    status.replaceChildren(...content);
    status.classList.remove('form-status--success');
    status.hidden = false;
    status.focus({ preventScroll: true });
    status.scrollIntoView({ block: 'start' });
}

// "Ask about this" fills in the subject, unless the visitor has typed their own.
function initServiceLinks(subject) {
    let suggested = '';

    for (const link of document.querySelectorAll('[data-subject]')) {
        link.addEventListener('click', () => {
            if (subject.value && subject.value !== suggested) return;
            suggested = link.dataset.subject;
            subject.value = suggested;
            if (subject.hasAttribute('aria-invalid')) validate(subject);
        });
    }
}

function element(tag, properties = {}) {
    return Object.assign(document.createElement(tag), properties);
}
