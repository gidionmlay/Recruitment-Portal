import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionConfig } from 'motion/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { mockOpportunities } from '../mocks/opportunities';
import type { Opportunity, RecruitmentService } from '../types/recruitment';
import { OpportunityDetailsPage } from './OpportunityDetailsPage';

function makeService(overrides: Partial<RecruitmentService> = {}): RecruitmentService {
  return {
    async listOpportunities() {
      return structuredClone(mockOpportunities);
    },
    async getOpportunity(slug: string) {
      return structuredClone(mockOpportunities.find(item => item.slug === slug));
    },
    async getAvailability() {
      return { source: 'mock', status: 'preview-only', message: 'Preview' };
    },
    async submitApplication() {
      return { kind: 'simulated', reference: 'DEMO-NOT-SUBMITTED', message: 'Simulated' };
    },
    ...overrides,
  };
}

function renderAtRoute(initialEntry: string, service?: RecruitmentService) {
  return render(
    <MotionConfig reducedMotion="always">
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route
            path="/opportunities/:slug"
            element={<OpportunityDetailsPage service={service} />}
          />
        </Routes>
      </MemoryRouter>
    </MotionConfig>,
  );
}

describe('OpportunityDetailsPage dynamic states', () => {
  it('renders not-found feedback for unknown slugs without substituting another role', () => {
    renderAtRoute('/opportunities/software-engineering');
    expect(
      screen.getByRole('heading', { name: /We could not find that volunteer role/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore open opportunities/i })).toHaveAttribute(
      'href',
      '/opportunities',
    );
  });

  it('suppresses role-specific application actions when an opportunity is closed', async () => {
    const closedFinance: Opportunity = {
      ...mockOpportunities[1]!,
      availabilityStatus: 'closed',
    };
    const service = makeService({
      async getOpportunity() {
        return closedFinance;
      },
      async listOpportunities() {
        return mockOpportunities.map(item =>
          item.slug === closedFinance.slug ? closedFinance : item,
        );
      },
    });

    renderAtRoute('/opportunities/finance-research', service);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'Finance & Research Volunteer' }),
      ).toBeInTheDocument();
    });

    expect(screen.getByText('Applications closed')).toBeInTheDocument();
    expect(screen.getByText('Applications closed for this role')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Apply for this role/i })).toBeNull();
  });

  it('renders dedicated unavailable feedback and excludes unavailable roles from open listings', async () => {
    const unavailableDesigner: Opportunity = {
      ...mockOpportunities[2]!,
      availabilityStatus: 'unavailable',
    };
    const service = makeService({
      async getOpportunity() {
        return unavailableDesigner;
      },
      async listOpportunities() {
        return mockOpportunities.map(item =>
          item.slug === unavailableDesigner.slug ? unavailableDesigner : item,
        );
      },
    });

    renderAtRoute('/opportunities/graphics-designer', service);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          name: /This volunteer opportunity is currently unavailable/i,
        }),
      ).toBeInTheDocument();
    });

    expect(screen.queryByRole('link', { name: /Apply for this role/i })).toBeNull();
    // Other 4 open roles appear as related options
    expect(screen.getByRole('heading', { name: 'Videographer' })).toBeInTheDocument();
  });

  it('handles loading and data retrieval error states with retry recovery', async () => {
    const user = userEvent.setup();
    let shouldFail = true;
    const getOpportunitySpy = vi.fn(async (slug: string) => {
      if (shouldFail) {
        throw new Error('Network failure');
      }
      return mockOpportunities.find(item => item.slug === slug);
    });

    const service = makeService({ getOpportunity: getOpportunitySpy });
    renderAtRoute('/opportunities/videographer', service);

    expect(screen.getByText(/Loading volunteer opportunity details/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          name: /Something interrupted loading this opportunity/i,
        }),
      ).toBeInTheDocument();
    });

    shouldFail = false;
    await user.click(screen.getByRole('button', { name: 'Try again' }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Videographer' })).toBeInTheDocument();
    });
  });
});
