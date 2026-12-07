import { programBenefits, roleDetailsCopy } from '../../../data';
import type { Opportunity } from '../../../types/recruitment';
import { SectionHeading } from '../../shared/SectionHeading';

interface RoleLearningOutcomesProps {
  role: Opportunity;
}

export function RoleLearningOutcomes({ role }: RoleLearningOutcomesProps) {
  const { learning } = roleDetailsCopy.sections;

  return (
    <section className="rd-learning" aria-labelledby="role-learning-heading">
      <SectionHeading
        eyebrow={learning.eyebrow}
        heading={learning.heading}
        headingId="role-learning-heading"
        tone="tint"
      >
        {learning.intro}
      </SectionHeading>

      <ul className="rd-learning__pillars">
        {programBenefits.map(benefit => (
          <li key={benefit.id} className="rd-learning__pillar">
            <h3 className="rd-learning__pillar-title">{benefit.title}</h3>
            <p className="rd-learning__pillar-desc">{benefit.description}</p>
          </li>
        ))}
      </ul>

      {role.learningOutcomes.length > 0 && (
        <div className="rd-learning__role-box">
          <h3 className="rd-learning__role-heading">{learning.roleOutcomesHeading}</h3>
          <ul className="rd-learning__role-list">
            {role.learningOutcomes.map(outcome => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

