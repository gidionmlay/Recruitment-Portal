import { forwardRef } from 'react';

interface ApplicationStepHeadingProps {
  eyebrow: string;
  heading: string;
  description?: string;
}

export const ApplicationStepHeading = forwardRef<HTMLHeadingElement, ApplicationStepHeadingProps>(
  function ApplicationStepHeading({ eyebrow, heading, description }, ref) {
    return (
      <header className="ap-step-header">
        <p className="ap-eyebrow">{eyebrow}</p>
        <h1 ref={ref} tabIndex={-1} className="ap-heading">
          {heading}
        </h1>
        {description && <p className="ap-description">{description}</p>}
      </header>
    );
  },
);

