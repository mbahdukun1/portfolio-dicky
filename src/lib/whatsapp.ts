import { profile } from '@/data/profile';

const DEFAULT_MESSAGE = 'Hi Dicky, I saw your portfolio and would like to discuss a project.';

export function whatsappHref(message: string = DEFAULT_MESSAGE): string | undefined {
  if (!profile.whatsapp) return undefined;
  return `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}`;
}
