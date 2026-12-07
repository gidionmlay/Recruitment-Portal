import { describe, expect, it } from 'vitest';
import {
  buildRoleApplicationHref,
  filterOpportunities,
  isApprovedOpportunitySlug,
  isOpportunityAcceptingApplications,
  mockOpportunities,
  parseOpportunityFilter,
} from './opportunities';

describe('opportunity discovery data, slugs, and application routing contract', () => {
  it('defines the five approved volunteer roles with exact Phase 3 slugs and complete detail fields', () => {
    expect(mockOpportunities).toHaveLength(5);
    expect(mockOpportunities.map(role => role.slug)).toEqual([
      'marketing-community-engagement',
      'finance-research',
      'graphics-designer',
      'content-creator',
      'videographer',
    ]);

    for (const role of mockOpportunities) {
      expect(role.purpose.length).toBeGreaterThan(10);
      expect(role.overview.length).toBeGreaterThanOrEqual(2);
      expect(role.responsibilities).toHaveLength(6);
      expect(role.relevantSkills.length).toBeGreaterThanOrEqual(5);
      expect(role.preferredBackgrounds.length).toBeGreaterThanOrEqual(4);
      expect(role.expectedContributions).toHaveLength(4);
      expect(role.learningOutcomes.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('validates approved slugs and blocks unapproved or closed role application hrefs', () => {
    expect(isApprovedOpportunitySlug('finance-research')).toBe(true);
    expect(isApprovedOpportunitySlug('marketing-community')).toBe(false);
    expect(isApprovedOpportunitySlug('software-developer')).toBe(false);

    expect(
      buildRoleApplicationHref({ slug: 'finance-research', availabilityStatus: 'open' }),
    ).toBe('/apply?role=finance-research');
    expect(
      buildRoleApplicationHref({ slug: 'finance-research', availabilityStatus: 'closed' }),
    ).toBeNull();
    expect(
      buildRoleApplicationHref({ slug: 'finance-research', availabilityStatus: 'unavailable' }),
    ).toBeNull();
    expect(
      isOpportunityAcceptingApplications({
        slug: 'unknown-slug',
        availabilityStatus: 'open',
      }),
    ).toBe(false);
  });

  it('falls back safely to all for missing or invalid category query parameters', () => {
    expect(parseOpportunityFilter(null)).toBe('all');
    expect(parseOpportunityFilter('')).toBe('all');
    expect(parseOpportunityFilter('software-engineering')).toBe('all');
    expect(parseOpportunityFilter('creative-media')).toBe('creative-media');
  });

  it('filters roles accurately across all approved discovery categories', () => {
    expect(filterOpportunities(mockOpportunities, 'all')).toHaveLength(5);
    expect(
      filterOpportunities(mockOpportunities, 'marketing').map(role => role.title),
    ).toEqual(['Marketing & Community Engagement Volunteer']);
    expect(
      filterOpportunities(mockOpportunities, 'finance-research').map(role => role.title),
    ).toEqual(['Finance & Research Volunteer']);
    expect(
      filterOpportunities(mockOpportunities, 'creative-media').map(role => role.title),
    ).toEqual(['Graphics Designer', 'Content Creator', 'Videographer']);
  });
});
