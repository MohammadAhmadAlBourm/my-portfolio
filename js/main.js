import { initNavigation } from './navigation.js';
import { initAnimations } from './animate.js';
import { initContactForm } from './contact.js';
import { initNewsletter } from './newsletter.js';

// Each feature is independent: a failure in one must not stop the others.
for (const init of [initNavigation, initAnimations, initContactForm, initNewsletter]) {
    try {
        init();
    } catch (error) {
        console.error(`${init.name} failed`, error);
    }
}
