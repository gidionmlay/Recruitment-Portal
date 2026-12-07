import { programFacts } from '../../../data';
import { Container } from '../../shared/Container';

export function ProgramFacts() {
  return (
    <section className="lp-facts" aria-label="Program facts">
      <Container>
        <dl className="lp-facts__list">
          {programFacts.map(fact => (
            <div key={fact.label} className="lp-facts__item">
              <dd className="lp-facts__value">{fact.value}</dd>
              <dt className="lp-facts__label">{fact.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

