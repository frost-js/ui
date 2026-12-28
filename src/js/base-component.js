/** @import { EventCallback, EventOptions, EventTargetInput } from '@fr0st/query/src/events/event-handlers.js'; */

import { $, window } from './globals.js';
import { getDataset } from './helpers/component.js';

/** @typedef {Record<string, *>} ComponentOptions */

/**
 * Merges component options, cloning arrays instead of merging their entries.
 * @param {...ComponentOptions} sources The option sources in precedence order.
 * @returns {ComponentOptions} The merged options.
 */
function mergeOptions(...sources) {
    let options = {};

    for (const source of sources) {
        if (source == null) {
            continue;
        }

        options = {
            ...options,
            ...Object.fromEntries(Object.entries(source).map(([key, value]) => {
                if (Array.isArray(value)) {
                    value = $._extend([], value);
                } else if ($._isPlainObject(value)) {
                    value = mergeOptions($._isPlainObject(options[key]) ? options[key] : {}, value);
                }

                return [key, value];
            })),
        };
    }

    return options;
}

/**
 * Provides shared initialization, option handling, and disposal for UI components.
 * @template {ComponentOptions} [Options=ComponentOptions]
 */
export default class BaseComponent {
    #cleanups = [];
    #node = null;
    #options = null;
    #resetTimers = null;

    /**
     * Looks up this component on an element without initializing it.
     * @param {HTMLElement|null} node The input node.
     * @returns {BaseComponent|null} The current instance, if any.
     */
    static getInstance(node) {
        if (!$._isElement(node)) {
            return null;
        }

        const instance = $.getData(node, this.DATA_KEY);
        return instance instanceof this && instance.node === node ? instance : null;
    }

    /**
     * Retrieves or creates the component on an element.
     * @param {HTMLElement} node The input node.
     * @param {...*} args The constructor arguments.
     * @returns {BaseComponent} The existing or newly created component.
     */
    static init(node, ...args) {
        return this.getInstance(node) ?? new this(node, ...args);
    }

    /**
     * Creates a BaseComponent.
     * @param {HTMLElement} node The input node.
     * @param {Options} [options] The component options.
     */
    constructor(node, options) {
        if (!$._isElement(node)) {
            throw new TypeError('Component must be created on an element.');
        }

        this.#node = node;

        this.#options = Object.freeze(mergeOptions(
            this.constructor.defaults,
            getDataset(this.#node),
            options,
        ));

        this.listen(this.#node, this.constructor.REMOVE_EVENT, () => {
            this.dispose();
        });

        $.setData(this.#node, { [this.constructor.DATA_KEY]: this });
    }

    /**
     * Gets the component node.
     * @returns {HTMLElement|null} The component node, or `null` after disposal.
     */
    get node() {
        return this.#node;
    }

    /**
     * Gets the component options.
     * @returns {Readonly<Options>|null} The component options, or `null` after disposal.
     */
    get options() {
        return this.#options;
    }

    /**
     * Reads native values after the browser completes a reset and all listeners can cancel it.
     * @param {Event} event The form reset event.
     * @param {() => void} callback Synchronizes the control after an accepted reset.
     */
    afterFormReset(event, callback) {
        this.#resetTimers ??= new Set();
        const timer = window.setTimeout(() => {
            this.#resetTimers.delete(timer);
            if (this.#node && !event.defaultPrevented) {
                callback();
            }
        }, 0);
        this.#resetTimers.add(timer);
    }

    /**
     * Releases the resources owned by the component.
     */
    dispose() {
        if (!this.#node) {
            return;
        }

        for (const cleanup of this.#cleanups) {
            cleanup();
        }

        this.#cleanups = [];

        if (this.#resetTimers) {
            for (const timer of this.#resetTimers) {
                window.clearTimeout(timer);
            }
            this.#resetTimers.clear();
        }

        if (this.constructor.getInstance(this.#node) === this) {
            $.removeData(this.#node, this.constructor.DATA_KEY);
        }

        this.#node = null;
        this.#options = null;
    }

    /**
     * Hides the native field while a control supplies its own focus target.
     * @param {string} hideClass The control's visually hidden class.
     * @returns {string|null} The original tabindex to transfer to the replacement control.
     */
    hideNativeControl(hideClass) {
        const node = this.node;
        const hidden = $.hasClass(node, hideClass);
        const tabIndex = $.getAttribute(node, 'tabindex');
        const ariaHidden = $.getAttribute(node, 'aria-hidden');

        this.#cleanups.push(() => {
            if (hidden) {
                $.addClass(node, hideClass);
            } else {
                $.removeClass(node, hideClass);
            }
            for (const [name, value] of [['tabindex', tabIndex], ['aria-hidden', ariaHidden]]) {
                if (value === null) {
                    $.removeAttribute(node, name);
                } else {
                    $.setAttribute(node, { [name]: value });
                }
            }
        });

        $.addClass(node, hideClass);
        $.setAttribute(node, { 'tabindex': -1, 'aria-hidden': true });
        return tabIndex;
    }

    /**
     * Adds listeners owned by the component and removed during disposal.
     * @param {EventTargetInput} selector The input node(s), or a query selector string.
     * @param {string} events The event names.
     * @param {EventCallback} callback The callback to execute.
     * @param {EventOptions} [options] The event options.
     */
    listen(selector, events, callback, options = {}) {
        if (!this.#node) {
            return;
        }

        const nodes = [...$(selector).get()];
        // Give each registration its own identity when callbacks are reused.
        const listener = (event) => callback(event);
        const { capture = false, delegate = null } = options;

        this.#cleanups.push(() => {
            $.removeEvent(nodes, events, listener, { capture, delegate });
        });

        $.addEvent(nodes, events, listener, options);
    }

    /**
     * Follows the control's current form, including explicit form associations.
     * @param {(event: Event) => void} callback Handles the reset before the native values change.
     */
    listenFormReset(callback) {
        const root = $._callDomMethod(this.node, 'getRootNode');
        const form = $.getProperty(this.node, 'form');
        const targets = new Set([this.node.ownerDocument, root]);
        if (form) {
            targets.add(form);
        }

        this.listen([...targets], `reset.ui.${this.constructor.DATA_KEY}`, (event) => {
            if (event.target !== $.getProperty(this.node, 'form')) {
                return;
            }

            // Prefer the current root. Listen on the form itself if it moved to a new shadow tree.
            const currentRoot = $._callDomMethod(event.target, 'getRootNode');
            if (event.currentTarget === (targets.has(currentRoot) ? currentRoot : form)) {
                callback(event);
            }
        }, { capture: true });
    }
}
