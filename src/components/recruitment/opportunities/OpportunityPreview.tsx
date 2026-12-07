import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Opportunity } from '../../../types/recruitment';

interface OpportunityPreviewProps {
  role: Opportunity;
  isExpanded: boolean;
  previewId: string;
  labelledById: string;
}

export function OpportunityPreview({
  role,
  isExpanded,
  previewId,
  labelledById,
}: OpportunityPreviewProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {isExpanded && (
        <motion.div
          id={previewId}
          role="region"
          aria-labelledby={labelledById}
          className="op-preview-wrap"
          initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="op-preview">
            <div>
              <h4 className="op-preview__heading">Contribution areas</h4>
              <ul className="op-preview__list">
                {role.contributionAreas.map(area => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="op-preview__heading">Relevant skills</h4>
              <ul className="op-preview__list">
                {role.relevantSkills.map(skill => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="op-preview__heading">What to expect</h4>
              <p className="op-preview__copy">{role.whatToExpect}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

