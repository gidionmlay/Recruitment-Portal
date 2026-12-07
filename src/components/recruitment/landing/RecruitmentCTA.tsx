import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { programInfo } from '../../../data';
import { Container } from '../../shared/Container';
import { Reveal } from '../../shared/Reveal';

export function RecruitmentCTA() {
  const { finalCta } = programInfo;

  return (
    <section className="lp-cta" aria-labelledby="final-cta-heading">
      <Container>
        <Reveal className="lp-cta__inner">
          <div className="lp-cta__main">
            <p className="lp-eyebrow lp-eyebrow--tint">{finalCta.eyebrow}</p>
            <h2 id="final-cta-heading" className="lp-cta__heading">
              {finalCta.heading}
            </h2>
          </div>

          <div className="lp-cta__side">
            <p className="lp-cta__description">{finalCta.description}</p>
            <Link to={finalCta.ctaHref} className="lp-cta__button">
              <span>{finalCta.ctaLabel}</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

