import { useCallback, useEffect, useMemo, useState } from 'react';
import { allCases } from './cases';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { ContactStrip } from './components/ContactStrip';
import { Cursor } from './components/Cursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Lines } from './components/Lines';
import { NextButton } from './components/NextButton';
import { ProjectPage } from './components/ProjectPage';
import { Work } from './components/Work';
import { useNavigation } from './hooks/useNavigation';
import { caseAddress, usePages } from './hooks/usePages';
import { linesOf, mainStops, projectStops, sectionOf } from './navigation';
import { SiteConfig, siteConfig, showCommunityLine, visibleCases } from './siteConfig';
import './styles/tokens.scss';
import './styles/page.scss';
import './styles/project.scss';
import './styles/navigation.scss';
import './styles/contact-strip.scss';
import './styles/motion.scss';

const siteTitle = document.title;

const App: React.FC<{ config?: SiteConfig }> = ({ config = siteConfig }) => {
  const cases = useMemo(() => visibleCases(allCases, config), [config]);
  const communityLine = showCommunityLine(config);
  const { codingProjects } = config.sections;
  const hasWork = cases.length > 0 || communityLine || codingProjects;

  const { page, screen, open, leaveTo } = usePages(cases);
  const [firstPage] = useState(page);
  const { project, section, step } = page;
  const nextCase = project ? cases[cases.indexOf(project) + 1] : undefined;

  const stops = useMemo(
    () => (project ? projectStops(project, !!nextCase) : mainStops(cases, hasWork)),
    [cases, hasWork, project, nextCase],
  );
  const { line, next, isOpen, isHidden, ring, go } = useNavigation(stops, !!project, section);

  // The contact line closes with the page it was opened on.
  const [writingOn, setWritingOn] = useState<number | null>(null);
  const write = useCallback((isWriting: boolean) => setWritingOn(isWriting ? step : null), [step]);

  useEffect(() => { document.title = project ? `${project.title} | Olha Balahush` : siteTitle; }, [project]);

  return (
    <>
      <Header
        hasWork={hasWork}
        current={project ? 'work' : sectionOf(stops, line).id}
        onGo={project ? leaveTo : go}
      />
      <div ref={screen}>
        {/* The main page stays, so it is exactly as people left it when they come back. */}
        <main id="top" hidden={!!project}>
          <Hero hasWork={hasWork} isStill={page !== firstPage} onGo={go} />
          {hasWork && (
            <Work cases={cases} communityLine={communityLine} codingProjects={codingProjects} onOpen={open} />
          )}
          <About />
          <Contact />
        </main>
        {project && (
          <ProjectPage key={step} study={project} next={nextCase} onOpen={open} onWrite={() => write(true)} />
        )}
      </div>
      <Lines
        key={`lines-${step}`}
        stops={linesOf(stops)}
        current={line}
        href={id => (project ? caseAddress(project) : `#${id}`)}
        onGo={go}
        isFirst={page === firstPage}
      />
      <ContactStrip isOpen={writingOn === step} onChange={write} isProject={!!project}>
        <NextButton
          next={next}
          isOpen={isOpen}
          isHidden={isHidden}
          ring={ring}
          onClick={() => go(next?.id ?? stops[0].id)}
        />
      </ContactStrip>
      <Cursor />
    </>
  );
};

export default App;
