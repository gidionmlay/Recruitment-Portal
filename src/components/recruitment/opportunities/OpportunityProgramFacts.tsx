import { Calendar, Clock, Laptop, MapPin } from 'lucide-react';
import { opportunitiesPageCopy } from '../../../data';
import { Container } from '../../shared/Container';

const FACT_ICONS = {
  location: MapPin,
  duration: Calendar,
  arrangement: Laptop,
  commitment: Clock,
} as const;

export function OpportunityProgramFacts() {
  const { facts, participationNotice } = opportunitiesPageCopy;

  return (
    <section className="op-facts" aria-label="Program conditions">
      <Container>
        <dl className="op-facts__grid">
          {facts.map(item => {
            const Icon = FACT_ICONS[item.id];
            return (
              <div key={item.id} className="op-facts__item">
                <dt className="op-facts__icon-label">
                  <Icon aria-hidden="true" />
                  <span>{item.label}</span>
                </dt>
                <dd className="op-facts__value">{item.value}</dd>
              </div>
            );
          })}
        </dl>

        <div className="op-participation-bar">
          <span className="op-participation-bar__tag">{participationNotice.label}</span>
          <p className="op-participation-bar__copy">{participationNotice.statement}</p>
        </div>
      </Container>
    </section>
  );
}

