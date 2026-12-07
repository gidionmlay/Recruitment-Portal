import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { PublicLayout } from './layouts/PublicLayout';
import { HomePage } from './pages/HomePage';
import { LegacyApplicationProvider } from './state/ApplicationProvider';

const ApplicationLayout = lazy(() =>
  import('./layouts/ApplicationLayout').then((mod) => ({
    default: mod.ApplicationLayout,
  })),
);
const DesignSystemPage = import.meta.env.DEV
  ? lazy(() =>
      import('./pages/DesignSystemPage').then((mod) => ({
        default: mod.DesignSystemPage,
      })),
    )
  : null;
const OpportunitiesPage = lazy(() =>
  import('./pages/OpportunitiesPage').then((mod) => ({
    default: mod.OpportunitiesPage,
  })),
);
const OpportunityDetailsPage = lazy(() =>
  import('./pages/OpportunityDetailsPage').then((mod) => ({
    default: mod.OpportunityDetailsPage,
  })),
);
const ApplicationPage = lazy(() =>
  import('./pages/ApplicationPage').then((mod) => ({
    default: mod.ApplicationPage,
  })),
);
const ApplicationReviewPage = lazy(() =>
  import('./pages/ApplicationReviewPage').then((mod) => ({
    default: mod.ApplicationReviewPage,
  })),
);
const PrivacyPage = lazy(() =>
  import('./pages/PlaceholderPage').then((mod) => ({
    default: mod.PrivacyPage,
  })),
);
const SuccessPage = lazy(() =>
  import('./pages/ConfirmationPage').then((mod) => ({
    default: mod.ConfirmationPage,
  })),
);
const NotFoundPage = lazy(() =>
  import('./pages/PlaceholderPage').then((mod) => ({
    default: mod.NotFoundPage,
  })),
);

export default function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="page-width placeholder-page" aria-busy="true" />
        }
      >
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            {DesignSystemPage && (
              <Route
                path="design-system"
                element={
                  <LegacyApplicationProvider>
                    <DesignSystemPage />
                  </LegacyApplicationProvider>
                }
              />
            )}
            <Route path="opportunities" element={<OpportunitiesPage />} />
            <Route
              path="opportunities/:slug"
              element={<OpportunityDetailsPage />}
            />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route element={<ApplicationLayout />}>
            <Route path="apply" element={<ApplicationPage />} />
            <Route path="apply/review" element={<ApplicationReviewPage />} />
            <Route path="application/success" element={<SuccessPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
