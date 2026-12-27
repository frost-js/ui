/** @import Modal from './modal.js'; */

import { $ } from '../globals.js';

/**
 * Sets the stacking level for a modal and its backdrop.
 * @param {Modal} modal The modal instance.
 * @param {number} index The zero-based stack index.
 */
export function setStackIndex(modal, index) {
    $.setStyle(modal.node, { zIndex: '' });

    if (modal.backdrop) {
        $.setStyle(modal.backdrop, { zIndex: '' });
    }

    if (!index) {
        return;
    }

    const stackOffset = index * 20;
    const modalZIndex = Number($.css(modal.node, 'zIndex')) + stackOffset;

    $.setStyle(modal.node, { zIndex: modalZIndex });

    if (modal.backdrop) {
        const backdropZIndex = Number($.css(modal.backdrop, 'zIndex')) + stackOffset;

        $.setStyle(modal.backdrop, { zIndex: backdropZIndex });
    }
}

/**
 * Lists visible modals from the lowest to highest stacking level.
 * @returns {HTMLElement[]} The ordered modal elements.
 */
export function getModalStack() {
    return $.find('.modal.show').sort((a, b) =>
        Number($.css(a, 'zIndex')) - Number($.css(b, 'zIndex')),
    );
}
