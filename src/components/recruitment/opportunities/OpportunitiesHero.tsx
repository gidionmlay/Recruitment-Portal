import { Link } from 'react-router';
import { opportunitiesPageCopy } from '../../../data';
import { Container } from '../../shared/Container';
import { Reveal } from '../../shared/Reveal';

interface OpportunitiesHeroProps {
  totalOpportunities: number;
}

export function OpportunitiesHero({ totalOpportunities }: OpportunitiesHeroProps) {
  const { breadcrumb, hero } = opportunitiesPageCopy;

  return (
    <section className="op-hero" aria-labelledby="opportunities-hero-heading">
      <Container>
        <nav aria-label="Breadcrumb" className="op-breadcrumb">
          <ol className="op-breadcrumb__list">
            <li>
              <Link to="/" className="op-breadcrumb__link">
                {breadcrumb.homeLabel}
              </Link>
            </li>
            <li aria-hidden="true" className="op-breadcrumb__sep">
              /
            </li>
            <li aria-current="page" className="op-breadcrumb__current">
              {breadcrumb.currentLabel}
            </li>
          </ol>
        </nav>

        <div className="op-hero__grid">
          <Reveal immediate className="op-hero__main">
            <p className="lp-eyebrow lp-eyebrow--tint">{hero.eyebrow}</p>
            <h1 id="opportunities-hero-heading" className="op-hero__headline">
              {hero.headline}
            </h1>
            <p className="op-hero__description">{hero.description}</p>
          </Reveal>

          <Reveal immediate delay={0.08} className="op-hero__aside">
            <div className="op-geometry" aria-hidden="true">
              <div className="op-geometry__cell">
                <div className="op-geometry__plane" />
                <div className="op-geometry__dot" />
              </div>
              <div className="op-geometry__cell">
                <div className="op-geometry__line" />
                <div className="op-geometry__arc" />
              </div>
            </div>

            <div>
              <div className="op-hero__count-row">
                <span className="op-hero__count-number">
                  {String(totalOpportunities).padStart(2, '0')}
                </span>
                <span className="op-hero__count-label">{hero.countLabel}</span>
              </div>
              <p className="op-hero__cohort-note">{hero.cohortNote}</p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

