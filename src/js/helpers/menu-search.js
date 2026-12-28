import { $ } from '../globals.js';

/** @typedef {string|{text: string}} MenuItem */

/**
 * @param {MenuItem} item A label or a select option.
 * @returns {string} The comparable label.
 */
function label(item) {
    return $._normalizeText(typeof item === 'string' ? item : item.text);
}

/**
 * Default search callbacks remain independently replaceable by each control.
 * The combined search computes the label and rank once per item.
 */
export const menuSearch = Object.freeze({
    /**
     * @param {MenuItem} item The candidate.
     * @param {string} term The search string.
     * @returns {boolean} Whether the label contains the term.
     */
    isMatch(item, term) {
        return label(item).includes($._normalizeText(term));
    },

    /**
     * @param {MenuItem} a The first item.
     * @param {MenuItem} b The second item.
     * @param {string} term The search string.
     * @returns {number} The order by position of the match, then label.
     */
    sortResults(a, b, term) {
        const query = $._normalizeText(term);
        const left = label(a);
        const right = label(b);
        return left.indexOf(query) - right.indexOf(query) || left.localeCompare(right);
    },

    /**
     * @template {MenuItem} T
     * @param {T[]} items The original items.
     * @param {string} term The search string.
     * @param {object} [control] The control whose options provide the search callbacks.
     * @param {object} [callbacks] Control-specific adapters for custom callbacks.
     * @returns {T[]} Ranked matches retaining their original identities.
     */
    search(items, term, control, callbacks = control?.options) {
        const options = control?.options;
        if (options && (options.isMatch !== menuSearch.isMatch || options.sortResults !== menuSearch.sortResults)) {
            return items
                .filter((item) => callbacks.isMatch.call(control, item, term))
                .sort((a, b) => callbacks.sortResults.call(control, a, b, term));
        }

        const query = $._normalizeText(term);
        const matches = [];
        for (const item of items) {
            const text = label(item);
            const rank = text.indexOf(query);
            if (rank !== -1) {
                matches.push({ item, text, rank });
            }
        }

        matches.sort((a, b) => a.rank - b.rank || a.text.localeCompare(b.text));
        return matches.map(({ item }) => item);
    },
});
