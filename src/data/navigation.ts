import type { NavItem, SectionId } from '@/types/portfolio';

export const navigation: NavItem[] = [
  { id: 'work', label: 'Work' },
  { id: 'cases', label: 'Case studies' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export interface PageLink {
  to: string;
  label: string;
  description: string;
}

export const pageLinks: PageLink[] = [
  {
    to: '/projects',
    label: 'All projects',
    description: 'The full archive, filterable by technology',
  },
  {
    to: '/experience',
    label: 'The journey',
    description: 'Every role in order, written out long-form',
  },
  {
    to: '/services',
    label: 'Hire me',
    description: 'Freelance services, process, and how to start',
  },
];

export const PAGE_FOR_SECTION: Record<string, SectionId> = {
  '/projects': 'projects',
  '/experience': 'experience',
  '/services': 'services',
};
