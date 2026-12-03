/**
 * Initializes the "Go Back" navigation control on legal pages.
 * Uses browser history when an entry exists; falls back to the localized homepage link
 * when the page was opened in a fresh tab (e.g., via target="_blank" from the PWA).
 */
function initLegalBackNavigation() {
    const backButton = document.querySelector('[data-back-button]');
    if (!backButton) return;

    backButton.addEventListener('click', (event) => {
        const hasHistoryEntry = window.history.length > 1;
        if (hasHistoryEntry) {
            event.preventDefault();
            window.history.back();
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLegalBackNavigation, { once: true });
} else {
    initLegalBackNavigation();
}
