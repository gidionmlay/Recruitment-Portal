import { useState, type ReactNode } from 'react';
import type { ApplicationDraft } from '../types/recruitment';
import { ApplicationContext } from './application-context';

export function LegacyApplicationProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<ApplicationDraft>({});
  return (
    <ApplicationContext.Provider
      value={{
        draft,
        updateDraft: patch => setDraft(previous => ({ ...previous, ...patch })),
        clearDraft: () => setDraft({}),
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}
