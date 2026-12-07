import { Outlet, useLocation } from 'react-router';
import { ApplicationHeader } from '../components/application/ApplicationHeader';
import { applicationCopy } from '../features/application/application.config';
import { ApplicationProvider } from '../features/application/ApplicationProvider';

export function ApplicationLayout() {
  const location = useLocation();
  const review = location.pathname !== '/apply';
  return (
    <ApplicationProvider>
      <div className="ap-shell">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <ApplicationHeader />
        <main
          id="main-content"
          className={`ap-main${review ? ' ap-main--review' : ''}`}
        >
          <Outlet />
        </main>
        <footer className="ap-footer">{applicationCopy.memoryFooter}</footer>
      </div>
    </ApplicationProvider>
  );
}
