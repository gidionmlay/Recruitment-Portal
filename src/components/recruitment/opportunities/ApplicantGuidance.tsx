import { opportunitiesPageCopy } from '../../../data';
import { Container } from '../../shared/Container';
import { Reveal } from '../../shared/Reveal';
import { SectionHeading } from '../../shared/SectionHeading';

export function ApplicantGuidance() {
  const { guidance } = opportunitiesPageCopy;

  return (
    <section className="op-guidance" aria-labelledby="applicant-guidance-heading">
      <Container>
        <div className="op-guidance__grid">
          <Reveal className="op-guidance__header">
            <SectionHeading
              eyebrow={guidance.eyebrow}
              heading={guidance.heading}
              headingId="applicant-guidance-heading"
              tone="tint"
            >
              {guidance.lead}
            </SectionHeading>
          </Reveal>

          <ol className="op-guidance__list">
            {guidance.items.map((item, index) => (
              <li key={item.index} className="op-guidance__item">
                <span className="op-guidance__index">{item.index}</span>
                <Reveal delay={index * 0.05}>
                  <h3 className="op-guidance__title">{item.title}</h3>
                  <p className="op-guidance__description">{item.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

