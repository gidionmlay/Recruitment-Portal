import { roleDetailsCopy } from '../../../data';
import type { Opportunity } from '../../../types/recruitment';
import { SectionHeading } from '../../shared/SectionHeading';

interface RoleContributionsProps {
  role: Opportunity;
}

export function RoleContributions({ role }: RoleContributionsProps) {
  const { contributions } = roleDetailsCopy.sections;

  return (
    <section className="rd-section" aria-labelledby="role-contributions-heading">
      <SectionHeading
        eyebrow={contributions.eyebrow}
        heading={contributions.heading}
        headingId="role-contributions-heading"
      >
        {contributions.intro}
      </SectionHeading>

      <ol className="rd-contributions-grid">
        {role.expectedContributions.map((item, index) => (
          <li key={item} className="rd-contributions-grid__item">
            <span className="rd-contributions-grid__num">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="rd-contributions-grid__label">{item}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

