import { $, document, window } from '../globals.js';
import { getClickTarget } from '../helpers/click-target.js';
import { initComponent } from '../helpers/component.js';
import { getTarget } from '../helpers/target.js';
import { getModalStack } from './helpers.js';
import Modal from './modal.js';

initComponent('modal', Modal);

/**
 * Gets the highest visible modal instance.
 * @returns {Modal|null} The top modal, if any.
 */
function getTopModal() {
    const node = getModalStack().at(-1);
    return node ? Modal.init(node) : null;
}

// With reduced motion, the panel can finish opening before the same click reaches the backdrop handler.
const openingClicks = new WeakMap();

// Show the modal targeted by a toggle control.
$.addEventDelegate(document, 'click.ui.modal', '[data-ui-toggle="modal"]', (event) => {
    event.preventDefault();

    const target = getTarget(event.currentTarget, '.modal');
    const modal = Modal.init(target);
    openingClicks.set(event, modal);
    modal.show(event.currentTarget);
});

// Hide the modal containing a dismiss control.
$.addEventDelegate(document, 'click.ui.modal', '[data-ui-dismiss="modal"]', (event) => {
    event.preventDefault();

    const target = getTarget(event.currentTarget, '.modal');
    const modal = Modal.init(target);
    modal.hide();
});

// Handle modal backdrops after offcanvas document listeners have run.
$.addEvent(window, 'click.ui.modal', (event) => {
    const target = getClickTarget(event);

    if ($.is(target, '[data-ui-dismiss]')) {
        return;
    }

    const modal = getTopModal();

    if (!modal || openingClicks.get(event) === modal) {
        return;
    }

    modal.handleBackdrop(target);
});

// Send Escape to the highest visible modal.
$.addEvent(window, 'keydown.ui.modal', (event) => {
    if (event.code !== 'Escape') {
        return;
    }

    const modal = getTopModal();

    if (!modal) {
        return;
    }

    modal.handleEscape();
});

export default Modal;
