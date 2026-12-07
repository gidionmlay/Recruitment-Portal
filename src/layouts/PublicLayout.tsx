import { Outlet } from 'react-router';
import { Footer } from '../components/shared/Footer';
import { Navbar } from '../components/shared/Navbar';

export function PublicLayout() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
