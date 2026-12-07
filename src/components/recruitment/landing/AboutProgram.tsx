import { programInfo } from '../../../data';
import { Container } from '../../shared/Container';
import { Reveal } from '../../shared/Reveal';
import { SectionHeading } from '../../shared/SectionHeading';

export function AboutProgram() {
  const { about } = programInfo;

  return (
    <section id="about" className="lp-about" aria-labelledby="about-heading">
      <Container>
        <div className="lp-about__grid">
          <Reveal className="lp-about__figure">
            <figure className="lp-about__figure">
              <img
                src="/images/about-collaboration-960.webp"
                srcSet="/images/about-collaboration-560.webp 560w, /images/about-collaboration-960.webp 960w"
                sizes="(max-width: 1023px) calc(100vw - 40px), 460px"
                alt={about.imageAlt}
                width={960}
                height={1286}
                loading="lazy"
                decoding="async"
                className="lp-about__image"
              />
              <figcaption className="lp-about__figcaption">
                Illustrative editorial photography · Arusha learning community concept
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.08} className="lp-about__content">
            <SectionHeading
              eyebrow={about.eyebrow}
              heading={about.heading}
              headingId="about-heading"
            />
            <p className="lp-about__lead">{about.lead}</p>
            <p className="lp-about__body">{about.body}</p>
            <p className="lp-about__note">{about.note}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

