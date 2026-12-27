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
     * Gets the current request generation.
     * @returns {number} The generation to compare after each asynchronous operation.
     */
    get generation() {
        return this.#generation;
    }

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
     * Releases a settled request without affecting newer work.
     * @param {number} generation The generation that finished.
     */
    finish(generation) {
        if (generation === this.#generation) {
            this.#pending = null;
        }
    }

    /**
     * Starts the provider after the previous generation has been canceled.
     * @template T
     * @param {(signal: AbortSignal) => T} provider The provider invocation.
     * @returns {T} The original result, including any cancellation hook.
     */
    start(provider) {
        const pending = { controller: new window.AbortController(), result: null };
        this.#pending = pending;
        pending.result = provider(pending.controller.signal);

        // The provider may invalidate itself before returning its cancellation hook.
        if (pending.controller.signal.aborted) {
            cancelResult(pending.result);
        }

        return pending.result;
    }
}
