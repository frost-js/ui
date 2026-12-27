/** @import { Placement, Position } from '../popper/popper.js'; */

import { $ } from '../globals.js';
import FloatingPanel from '../helpers/floating-panel.js';

/**
 * @typedef {object} PopoverOptions
 * @property {string} [template] The popover markup template.
 * @property {string|null} [customClass=null] An additional class for the popover.
 * @property {boolean} [topLayer=true] Use the native top layer unless appendTo is set.
 * @property {boolean} [animation=true] Whether to animate the popover.
 * @property {boolean} [enable=true] Whether the popover starts enabled.
 * @property {boolean} [html=false] Whether title and content may contain HTML.
 * @property {string|HTMLElement|null} [appendTo=null] The popover container.
 * @property {false|((input: string) => string)} [sanitize] The HTML sanitizer, or `false` to disable sanitization.
 * @property {string} [trigger='click'] The space-separated interaction triggers.
 * @property {Placement} [placement='auto'] The preferred popover placement.
 * @property {Position} [position='center'] The popover alignment.
 * @property {boolean} [fixed=false] Whether to preserve the preferred placement.
 * @property {number} [spacing=3] The spacing from the reference element.
 * @property {number|false} [minContact=false] The minimum contact with the reference element.
 * @property {string} [title] The popover title.
 * @property {string} [content] The popover body content.
 */

/**
 * Controls a popover anchored to a reference element.
 * @augments {FloatingPanel<PopoverOptions>}
 */
export default class Popover extends FloatingPanel {
    /** @type {PopoverOptions} */
    static defaults = {
        ...FloatingPanel.defaults,
        template: '<div class="popover" role="tooltip">' +
            '<div class="popover-arrow"></div>' +
            '<h3 class="popover-header"></h3>' +
            '<div class="popover-body"></div>' +
            '</div>',
        trigger: 'click',
        spacing: 3,
    };

    /**
     * @param {HTMLElement} panel The rendered template.
     * @param {HTMLElement} trigger The trigger.
     * @param {string} title The resolved title.
     * @param {PopoverOptions} options The panel settings.
     * @param {(element: HTMLElement, value: string) => void} setContent Writes sanitized content.
     */
    static renderContent(panel, trigger, title, options, setContent) {
        const header = $.findOne('.popover-header', panel);
        const content = $.hasDataset(trigger, 'uiContent') ?
            $.getDataset(trigger, 'uiContent') :
            options.content || '';

        setContent(header, title);
        if (title) {
            $.show(header);
        } else {
            $.hide(header);
        }
        setContent($.findOne('.popover-body', panel), content);
    }
}
