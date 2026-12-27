import { window } from '../globals.js';

/**
 * Calls a provider's optional cancellation hook without interrupting cleanup.
 * @param {*} result The pending result or thenable.
 */
export function cancelResult(result) {
    try {
        if (typeof result?.cancel === 'function') {
            Promise.resolve(result.cancel()).catch(() => {});
        }
    } catch {
        // Cancellation is best effort. The owner invalidates stale results separately.
    }
}

/**
 * Tracks one replaceable provider request, including synchronous reentry during cancellation.
 */
export class ProviderRequest {
    #generation = 0;
    #pending = null;

    /**
     * Invalidates work before calling the provider's abort and cancellation hooks.
     * @returns {boolean} Whether no newer generation was started by a hook.
     */
    cancel() {
        const generation = ++this.#generation;
        const pending = this.#pending;
        this.#pending = null;
        pending?.controller.abort();
        cancelResult(pending?.result);
        return generation === this.#generation;
    }

    /**
     * Delivers only the current result. Provider failures are separate from errors in the receiver.
     * @template T
     * @param {(signal: AbortSignal) => T|PromiseLike<T>} provider Starts the request.
     * @param {(value: T|undefined, signal: AbortSignal, error?: *) => void} receive Handles a settled request.
     * @returns {Promise<void>} Resolves after delivery or cancellation.
     */
    async run(provider, receive) {
        if (this.#pending && !this.cancel()) {
            return;
        }

        this.#generation++;
        const pending = { controller: new window.AbortController(), result: null };
        const { signal } = pending.controller;
        this.#pending = pending;

        let value;
        let error;
        try {
            pending.result = provider(signal);
            // Reentrant cancellation may precede the return of the provider's cancel hook.
            if (signal.aborted) {
                cancelResult(pending.result);
            }
            value = await pending.result;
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
}
