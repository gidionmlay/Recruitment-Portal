import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';

interface FoundationHeadingProps {
  number: string;
  title: string;
  children?: ReactNode;
  eyebrow?: never;
  heading?: never;
  tone?: never;
  headingId?: never;
  className?: never;
}

interface EditorialHeadingProps {
  eyebrow: string;
  heading: string;
  tone?: 'default' | 'dark' | 'tint';
  headingId?: string;
  className?: string;
  children?: ReactNode;
  number?: never;
  title?: never;
}

export type SectionHeadingProps = FoundationHeadingProps | EditorialHeadingProps;

export function SectionHeading(props: SectionHeadingProps) {
  if ('number' in props && props.number !== undefined) {
    return (
      <header className="section-heading">
        <p className="eyebrow">{props.number} / Foundation</p>
        <h2 className="font-display text-title mt-3">{props.title}</h2>
        {props.children && (
          <p className="text-muted-foreground text-caption mt-4">{props.children}</p>
        )}
      </header>
    );
  }

  const { eyebrow, heading, tone = 'default', headingId, className, children } = props;

  return (
    <header className={className}>
      <p
        className={cx(
          'lp-eyebrow',
          tone === 'dark' && 'lp-eyebrow--dark',
          tone === 'tint' && 'lp-eyebrow--tint',
        )}
      >
        {eyebrow}
      </p>
      <h2 id={headingId} className={cx('lp-heading', tone === 'dark' && 'lp-heading--dark')}>
        {heading}
      </h2>
      {children && (
        <p
          className={cx(
            'lp-intro',
            tone === 'dark' && 'lp-intro--dark',
            tone === 'tint' && 'lp-intro--tint',
          )}
        >
          {children}
        </p>
      )}
    </header>
  );
}
