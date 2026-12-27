import { $ } from '../globals.js';

/**
 * Opens a manual popover without taking over an existing popover.
 * @param {HTMLElement} node The floating element.
 * @returns {(() => void)|null} Releases the top layer, or null if regular rendering is needed.
 */
export function openTopLayer(node) {
    if (
        typeof node.showPopover !== 'function' ||
        typeof node.hidePopover !== 'function' ||
        node.hasAttribute('popover') ||
        !$.isConnected(node)
    ) {
        return null;
    }

    node.setAttribute('popover', 'manual');
    try {
        node.showPopover();
    } catch {
        // The element may no longer be eligible when beforetoggle returns.
        node.removeAttribute('popover');
        return null;
    }

    if (!node.matches(':popover-open')) {
        node.removeAttribute('popover');
        return null;
    }

    return () => {
        if (node.getAttribute('popover') !== 'manual') {
            return;
        }

        if (node.matches(':popover-open')) {
            node.hidePopover();
        }
        node.removeAttribute('popover');
    };
}
