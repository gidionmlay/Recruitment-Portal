import { Link } from 'react-router';
import { Alert } from '../components/ui/Feedback';

export function PrivacyPage() {
  return (
    <div className="placeholder-page page-width">
      <p className="eyebrow">[Placeholder] Draft for review · not legal text</p>
      <h1 className="font-display text-heading mt-5">
        Privacy, in plain language.
      </h1>
      <p className="placeholder-lead">
        This preview keeps form responses in memory only. Refreshing the page
        clears them. Nothing is sent to a server.
      </p>
      <Alert tone="warning" title="Draft privacy notice">
        [Placeholder] A complete privacy notice and consent wording require
        organizational and legal review before recruitment use.
      </Alert>
      <Link to="/" className="text-link mt-8 inline-block">
        ← Return to home
      </Link>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="placeholder-page page-width">
      <p className="eyebrow">[Placeholder] 404</p>
      <h1 className="font-display text-heading mt-5">This page is not here.</h1>
      <Link className="button button--primary mt-8" to="/">
        Return to home
      </Link>
    </div>
  );
}
