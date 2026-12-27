import BaseComponent from '../base-component.js';
import { $, window } from '../globals.js';
import { describeWith } from '../helpers/component.js';
import { supportsStartingStyle, waitForTransition } from '../helpers/transition.js';
import Popper from '../popper/index.js';

/**
 * Shared trigger, transition, accessibility and placement lifecycle for floating descriptions.
 * @template {Record<string, *>} Options
 * @augments {BaseComponent<Options>}
 */
export default class FloatingPanel extends BaseComponent {
    static defaults = {
        customClass: null,
        animation: true,
        topLayer: true,
        enable: true,
        html: false,
        appendTo: null,
        sanitize: (input) => $.sanitize(input),
        placement: 'auto',
        position: 'center',
        fixed: false,
        minContact: false,
    };

    #arrow = null;
    #description = null;
    #enabled;
    #panel = null;
    #popper = null;
    #transition = null;

    /**
     * @param {HTMLElement} node The trigger.
     * @param {Options} [options] The component settings.
     */
    constructor(node, options) {
        super(node, options);

        try {
            this.#enabled = this.options.enable;
            this.#panel = $.parseHtml(this.options.template).shift();
            if (this.options.animation) {
                $.addClass(this.#panel, 'fade');
            }
            if (this.options.customClass) {
                $.addClass(this.#panel, this.options.customClass);
            }

            this.#arrow = $.findOne(`.${this.constructor.DATA_KEY}-arrow`, this.#panel);
            this.#events();
            this.refresh();
        } catch (error) {
            this.dispose();
            throw error;
        }
    }

    /**
     * Ignores trigger events without dismissing an open panel.
     */
    disable() {
        this.#enabled = false;
    }

    /** @inheritdoc */
    dispose() {
        if (!this.node) {
            return;
        }

        if ($.hasDataset(this.node, 'uiOriginalTitle')) {
            const title = $.getDataset(this.node, 'uiOriginalTitle');
            $.setAttribute(this.node, { title });
            $.removeDataset(this.node, 'uiOriginalTitle');
        }

        this.#popper?.dispose();
        this.#popper = null;

        this.#description?.release();
        this.#description = null;
        $.remove(this.#panel);
        this.#transition = null;
        this.#panel = null;
        this.#arrow = null;

        super.dispose();
    }

    /**
     * Resumes the triggers configured at construction.
     */
    enable() {
        this.#enabled = true;
    }

    /**
     * Hides the panel.
     * @param {{force?: boolean}} [options] The hide options. Force defaults to `true`.
     */
    hide({ force = true } = {}) {
        if (
            !this.node ||
            (!force && !this.#enabled) ||
            this.#transition?.direction === 'out' ||
            !$.isConnected(this.#panel) ||
            !$.triggerOne(this.node, `hide.ui.${this.constructor.DATA_KEY}`) ||
            !this.node
        ) {
            return;
        }

        // Reversing direction replaces this token and skips stale completion.
        const transition = { direction: 'out' };
        this.#transition = transition;

        $.removeClass(this.#panel, 'show');

        waitForTransition(this.#panel, ['opacity'], {
            toggle: this.node,
        }).then(({ node, toggle }) => {
            if (this.#transition !== transition) {
                return;
            }

            this.#transition = null;

            this.#popper?.dispose();
            this.#popper = null;

            $.detach(node);
            this.#description?.release();
            this.#description = null;
            $.triggerEvent(toggle, `hidden.ui.${this.constructor.DATA_KEY}`);
        });
    }

    /**
     * Refreshes content and repositions the panel after size changes.
     */
    refresh() {
        if ($.hasAttribute(this.node, 'title')) {
            const originalTitle = $.getAttribute(this.node, 'title');
            $.setDataset(this.node, { uiOriginalTitle: originalTitle });
            $.removeAttribute(this.node, 'title');
        }

        let title = '';
        if ($.hasDataset(this.node, 'uiTitle')) {
            title = $.getDataset(this.node, 'uiTitle');
        } else if (this.options.title) {
            title = this.options.title;
        } else if ($.hasDataset(this.node, 'uiOriginalTitle')) {
            title = $.getDataset(this.node, 'uiOriginalTitle', title);
        }

        const { html, sanitize } = this.options;
        const setContent = (target, value) => {
            if (html) {
                $.setHtml(target, sanitize ? sanitize(value) : value);
            } else {
                $.setText(target, value);
            }
        };

        this.constructor.renderContent(this.#panel, this.node, title, this.options, setContent);
        this.update();
    }

    /**
     * Shows the panel.
     */
    show() {
        if (!this.node || !this.#enabled) {
            return;
        }

        const connected = $.isConnected(this.#panel);
        if (connected) {
            this.#description?.refresh();
        }

        if (connected && this.#transition?.direction !== 'out') {
            this.update();
            return;
        }

        if (!$.triggerOne(this.node, `show.ui.${this.constructor.DATA_KEY}`) || !this.node) {
            return;
        }

        this.refresh();
        if (!this.node) {
            return;
        }

        if (!connected) {
            this.#show();

            if (!supportsStartingStyle) {
                $.css(this.#panel, 'opacity');
            }
        }

        const transition = { direction: 'in' };
        this.#transition = transition;

        $.addClass(this.#panel, 'show');

        waitForTransition(this.#panel, ['opacity'], {
            toggle: this.node,
        }).then(({ toggle }) => {
            if (this.#transition !== transition) {
                return;
            }

            this.#transition = null;

            $.triggerEvent(toggle, `shown.ui.${this.constructor.DATA_KEY}`);
        });
    }

    /**
     * Toggles the panel.
     * @param {{force?: boolean}} [options] The toggle options. Force defaults to `true`.
     */
    toggle({ force = true } = {}) {
        if (
            $.isConnected(this.#panel) &&
            this.#transition?.direction !== 'out'
        ) {
            this.hide({ force });
        } else {
            this.show();
        }
    }

    /**
     * Updates the panel position.
     */
    update() {
        this.#popper?.update();
    }

    /**
     * A modal must close its panel even when interaction triggers are disabled.
     */
    #events() {
        const triggers = this.options.trigger.split(' ');
        const key = this.constructor.DATA_KEY;
        const show = () => this.show();
        const hide = () => this.hide({ force: false });

        if (triggers.includes('hover')) {
            this.listen(this.node, `mouseover.ui.${key}`, show);
            this.listen(this.node, `mouseout.ui.${key}`, hide);
        }
        if (triggers.includes('focus')) {
            this.listen(this.node, `focus.ui.${key}`, show);
            this.listen(this.node, `blur.ui.${key}`, hide);
        }
        if (triggers.includes('click')) {
            this.listen(this.node, `click.ui.${key}`, (event) => {
                event.preventDefault();
                this.toggle({ force: false });
            });
        }

        const modal = $.closest(this.node, '.modal').shift();
        if (modal) {
            this.listen(modal, 'hide.ui.modal', () => this.hide());
        }
    }

    /**
     * Appends and positions the panel element.
     */
    #show() {
        if (this.options.appendTo) {
            $.append(this.options.appendTo, this.#panel);
        } else {
            $.after(this.node, this.#panel);
        }

        this.#description = describeWith(this.node, this.#panel, this.constructor.DATA_KEY);

        this.#popper = new Popper(
            this.#panel,
            {
                reference: this.node,
                topLayer: this.options.topLayer && !this.options.appendTo,
                arrow: this.#arrow,
                placement: this.options.placement,
                position: this.options.position,
                fixed: this.options.fixed,
                spacing: this.options.spacing,
                minContact: this.options.minContact,
            },
        );

        window.requestAnimationFrame(() => {
            this.update();
        });
    }
}
