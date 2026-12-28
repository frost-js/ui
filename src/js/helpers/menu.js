/** @import { PopperOptions } from '../popper/popper.js'; */

import { $ } from '../globals.js';
import Popper from '../popper/index.js';

/**
 * Positions a control's menu and optionally matches the reference width.
 * @param {HTMLElement} menu The floating menu.
 * @param {HTMLElement} reference The control that owns the menu.
 * @param {PopperOptions & {fullWidth?: boolean}} [settings] The menu positioning settings.
 * @returns {Popper} The positioner owned by the control.
 */
export function createMenuPopper(menu, reference, settings = {}) {
    // Controls pass their complete settings, including potentially large data sets.
    const options = { reference };
    for (const key of Object.keys(Popper.defaults)) {
        if (key !== 'reference' && settings[key] !== undefined) {
            options[key] = settings[key];
        }
    }

    if (settings.fullWidth) {
        options.beforeUpdate = (node, anchor) => {
            settings.beforeUpdate?.(node, anchor);
            const inlineSize = `${$.rect(anchor).width}px`;
            $.setStyle(node, { inlineSize, minInlineSize: inlineSize, maxInlineSize: inlineSize });
        };
    }

    return new Popper(menu, options);
}

/**
 * Restores the active option after the results have been replaced.
 * @param {HTMLElement[]} items The enabled options.
 * @param {string|null} value The previously active value.
 * @param {(item: HTMLElement) => void} focus The control's focus and ARIA update.
 */
export function restoreMenuFocus(items, value, focus) {
    const element = items.find((item) => $.getAttribute(item, 'data-ui-value') === value);
    if (element) {
        focus(element);
        $._callDomMethod(element, 'scrollIntoView', { block: 'nearest' });
    }
}

/**
 * Sizes an inline search field when native content sizing is inactive.
 * @param {HTMLInputElement} input The search field.
 */
export function sizeInputToContent(input) {
    if ($.css(input, 'field-sizing') === 'content') {
        return;
    }

    const span = $.create('span', {
        text: $.getValue(input),
        style: {
            position: 'absolute',
            visibility: 'hidden',
            font: $.css(input, 'font'),
            letterSpacing: $.css(input, 'letterSpacing'),
            whiteSpace: 'pre',
        },
    });
    $.append(input.ownerDocument.body, span);
    $.setStyle(input, 'width', `${$.width(span) + 2}px`);
    $.remove(span);
}

/**
 * Keeps a control highlighted while its menu or an internal control has focus.
 * @param {HTMLElement} node The native form control.
 * @param {HTMLElement} container The rendered control.
 * @param {HTMLElement} toggle The visible trigger.
 * @param {boolean} open Whether the menu is open.
 * @param {string} focusClass The active focus class.
 */
export function syncMenuFocus(node, container, toggle, open, focusClass) {
    const focused = !$.is(node, ':disabled') &&
        (open || $.containsNode(container, node.ownerDocument.activeElement));
    $[focused ? 'addClass' : 'removeClass'](toggle, focusClass);
}
