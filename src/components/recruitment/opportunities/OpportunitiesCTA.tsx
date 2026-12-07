import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { opportunitiesPageCopy } from '../../../data';
import { Container } from '../../shared/Container';
import { Reveal } from '../../shared/Reveal';

export function OpportunitiesCTA() {
  const { finalCta } = opportunitiesPageCopy;

  return (
    <section className="op-cta" aria-labelledby="opportunities-cta-heading">
      <Container>
        <Reveal className="op-cta__inner">
          <div className="op-cta__main">
            <p className="lp-eyebrow lp-eyebrow--dark">{finalCta.eyebrow}</p>
            <h2 id="opportunities-cta-heading" className="op-cta__heading">
              {finalCta.heading}
            </h2>
          </div>

          <div className="op-cta__side">
            <p className="op-cta__description">{finalCta.description}</p>
            <Link to={finalCta.ctaHref} className="lp-cta__button">
              <span>{finalCta.ctaLabel}</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <p className="op-cta__note">{finalCta.note}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

