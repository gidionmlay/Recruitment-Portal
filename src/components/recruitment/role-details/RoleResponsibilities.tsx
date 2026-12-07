import { roleDetailsCopy } from '../../../data';
import type { Opportunity } from '../../../types/recruitment';
import { SectionHeading } from '../../shared/SectionHeading';

interface RoleResponsibilitiesProps {
  role: Opportunity;
}

export function RoleResponsibilities({ role }: RoleResponsibilitiesProps) {
  const { responsibilities } = roleDetailsCopy.sections;

  return (
    <section className="rd-section" aria-labelledby="role-responsibilities-heading">
      <SectionHeading
        eyebrow={responsibilities.eyebrow}
        heading={responsibilities.heading}
        headingId="role-responsibilities-heading"
      />

      <ol className="rd-numbered-list">
        {role.responsibilities.map((item, index) => (
          <li key={item} className="rd-numbered-list__item">
            <span className="rd-numbered-list__num">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="rd-numbered-list__text">{item}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

