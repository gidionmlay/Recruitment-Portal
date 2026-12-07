import { Plus } from 'lucide-react';
import { useRef, useState } from 'react';
import { programInfo, recruitmentFaqs } from '../../../data';
import { Container } from '../../shared/Container';
import { SectionHeading } from '../../shared/SectionHeading';

export function RecruitmentFAQ() {
  const { faq } = programInfo;
  const [openId, setOpenId] = useState<string | null>(recruitmentFaqs[0]?.id ?? null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = recruitmentFaqs.length;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      triggerRefs.current[(index + 1) % count]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      triggerRefs.current[(index - 1 + count) % count]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      triggerRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      triggerRefs.current[count - 1]?.focus();
    }
  };

  return (
    <section id="faq" className="lp-faq" aria-labelledby="faq-heading">
      <Container>
        <div className="lp-faq__grid">
          <div className="lp-faq__header">
            <SectionHeading
              eyebrow={faq.eyebrow}
              heading={faq.heading}
              headingId="faq-heading"
            >
              {faq.intro}
            </SectionHeading>
          </div>

          <div className="lp-faq__list">
            {recruitmentFaqs.map((item, index) => {
              const isOpen = openId === item.id;
              const triggerId = `faq-trigger-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

              return (
                <div key={item.id} className="lp-faq__item">
                  <h3>
                    <button
                      ref={element => {
                        triggerRefs.current[index] = element;
                      }}
                      id={triggerId}
                      type="button"
                      className="lp-faq__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(current => (current === item.id ? null : item.id))}
                      onKeyDown={event => handleKeyDown(event, index)}
                    >
                      <span>{item.question}</span>
                      <Plus className="lp-faq__icon" aria-hidden="true" />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    data-open={isOpen}
                    className="lp-faq__panel"
                  >
                    <div className="lp-faq__panel-inner">
                      <p className="lp-faq__answer">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

