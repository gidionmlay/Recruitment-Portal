export const serviceConfig = {
  mode: 'mock-only' as const,
  proposedApiBaseUrl: import.meta.env.VITE_API_BASE_URL || undefined,
};
// Intentionally no production HTTP adapter. A configured URL does not enable submissions.
