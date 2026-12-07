import type { ElementType, ReactNode } from 'react';
import { cx } from '../../utils/cx';

interface ContainerProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export function Container({ as: Tag = 'div', className, children }: ContainerProps) {
  return <Tag className={cx('lp-container', className)}>{children}</Tag>;
}

