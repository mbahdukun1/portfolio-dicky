import { useRef, useState, type ReactNode } from 'react';

import { Story, StoryHead } from '@/components/sections/Story';
import { Button } from '@/components/ui/Button';
import { Laptop, Phone } from '@/components/ui/Device';
import { faqs, processSteps, services } from '@/data/services';
import { PHONE, useMediaQuery } from '@/hooks/useMediaQuery';
import { useVisible } from '@/hooks/useVisible';
import { cn } from '@/lib/cn';
import { rupiah } from '@/lib/format';
import { prefersReducedMotion } from '@/lib/motion';

import styles from './Services.module.css';

const PREVIEWS: Record<string, ReactNode> = {
  'business-systems': <Laptop src="/projects/wms/inventory-list.webp" alt="WMS inventory list" />,
  'mobile-apps': (
    <div className={styles.phones}>
      <Phone src="/projects/wms-mobile/dashboard.webp" alt="WMS Mobile dashboard" />
      <Phone src="/projects/wo/dashboard-open.webp" alt="Work Order dashboard" />
    </div>
  ),
  integrations: (
    <Laptop src="/projects/ukt-payment/webhook-logs.webp" alt="UKT Payment webhook log" />
  ),
  websites: (
    <Laptop src="/projects/tanah-penida/home.webp" alt="Tanah Penida website" ratio={1.7} />
  ),
};

export function Services() {
  const viewer = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(prefersReducedMotion);
  const visible = useVisible(viewer, 0.3);
  const isPhone = useMediaQuery(PHONE);
  const playing = !touched && !isPhone;

  return (
    <Story id="services" className={styles.section}>
      <StoryHead title="Work with me." />

      <div ref={viewer} className={cn(styles.viewer, visible && styles.running)} data-exit="stage">
        <div className={styles.options}>
          {services.map((service, index) => {
            const isOpen = index === active;

            return (
              <div key={service.id} className={cn(styles.option, isOpen && styles.open)}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    setTouched(true);
                    setActive(index);
                  }}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle className={styles.ring} cx="12" cy="12" r="10.5" />
                    {isOpen && playing ? (
                      <circle
                        className={styles.progress}
                        cx="12"
                        cy="12"
                        r="10.5"
                        pathLength="1"
                        onAnimationEnd={() => setActive((active + 1) % services.length)}
                      />
                    ) : null}
                    <path d="M7 12h10" />
                    <path className={styles.upright} d="M12 7v10" />
                  </svg>
                  {service.title}
                </button>

                <div className={styles.body}>
                  <div>
                    <p>{service.brief}</p>
                    <small>
                      {service.timeline}
                      <br />
                      From {rupiah(service.startingPrice)}
                    </small>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.stage}>
          {services.map((service, index) => (
            <div
              key={service.id}
              className={cn(index === active && styles.shown, index < active && styles.past)}
            >
              {PREVIEWS[service.id]}
            </div>
          ))}
        </div>
      </div>

      <ol className={styles.process} data-reveal="stagger">
        {processSteps.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>

      <div className={styles.faq}>
        <div data-reveal="">
          <h3>Questions people ask first.</h3>
          <Button to="/services" variant="link">
            See all services
          </Button>
        </div>
        <div data-reveal="stagger">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Story>
  );
}
