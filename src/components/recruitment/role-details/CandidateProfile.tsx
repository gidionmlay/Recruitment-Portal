import { roleDetailsCopy } from '../../../data';
import type { Opportunity } from '../../../types/recruitment';
import { SectionHeading } from '../../shared/SectionHeading';

interface CandidateProfileProps {
  role: Opportunity;
}

export function CandidateProfile({ role }: CandidateProfileProps) {
  const { candidateProfile } = roleDetailsCopy.sections;

  return (
    <section className="rd-section" aria-labelledby="candidate-profile-heading">
      <SectionHeading
        eyebrow={candidateProfile.eyebrow}
        heading={candidateProfile.heading}
        headingId="candidate-profile-heading"
      />

      <div className="rd-fintech-callout">
        <p className="rd-fintech-callout__title">{candidateProfile.fintechNoteTitle}</p>
        <p className="rd-fintech-callout__body">{candidateProfile.fintechNoteBody}</p>
      </div>

      <div className="rd-profile-blocks">
        <div>
          <h3 className="rd-subheading">{candidateProfile.mandatoryHeading}</h3>
          <ul className="rd-dash-list">
            {role.mandatoryExpectations.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="rd-subheading">{candidateProfile.skillsHeading}</h3>
          <ul className="rd-tag-list">
            {role.relevantSkills.map(skill => (
              <li key={skill} className="rd-tag">
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="rd-subheading">{candidateProfile.backgroundsHeading}</h3>
          <ul className="rd-dash-list">
            {role.preferredBackgrounds.map(bg => (
              <li key={bg}>{bg}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="rd-subheading">{candidateProfile.portfolioHeading}</h3>
          <p className="rd-portfolio-note">{role.portfolioPreference.note}</p>
        </div>
      </div>
    </section>
  );
}

