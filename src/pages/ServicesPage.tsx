import { Container } from '@/components/layout/Container';
import { PageIntro } from '@/components/layout/PageIntro';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/components/ui/Link';
import { profile } from '@/data/profile';
import { faqs, processSteps, services } from '@/data/services';
import { revealDelay } from '@/lib/style';
import type { Service } from '@/types/portfolio';

import styles from './ServicesPage.module.css';

const INQUIRY_SUBJECT = 'Project inquiry';
const INQUIRY_BODY = [
  'Hi Dicky,',
  '',
  'What I want to build:',
  'Who will use it:',
  'Ideal timeline:',
  'Budget range:',
].join('\n');

const inquiryHref = `mailto:${profile.email}?subject=${encodeURIComponent(INQUIRY_SUBJECT)}&body=${encodeURIComponent(INQUIRY_BODY)}`;

const WHATSAPP_MESSAGE = 'Hi Dicky, I saw your portfolio and would like to discuss a project.';

const whatsappHref = profile.whatsapp
  ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  : undefined;

const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Card className={styles.service} revealDelay={index * 70}>
      <div className={styles.serviceHead}>
        <span className={styles.serviceIcon}>
          <Icon name={service.icon} size={20} />
        </span>
        <p className={styles.timeline}>{service.timeline}</p>
      </div>

      <h3 className={styles.serviceTitle}>{service.title}</h3>
      <p className={styles.serviceSummary}>{service.summary}</p>

      <ul className={styles.includes}>
        {service.includes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className={styles.serviceFoot}>
        <p className={styles.price}>
          <span className={styles.priceLabel}>Starting from</span>
          <span className={styles.priceValue}>{rupiah.format(service.startingPrice)}</span>
        </p>

        <div className={styles.stack}>
          {service.stack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        {service.proof ? (
          <Link to={service.proof.to} className={styles.proof}>
            {service.proof.label}
            <Icon name="arrow-up-right" size={13} />
          </Link>
        ) : null}
      </div>
    </Card>
  );
}

export function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Freelance"
        title="Need a system built? I take on a few projects at a time."
        lede="Web apps, mobile apps, and the integrations between them — built by the same engineer who has shipped warehouse, ERP, and tax systems for companies across Indonesia."
        meta={[
          { label: 'Languages', value: 'ID · EN' },
          { label: 'Reply within', value: '24 hours' },
          { label: 'Based in', value: 'Jakarta, WIB' },
        ]}
      >
        <div className={styles.introActions}>
          <Button href={inquiryHref} trailing={<Icon name="arrow-up-right" size={16} />}>
            Start a project
          </Button>
          {whatsappHref ? (
            <Button href={whatsappHref} external variant="secondary">
              Chat on WhatsApp
            </Button>
          ) : null}
          <Button to="/projects" variant={whatsappHref ? 'ghost' : 'secondary'}>
            See past work
          </Button>
        </div>
      </PageIntro>

      <section className={styles.body} aria-label="Freelance services">
        <Container>
          <header className={styles.blockHead} data-reveal="">
            <p className={styles.eyebrow}>
              <span className={styles.rule} aria-hidden="true" />
              What I can build
            </p>
            <h2 className={styles.blockTitle}>Four kinds of work, one engineer end to end</h2>
          </header>

          <div className={styles.services}>
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          <div className={styles.block}>
            <header className={styles.blockHead} data-reveal="">
              <p className={styles.eyebrow}>
                <span className={styles.rule} aria-hidden="true" />
                How it works
              </p>
              <h2 className={styles.blockTitle}>No surprises from the first call to launch</h2>
            </header>

            <ol className={styles.process}>
              {processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className={styles.step}
                  data-reveal=""
                  style={revealDelay(index * 70)}
                >
                  <span className={styles.stepNumber}>{String(index + 1).padStart(2, '0')}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.block}>
            <header className={styles.blockHead} data-reveal="">
              <p className={styles.eyebrow}>
                <span className={styles.rule} aria-hidden="true" />
                Questions
              </p>
              <h2 className={styles.blockTitle}>The things clients usually ask first</h2>
            </header>

            <div className={styles.faqs}>
              {faqs.map((faq) => (
                <details key={faq.question} className={styles.faq} data-reveal="">
                  <summary className={styles.faqQuestion}>
                    <span>{faq.question}</span>
                    <Icon name="chevron-down" size={16} className={styles.faqIcon} />
                  </summary>
                  <p className={styles.faqAnswer}>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className={styles.cta} data-reveal="">
            <div>
              <h2 className={styles.ctaTitle}>Tell me what you are building</h2>
              <p className={styles.ctaText}>
                A few sentences is enough: the problem, who uses it, and when you need it. I will
                reply with questions or a rough estimate within a day.
                {whatsappHref ? ' Prefer chatting? WhatsApp works too.' : null}
              </p>
            </div>

            <div className={styles.ctaActions}>
              <Button href={inquiryHref} trailing={<Icon name="arrow-up-right" size={16} />}>
                Email a project brief
              </Button>
              {whatsappHref ? (
                <Button href={whatsappHref} external variant="secondary">
                  Chat on WhatsApp
                </Button>
              ) : null}
              <Button to="/#contact" variant="ghost">
                Other ways to reach me
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
