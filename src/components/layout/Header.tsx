import { useCallback, useEffect, useMemo, useState } from 'react';

import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/components/ui/Link';
import { navigation, PAGE_FOR_SECTION, pageLinks } from '@/data/navigation';
import { profile } from '@/data/profile';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { useRouter } from '@/hooks/useRouter';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { cn } from '@/lib/cn';

import styles from './Header.module.css';

const SPY_OFFSET = 320;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { path } = useRouter();

  const sectionIds = useMemo(() => ['home', ...navigation.map((item) => item.id)], []);
  const scrolledSection = useScrollSpy(sectionIds, SPY_OFFSET);
  const activeId = path === '/' ? scrolledSection : (PAGE_FOR_SECTION[path] ?? '');

  useLockBodyScroll(menuOpen);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const sections = navigation.filter((item) => item.id !== 'contact');
  const shortRole = profile.headline.split('·').pop()?.trim();

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link
          to="/#home"
          className={styles.brand}
          onClick={closeMenu}
          ariaLabel={`${profile.name}, home`}
        >
          <strong>{profile.name}</strong>
          <small>{shortRole}</small>
        </Link>

        <nav className={styles.nav} aria-label="Section navigation">
          <ul>
            {sections.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/#${item.id}`}
                  className={cn(styles.navLink, activeId === item.id && styles.navActive)}
                  ariaCurrent={activeId === item.id ? 'true' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Button to="/#contact" size="sm">
            Contact
          </Button>

          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </Container>

      <div id="mobile-menu" className={styles.mobileMenu} hidden={!menuOpen}>
        <Container>
          <ul>
            {navigation.map((item) => (
              <li key={item.id}>
                <Link to={`/#${item.id}`} className={styles.mobileLink} onClick={closeMenu}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className={styles.mobilePages}>
            {pageLinks.map((page) => (
              <li key={page.to}>
                <Link to={page.to} className={styles.mobilePage} onClick={closeMenu}>
                  {page.label}
                  <span>{page.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </header>
  );
}
