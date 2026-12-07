const steps = [
  [
    'Application review',
    'The team considers your interests, experience and motivation.',
  ],
  ['Interview', 'Shortlisted applicants are invited to a conversation.'],
  [
    'Practical assessment',
    'A role-specific task offers space to show your approach.',
  ],
  [
    'Selection and onboarding',
    'Selected applicants are welcomed into the community.',
  ],
];
export function RecruitmentNextSteps() {
  return (
    <section className="recruitment-next" aria-labelledby="next-heading">
      <p className="ap-eyebrow">The recruitment process</p>
      <h2 id="next-heading">What happens next.</h2>
      <p>
        During live recruitment, shortlisted applicants will be contacted using
        the information in their application.
      </p>
      <ol>
        {steps.map(([title, description], index) => (
          <li key={title}>
            <span aria-hidden="true">0{index + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="ap-hint">
        This describes the process, not live application tracking. Receipt of an
        application does not mean selection.
      </p>
    </section>
  );
}
