import { programBenefits, programInfo } from '../../../data';
import { Container } from '../../shared/Container';
import { Reveal } from '../../shared/Reveal';
import { SectionHeading } from '../../shared/SectionHeading';

export function ProgramBenefits() {
  const { benefits } = programInfo;

  return (
    <section id="benefits" className="lp-benefits" aria-labelledby="benefits-heading">
      <Container>
        <div className="lp-benefits__top">
          <Reveal className="lp-benefits__header">
            <SectionHeading
              eyebrow={benefits.eyebrow}
              heading={benefits.heading}
              headingId="benefits-heading"
              tone="tint"
            >
              {benefits.intro}
            </SectionHeading>
          </Reveal>

          <Reveal delay={0.08} className="lp-benefits__figure">
            <figure className="lp-benefits__figure">
              <img
                src="/images/benefits-mentorship-1080.webp"
                srcSet="/images/benefits-mentorship-640.webp 640w, /images/benefits-mentorship-1080.webp 1080w"
                sizes="(max-width: 1023px) calc(100vw - 40px), 560px"
                alt={benefits.imageAlt}
                width={1080}
                height={806}
                loading="lazy"
                decoding="async"
                className="lp-benefits__image"
              />
              <figcaption className="lp-benefits__figcaption">
                Illustrative editorial photography · Mentorship and peer-learning environment
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <ol className="lp-benefits__grid">
          {programBenefits.map((benefit, index) => (
            <li key={benefit.id} className="lp-benefit-item">
              <Reveal delay={index * 0.05}>
                <span className="lp-benefit-item__index">{benefit.index}</span>
                <h3 className="lp-benefit-item__title">{benefit.title}</h3>
                <p className="lp-benefit-item__description">{benefit.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

