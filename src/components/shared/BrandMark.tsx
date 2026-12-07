import { cx } from '../../utils/cx';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Editorial wordmark for Steward Companion.
 * Official logo artwork was not supplied in Phase 0; the slot marker keeps
 * the pending official mark explicit without inventing brand artwork.
 */
export function BrandMark({ tone = 'light', className }: BrandMarkProps) {
  return (
    <span className={cx('brand-mark', tone === 'dark' && 'brand-mark--dark', className)}>
      <span className="brand-mark__slot" aria-hidden="true">
        SC
      </span>
      <span className="brand-mark__name">Steward Companion</span>
    </span>
  );
}

