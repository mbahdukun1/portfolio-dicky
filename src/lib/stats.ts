import { experiences } from '@/data/experiences';
import { publishedWork } from '@/data/work';
import { yearsSince } from '@/lib/date';

const CAREER_START = '2021-10';

const systemsHandled = experiences.reduce((total, item) => total + (item.systems ?? 0), 0);
const systemsFloor = Math.floor(systemsHandled / 5) * 5;

export const stats: { value: string; label: string }[] = [
  { value: '~40', label: 'warehouse sites on one platform' },
  { value: '9,500', label: 'master records held on the handheld' },
  { value: '9', label: 'steps in every fleet repair' },
  { value: `${yearsSince(CAREER_START)}+`, label: 'years in tech' },
  { value: `${systemsFloor}+`, label: 'systems handled' },
  { value: String(publishedWork.length), label: 'projects in this portfolio' },
];
