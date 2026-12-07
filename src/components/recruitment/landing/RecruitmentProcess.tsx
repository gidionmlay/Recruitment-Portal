import { programInfo, recruitmentStages } from '../../../data';
import type { RecruitmentStageItem } from '../../../types/recruitment';
import { cx } from '../../../utils/cx';
import { Container } from '../../shared/Container';
import { Reveal } from '../../shared/Reveal';
import { SectionHeading } from '../../shared/SectionHeading';

interface RecruitmentProcessProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  stages?: readonly RecruitmentStageItem[];
  sectionId?: string;
  headingId?: string;
  embedded?: boolean;
  className?: string;
}

export function RecruitmentProcess({
  eyebrow = programInfo.process.eyebrow,
  heading = programInfo.process.heading,
  intro = programInfo.process.intro,
  stages = recruitmentStages,
  sectionId = 'process',
  headingId = 'process-heading',
  embedded = false,
  className,
}: RecruitmentProcessProps) {
  const content = (
    <>
      <div className="lp-process__header">
        <SectionHeading eyebrow={eyebrow} heading={heading} headingId={headingId}>
          {intro}
        </SectionHeading>
      </div>

      <ol className={cx('lp-timeline', embedded && 'lp-timeline--embedded')}>
        {stages.map((stage, index) => (
          <li key={stage.step} className="lp-timeline__step">
            <Reveal delay={index * 0.06}>
              <span className="lp-timeline__marker" aria-hidden="true">
                {stage.step}
              </span>
              <p className="lp-timeline__subtitle">{stage.subtitle}</p>
              <h3 className="lp-timeline__title">{stage.title}</h3>
              <p className="lp-timeline__description">{stage.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </>
  );

  if (embedded) {
    return (
      <section id={sectionId} className={cx('rd-process-embedded', className)} aria-labelledby={headingId}>
        {content}
      </section>
    );
  }

  return (
    <section id={sectionId} className={cx('lp-process', className)} aria-labelledby={headingId}>
      <Container>{content}</Container>
    </section>
  );
}
