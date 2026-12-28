import { window } from './globals.js';
import { cancelResult } from './helpers/provider.js';

/**
 * Tracks one replaceable provider request, including synchronous reentry during cancellation.
 */
export default class ProviderRequest {
    #pending = null;

    /**
     * Cancels the active request even if its provider ignores the abort signal.
     */
    cancel() {
        this.#replace(null);
    }

    /**
     * Delivers only the current result. Provider failures are separate from errors in the receiver.
     * @template T
     * @param {(signal: AbortSignal) => T|PromiseLike<T>} provider Starts the request.
     * @param {(value: T|undefined, signal: AbortSignal, error?: *) => void} receive Handles a settled request.
     * @returns {Promise<void>} Resolves after delivery or cancellation.
     */
    async run(provider, receive) {
        const controller = new window.AbortController();
        const { signal } = controller;
        const cancelled = new Promise((resolve) => signal.addEventListener('abort', () => resolve(), { once: true }));
        const pending = { controller, result: null };
        this.#replace(pending);
        if (signal.aborted) {
            return;
        }

        let value;
        let error;
        try {
            pending.result = provider(signal);
            // Reentrant cancellation may precede the return of the provider's cancel hook.
            if (signal.aborted) {
                cancelResult(pending.result);
            }
            value = await Promise.race([pending.result, cancelled]);
        } catch (reason) {
            error = reason;
        }

        if (signal.aborted) {
            return;
        }

        pending.result = null;
        try {
            receive(value, signal, error);
        } finally {
            if (this.#pending === pending) {
                this.#pending = null;
            }
        }
    }

    /**
     * Publish the replacement first so a request started by an abort hook takes precedence.
     * @param {{controller: AbortController, result: *}|null} next The next request, if any.
     */
    #replace(next) {
        const previous = this.#pending;
        this.#pending = next;
        if (previous) {
            previous.controller.abort();
            cancelResult(previous.result);
        }
    }
}
