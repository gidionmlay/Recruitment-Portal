import { ArrowDown } from 'lucide-react';
import { programInfo } from '../../../data';
import { Container } from '../../shared/Container';
import { Reveal } from '../../shared/Reveal';

export function RecruitmentHero() {
  const { hero, pillarsTagline } = programInfo;

  return (
    <section className="lp-hero" aria-labelledby="hero-heading">
      <Container>
        <div className="lp-hero__topline">
          <p className="lp-eyebrow lp-eyebrow--tint">{hero.eyebrow}</p>
          <span className="lp-hero__cohort">Initial Cohort · 03 Months</span>
        </div>

        <Reveal immediate>
          <h1 id="hero-heading" className="lp-hero__headline">
            {hero.headline}
          </h1>
        </Reveal>

        <Reveal immediate delay={0.08} className="lp-hero__asymmetric">
          <p className="lp-hero__pillars-mark">{pillarsTagline}</p>

          <div className="lp-hero__copy-block">
            <p className="lp-hero__description">{hero.description}</p>

            <div className="lp-hero__actions">
              <a href={hero.primaryCta.href} className="lp-btn-dark">
                <span>{hero.primaryCta.label}</span>
                <ArrowDown aria-hidden="true" />
              </a>
              <a href={hero.secondaryCta.href} className="lp-hero__secondary">
                <span>{hero.secondaryCta.label}</span>
                <ArrowDown aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal immediate delay={0.14}>
          <figure className="lp-hero__figure">
            <div className="lp-hero__media-frame">
              <img
                src="/images/hero-community-1600.webp"
                srcSet="/images/hero-community-640.webp 640w, /images/hero-community-1024.webp 1024w, /images/hero-community-1600.webp 1600w"
                sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), min(1152px, calc(100vw - 128px))"
                alt={hero.imageAlt}
                width={1600}
                height={894}
                fetchPriority="high"
                decoding="async"
                className="lp-hero__image"
              />
            </div>
            <figcaption className="lp-hero__caption">
              <span>{hero.imageCaption}</span>
              <span className="lp-hero__caption-note">
                Illustrative editorial photography · Not actual program volunteers
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}

