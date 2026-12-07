import { Check } from 'lucide-react';
import type { InputHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

interface ExperienceSelectionCardProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'title'> {
  title: string;
  description?: string;
  selected: boolean;
}

export function ExperienceSelectionCard({
  title,
  description,
  selected,
  className,
  ...inputProps
}: ExperienceSelectionCardProps) {
  return (
    <label className={cx('ap-select-card', selected && 'ap-select-card--selected', className)}>
      <input
        {...inputProps}
        type="radio"
        checked={selected}
        className="ap-select-card__input"
      />

      <span className="ap-select-card__body">
        <span className="ap-select-card__title-row">
          <span className="ap-select-card__title">{title}</span>
          {selected && (
            <span className="ap-select-card__badge">
              <Check aria-hidden="true" />
              <span>Selected</span>
            </span>
          )}
        </span>
        {description && <span className="block ap-select-card__desc">{description}</span>}
      </span>
    </label>
  );
}

