import { API_URL, REQUEST_TIMEOUT_MS } from './config.js';

export class ApiError extends Error {
    constructor(kind, messages = []) {
        super(messages.join(' ') || kind);
        this.kind = kind; // 'network' | 'rejected' | 'rate-limit' | 'server'
        this.messages = messages;
    }
}

// Only Content-Type is sent: the API's CORS policy blocks other custom headers.
export async function post(path, body) {
    let response;

    try {
        response = await fetch(`${API_URL}${path}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
            signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
        });
    } catch {
        throw new ApiError('network');
    }

    const data = await response.json().catch(() => null);
    if (response.ok) return data;
    if (response.status === 429) throw new ApiError('rate-limit');
    if (response.status >= 500) throw new ApiError('server');
    throw new ApiError('rejected', readProblem(data));
}

// Reads the API's RFC 7807 problem details.
function readProblem(data) {
    if (Array.isArray(data?.errors)) {
        const messages = data.errors.map((error) => error.description).filter(Boolean);
        if (messages.length) return messages;
    }
    return data?.detail ? [data.detail] : [];
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isEmail = (value) => EMAIL.test(value);

export function setBusy(button, busyLabel) {
    const label = button.textContent;
    button.textContent = busyLabel;
    button.setAttribute('aria-disabled', 'true');

    return () => {
        button.textContent = label;
        button.removeAttribute('aria-disabled');
    };
}

export const isBusy = (button) => button.getAttribute('aria-disabled') === 'true';
