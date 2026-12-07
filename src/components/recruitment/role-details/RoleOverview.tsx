import { roleDetailsCopy } from '../../../data';
import type { Opportunity } from '../../../types/recruitment';
import { SectionHeading } from '../../shared/SectionHeading';

interface RoleOverviewProps {
  role: Opportunity;
}

export function RoleOverview({ role }: RoleOverviewProps) {
  const { overview } = roleDetailsCopy.sections;

  return (
    <section className="rd-section" aria-labelledby="role-overview-heading">
      <SectionHeading
        eyebrow={overview.eyebrow}
        heading={overview.heading}
        headingId="role-overview-heading"
      />

      <div className="rd-purpose-box">
        <p className="rd-purpose-box__label">{overview.purposeLabel}</p>
        <p className="rd-purpose-box__text">{role.purpose}</p>
      </div>

      <div className="rd-prose">
        {role.overview.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

