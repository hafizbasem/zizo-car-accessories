/**
 * Subtle micro-haptic pulse for mobile touch interactions (graceful no-op if unsupported).
 */
export function triggerHaptic(durationMs = 10) {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(durationMs);
    } catch {
      // Ignore permission/browser blocks
    }
  }
}
