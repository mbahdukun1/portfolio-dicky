import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { RisingText } from '@/components/ui/RisingText';
import { profile } from '@/data/profile';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { whatsappHref } from '@/lib/whatsapp';

import styles from './Contact.module.css';

export function Contact() {
  const { copied, copy } = useCopyToClipboard();
  const whatsapp = whatsappHref();

  return (
    <section id="contact" className={styles.section}>
      <Container className={styles.layout}>
        <div className={styles.portrait} data-reveal="image">
          <img src={profile.avatar} alt={profile.avatarAlt} loading="lazy" decoding="async" />
        </div>

        <div className={styles.invite} data-reveal="">
          <RisingText text="Tell me what you are building." />
          <p>Open to full-stack roles, system architecture work, and freelance projects.</p>

          <div className={styles.actions}>
            <Button href={`mailto:${profile.email}`}>Send an email</Button>
            {whatsapp ? (
              <Button href={whatsapp} external variant="link">
                Chat on WhatsApp
              </Button>
            ) : null}
          </div>

          <div className={styles.links}>
            {profile.socials
              .filter((social) => social.icon !== 'mail')
              .map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer noopener">
                  {social.label}
                </a>
              ))}
            <a href={profile.resume} target="_blank" rel="noreferrer noopener">
              Download CV
            </a>
            <button type="button" onClick={() => void copy(profile.email)}>
              {copied ? 'Email copied' : 'Copy email'}
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
