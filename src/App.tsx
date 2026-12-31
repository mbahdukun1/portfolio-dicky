import { lazy, Suspense, useEffect, type ReactNode } from 'react';

import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { absoluteUrl } from '@/data/site';
import { findWork } from '@/data/work';
import { useReveal } from '@/hooks/useReveal';
import { useRouter } from '@/hooks/useRouter';
import { HomePage } from '@/pages/HomePage';

import styles from './App.module.css';

const loadCaseStudyPage = () => import('@/pages/CaseStudyPage');
const loadExperiencePage = () => import('@/pages/ExperiencePage');
const loadProjectsPage = () => import('@/pages/ProjectsPage');
const loadServicesPage = () => import('@/pages/ServicesPage');
const loadNotFoundPage = () => import('@/pages/NotFoundPage');

const CaseStudyPage = lazy(() =>
  loadCaseStudyPage().then((module) => ({ default: module.CaseStudyPage })),
);
const ExperiencePage = lazy(() =>
  loadExperiencePage().then((module) => ({ default: module.ExperiencePage })),
);
const ProjectsPage = lazy(() =>
  loadProjectsPage().then((module) => ({ default: module.ProjectsPage })),
);
const ServicesPage = lazy(() =>
  loadServicesPage().then((module) => ({ default: module.ServicesPage })),
);
const NotFoundPage = lazy(() =>
  loadNotFoundPage().then((module) => ({ default: module.NotFoundPage })),
);

function preloadPages() {
  void loadProjectsPage();
  void loadCaseStudyPage();
  void loadExperiencePage();
  void loadServicesPage();
}

const HOME_TITLE = 'Dicky Maulana — Software Engineer & Full Stack Developer';

const PAGE_TITLES: Record<string, string> = {
  '/projects': 'Projects — Dicky Maulana',
  '/experience': 'The journey — Dicky Maulana',
  '/services': 'Freelance services — Dicky Maulana',
};

function projectFor(path: string) {
  return path.startsWith('/projects/') ? findWork(path.slice('/projects/'.length)) : undefined;
}

function renderPage(path: string): ReactNode {
  if (path === '/') return <HomePage />;
  if (path === '/projects') return <ProjectsPage />;
  if (path === '/experience') return <ExperiencePage />;
  if (path === '/services') return <ServicesPage />;

  const project = projectFor(path);
  if (project) return <CaseStudyPage key={project.id} slug={project.id} />;

  return <NotFoundPage />;
}

function titleFor(path: string): string {
  const project = projectFor(path);
  if (project) return `${project.title} — Dicky Maulana`;
  return PAGE_TITLES[path] ?? HOME_TITLE;
}

export default function App() {
  const { path } = useRouter();

  useReveal(path);

  useEffect(() => {
    if (typeof window.requestIdleCallback === 'function') {
      const handle = window.requestIdleCallback(preloadPages, { timeout: 4000 });
      return () => window.cancelIdleCallback(handle);
    }

    const timer = window.setTimeout(preloadPages, 2500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.title = titleFor(path);

    const url = absoluteUrl(path);
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');

    if (canonical) canonical.href = url;
    if (ogUrl) ogUrl.content = url;
  }, [path]);

  return (
    <>
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Suspense fallback={null}>{renderPage(path)}</Suspense>
      </main>

      <Footer light={path === '/'} />
    </>
  );
}
