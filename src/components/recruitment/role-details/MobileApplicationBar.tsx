import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router';
import { buildRoleApplicationHref } from '../../../mocks/opportunities';
import type { Opportunity } from '../../../types/recruitment';

interface MobileApplicationBarProps {
  role: Opportunity;
  isVisible: boolean;
}

export function MobileApplicationBar({ role, isVisible }: MobileApplicationBarProps) {
  const prefersReducedMotion = useReducedMotion();
  const applyHref = buildRoleApplicationHref(role);

  return (
    <AnimatePresence>
      {isVisible && applyHref && (
        <motion.div
          role="region"
          aria-label="Quick role application"
          className="rd-mobile-bar rd-mobile-bar--visible"
          initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%', opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="rd-mobile-bar__inner">
            <div className="rd-mobile-bar__info">
              <p className="rd-mobile-bar__title">{role.title}</p>
              <p className="rd-mobile-bar__meta">
                {role.arrangement} · {role.compensation}
              </p>
            </div>

            <Link to={applyHref} className="rd-mobile-bar__cta">
              <span>Apply for this role</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

