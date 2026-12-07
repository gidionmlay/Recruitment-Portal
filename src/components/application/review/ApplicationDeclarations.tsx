import { useApplicationFlow } from '../../../features/application/application.context';
import type { Declarations } from '../../../features/application/submission/submission.types';

const declarations: { key: keyof Declarations; title: string; text: string }[] =
  [
    {
      key: 'voluntary',
      title: 'Voluntary participation',
      text: 'I understand that this is a voluntary and unpaid program with an initial duration of three months.',
    },
    {
      key: 'accurate',
      title: 'Accuracy of information',
      text: 'I confirm that the information provided in this application is accurate to the best of my knowledge.',
    },
    {
      key: 'privacy',
      title: 'Privacy acknowledgement',
      text: 'I acknowledge that I have read the applicant privacy notice and understand how my information will be handled.',
    },
  ];
export function ApplicationDeclarations() {
  const { submission: s } = useApplicationFlow();
  return (
    <fieldset
      className="review-declarations"
      disabled={s.frozen}
      aria-describedby="declaration-status"
    >
      <legend className="ap-review-section__title">Before you submit.</legend>
      <p id="declaration-status" className="ap-hint">
        Proposed wording for review. The applicant privacy notice has not been
        approved. These acknowledgements can be tested in the development
        simulation only.
      </p>
      <a
        className="text-link"
        href="/privacy"
        target="_blank"
        rel="noopener noreferrer"
      >
        Read the privacy notice status (opens a new tab) ↗
      </a>
      {declarations.map((d) => {
        const error =
          s.state.status === 'validation-error'
            ? s.state.issues.find((i) => i.field === `declarations.${d.key}`)
            : undefined;
        return (
          <div key={d.key} className="review-declaration">
            <label htmlFor={`declaration-${d.key}`}>
              <input
                id={`declaration-${d.key}`}
                type="checkbox"
                checked={s.declarations[d.key]}
                disabled={!import.meta.env.DEV || !s.demoEnabled}
                onChange={(event) =>
                  s.setDeclarations({
                    ...s.declarations,
                    [d.key]: event.target.checked,
                  })
                }
                aria-invalid={Boolean(error)}
                aria-describedby={
                  error ? `declaration-${d.key}-error` : undefined
                }
              />
              <span>
                <strong>{d.title}</strong>
                <span>{d.text}</span>
              </span>
            </label>
            {error && (
              <p className="field-error" id={`declaration-${d.key}-error`}>
                {error.message}
              </p>
            )}
          </div>
        );
      })}
    </fieldset>
  );
}
