/** @import { Placement, Position } from '../popper/popper.js'; */

import { $ } from '../globals.js';
import FloatingPanel from '../helpers/floating-panel.js';

/**
 * @typedef {object} TooltipOptions
 * @property {string} [template] The tooltip markup template.
 * @property {string|null} [customClass=null] An additional class for the tooltip.
 * @property {boolean} [topLayer=true] Use the native top layer unless appendTo is set.
 * @property {boolean} [animation=true] Whether to animate the tooltip.
 * @property {boolean} [enable=true] Whether the tooltip starts enabled.
 * @property {boolean} [html=false] Whether the title may contain HTML.
 * @property {string} [trigger='hover focus'] The space-separated interaction triggers.
 * @property {string|HTMLElement|null} [appendTo=null] The tooltip container.
 * @property {false|((input: string) => string)} [sanitize] The HTML sanitizer, or `false` to disable sanitization.
 * @property {Placement} [placement='auto'] The preferred tooltip placement.
 * @property {Position} [position='center'] The tooltip alignment.
 * @property {boolean} [fixed=false] Whether to preserve the preferred placement.
 * @property {number} [spacing=2] The spacing from the reference element.
 * @property {number|false} [minContact=false] The minimum contact with the reference element.
 * @property {string} [title] The tooltip title.
 */

/**
 * Controls a tooltip anchored to a reference element.
 * @augments {FloatingPanel<TooltipOptions>}
 */
export default class Tooltip extends FloatingPanel {
    /** @type {TooltipOptions} */
    static defaults = {
        ...FloatingPanel.defaults,
        template: '<div class="tooltip" role="tooltip">' +
            '<div class="tooltip-arrow"></div>' +
            '<div class="tooltip-inner"></div>' +
            '</div>',
        trigger: 'hover focus',
        spacing: 2,
    };

    /**
     * @param {HTMLElement} panel The rendered template.
     * @param {HTMLElement} trigger The trigger.
     * @param {string} title The resolved title.
     * @param {TooltipOptions} options The panel settings.
     * @param {(element: HTMLElement, value: string) => void} setContent Writes sanitized content.
     */
    static renderContent(panel, trigger, title, options, setContent) {
        setContent($.findOne('.tooltip-inner', panel), title);
    }
}
