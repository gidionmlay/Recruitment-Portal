import { createContext, useContext } from 'react';
import type { ApplicationDraft } from '../types/recruitment';

export interface ApplicationContextValue {
  draft: ApplicationDraft;
  updateDraft: (patch: ApplicationDraft) => void;
  clearDraft: () => void;
}
export const ApplicationContext = createContext<ApplicationContextValue | null>(null);
export function useApplicationDraft() {
  const value = useContext(ApplicationContext);
  if (!value) throw new Error('ApplicationProvider is required.');
  return value;
}
