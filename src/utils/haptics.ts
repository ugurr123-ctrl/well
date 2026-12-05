let hapticsActive = true;

export function setHapticsEnabled(enabled: boolean) {
  hapticsActive = enabled;
}

function vibrate(pattern: number | number[]) {
  if (!hapticsActive) return;
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch {
      // ignore unsupported contexts
    }
  }
}

export const haptics = {
  light: () => vibrate(12),
  medium: () => vibrate(26),
  tick: () => vibrate(8),
  dice: () => vibrate([18, 35, 14, 45, 22]),
  match: () => vibrate([30, 50, 45, 60, 80]),
  reveal: () => vibrate([20, 40, 35]),
};
