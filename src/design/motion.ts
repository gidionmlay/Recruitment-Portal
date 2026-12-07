// CSS timing variables are read at the boundary to keep one source of truth.
export function motionSeconds(token: 'instant' | 'fast' | 'normal' | 'moderate' | 'slow') {
  const value = getComputedStyle(document.documentElement).getPropertyValue(`--motion-${token}`);
  return Number.parseFloat(value) / 1000;
}
