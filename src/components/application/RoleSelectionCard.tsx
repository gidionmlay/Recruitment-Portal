import { Check, Clapperboard, FileText, LineChart, Megaphone, Palette } from 'lucide-react';
import type { InputHTMLAttributes } from 'react';
import type { ApprovedOpportunitySlug } from '../../mocks/opportunities';
import type { Opportunity } from '../../types/recruitment';
import { cx } from '../../utils/cx';

const ROLE_ICONS: Record<ApprovedOpportunitySlug, typeof Megaphone> = {
  'marketing-community-engagement': Megaphone,
  'finance-research': LineChart,
  'graphics-designer': Palette,
  'content-creator': FileText,
  videographer: Clapperboard,
};

interface RoleSelectionCardProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'role'> {
  role: Opportunity;
  selected: boolean;
}

export function RoleSelectionCard({
  role,
  selected,
  className,
  ...inputProps
}: RoleSelectionCardProps) {
  const Icon = ROLE_ICONS[role.slug as ApprovedOpportunitySlug] ?? Megaphone;

  return (
    <label className={cx('ap-select-card', selected && 'ap-select-card--selected', className)}>
      <input
        {...inputProps}
        type="radio"
        value={role.slug}
        checked={selected}
        className="ap-select-card__input"
      />

      <span className="ap-select-card__icon" aria-hidden="true">
        <Icon />
      </span>

      <span className="ap-select-card__body">
        <span className="ap-select-card__title-row">
          <span className="ap-select-card__title">{role.title}</span>
          {selected && (
            <span className="ap-select-card__badge">
              <Check aria-hidden="true" />
              <span>Selected</span>
            </span>
          )}
        </span>
        <span className="block ap-select-card__desc">{role.summary}</span>
      </span>
    </label>
  );
}
