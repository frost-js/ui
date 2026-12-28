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
