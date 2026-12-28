/** @import BaseComponent from '../base-component.js'; */

import { $ } from '../globals.js';

/**
 * Associates a floating description with a trigger while preserving other IDs.
 * @param {HTMLElement} trigger The element being described.
 * @param {HTMLElement} panel The description element.
 * @param {string} prefix The component name.
 * @returns {{refresh: () => void, release: () => void}} Restores or removes just this panel's ID.
 */
export function describeWith(trigger, panel, prefix) {
    const id = generateId(prefix);
    $.setAttribute(panel, { id });

    const sync = (visible) => {
        const current = $.getAttribute(trigger, 'aria-describedby') || '';
        const ids = current.split(/\s+/).filter(Boolean);
        if (ids.includes(id) === visible) {
            return;
        }

        const next = visible ? [...ids, id] : ids.filter((value) => value !== id);
        if (next.length) {
            $.setAttribute(trigger, { 'aria-describedby': next.join(' ') });
        } else {
            $.removeAttribute(trigger, 'aria-describedby');
        }
    };

    sync(true);
    return { refresh: () => sync(true), release: () => sync(false) };
}

/**
 * Generates a unique component element ID.
 * @param {string} prefix The ID prefix.
 * @returns {string} The unique ID.
 */
export function generateId(prefix) {
    while (true) {
        const id = `${prefix}-${$._randomString(5)}`;

        if ($.findOneById(id)) {
            continue;
        }

        return id;
    }
}

/**
 * Gets normalized UI data attributes from an element.
 * @param {HTMLElement} node The input node.
 * @returns {Record<string, *>} The normalized data.
 */
export function getDataset(node) {
    const dataset = $.getDataset(node);

    return Object.fromEntries(
        Object.entries(dataset)
            .filter(([key]) => /^ui[A-Z]/.test(key))
            .map(([key, value]) => [key.slice(2, 3).toLowerCase() + key.slice(3), value]),
    );
}

/**
 * Registers a UI component and its QuerySet method.
 * @param {string} key The component key.
 * @param {typeof BaseComponent} component The component class.
 */
export function initComponent(key, component) {
    component.DATA_KEY = key;
    component.REMOVE_EVENT = `remove.ui.${key}`;

    Object.defineProperty($.QuerySet.prototype, key, {
        configurable: true,
        enumerable: false,
        value(a, ...args) {
            let settings; let method; let firstResult;

            if ($._isObject(a)) {
                settings = a;
            } else if ($._isString(a)) {
                method = a;
            }

            for (const [index, node] of this.get().entries()) {
                if (!$._isElement(node)) {
                    continue;
                }

                const instance = method === 'dispose' ?
                    component.getInstance(node) :
                    component.init(node, settings);
                const result = method ? instance?.[method](...args) : instance;

                if (index === 0) {
                    firstResult = result;
                }
            }

            return firstResult;
        },
        writable: true,
    });
}
