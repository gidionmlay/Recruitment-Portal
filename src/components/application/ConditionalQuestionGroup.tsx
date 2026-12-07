import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

interface ConditionalQuestionGroupProps {
  groupKey: string;
  children: ReactNode;
}

export function ConditionalQuestionGroup({
  groupKey,
  children,
}: ConditionalQuestionGroupProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className="ap-form">{children}</div>;
  }

  return (
    <motion.div
      key={groupKey}
      className="ap-form"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

