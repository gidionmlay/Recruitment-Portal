import { Link } from 'react-router';
import { roleDetailsCopy } from '../../../data';

interface RoleBreadcrumbProps {
  currentLabel: string;
  backSearch?: string;
}

export function RoleBreadcrumb({ currentLabel, backSearch = '' }: RoleBreadcrumbProps) {
  const { breadcrumb } = roleDetailsCopy;

  return (
    <nav aria-label="Breadcrumb" className="op-breadcrumb">
      <ol className="op-breadcrumb__list">
        <li>
          <Link to="/" className="op-breadcrumb__link">
            {breadcrumb.homeLabel}
          </Link>
        </li>
        <li aria-hidden="true" className="op-breadcrumb__sep">
          /
        </li>
        <li>
          <Link
            to={{ pathname: '/opportunities', search: backSearch }}
            className="op-breadcrumb__link"
          >
            {breadcrumb.opportunitiesLabel}
          </Link>
        </li>
        <li aria-hidden="true" className="op-breadcrumb__sep">
          /
        </li>
        <li aria-current="page" className="op-breadcrumb__current">
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}

