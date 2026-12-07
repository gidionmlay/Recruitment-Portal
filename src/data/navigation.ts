import type { NavigationLinkItem } from '../types/recruitment';

export const primaryNavLinks: NavigationLinkItem[] = [
  { label: 'About the program', href: '/#about', kind: 'anchor' },
  { label: 'Opportunities', href: '/opportunities', kind: 'route' },
  { label: 'How it works', href: '/#process', kind: 'anchor' },
];

export const navCta = {
  label: 'Apply now',
  href: '/apply',
} as const;

export const footerNavLinks: NavigationLinkItem[] = [
  { label: 'About the program', href: '/#about', kind: 'anchor' },
  { label: 'Community pillars', href: '/#pillars', kind: 'anchor' },
  { label: 'How it works', href: '/#process', kind: 'anchor' },
  { label: 'Questions', href: '/#faq', kind: 'anchor' },
];

export const footerResourceLinks: NavigationLinkItem[] = [
  { label: 'All opportunities', href: '/opportunities', kind: 'route' },
  { label: 'Start an application', href: '/apply', kind: 'route' },
  { label: 'Privacy information (draft)', href: '/privacy', kind: 'route' },
];

