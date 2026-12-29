import { Figure } from '../components/Figure';
import { Steps } from '../components/Steps';
import { Todo } from '../components/Todo';
import { CaseStudy } from './types';

const img = (name: string) => process.env.PUBLIC_URL + name;

export const policy: CaseStudy = {
  id: 'policy',
  slug: 'policy',
  title: 'School policy management',
  shortTitle: 'School policy',
  description: "Students didn't know where they stood, and admins tracked it by hand. Now admins do less manual tracking, and fewer students have to ask.",
  problem: "Students didn't know where they stood, and admins tracked it by hand.",
  role: 'I led it from research to frontend, with engineers and the PM.',
  result: 'Less manual tracking and fewer student requests.',
  cover: {
    src: img('/images/covers/policy.webp'),
    alt: 'Student dashboard with a panel saying two warnings were received and why',
    width: 1200,
    height: 542,
  },
  sections: [
    {
      id: 'people',
      label: 'People',
      title: 'Students had questions, admins had the answers',
      body: (
        <p>
          Students needed to know how many warnings they had and whether their extra time still counted.
          Admins had to tell them, and to see who in a cohort needed support.
        </p>
      ),
    },
    {
      id: 'gap',
      label: 'Gap',
      title: 'The answers lived outside the product',
      body: (
        <>
          <p>
            We got it wrong first. A feature from a client's roadmap took almost three months to build:
            personal deadlines that moved each time a student missed one. Students said it didn't match what
            the school told them. Admins said it didn't show how a cohort was really doing.
          </p>
          <Figure
            src={img('/images/policy/pacing.webp')}
            alt="A table of students, most of them marked in yellow, with deadlines that moved by months"
            width={1216}
            height={616}
            caption="The feature that failed. It showed admins whose deadlines kept moving."
          />
          <p>
            So I went back to an older complaint and put together everything clients had told us about it.
            This was the real problem:
          </p>
          <blockquote>
            <p>
              As an admin, I need every student to know exactly where they stand. […] But that information
              only exists in a tracking system I maintain myself, outside the product. So I end up being the
              one students call when they're confused.
            </p>
          </blockquote>
        </>
      ),
    },
    {
      id: 'connection',
      label: 'Connection',
      title: 'Admins and students see the same facts',
      body: (
        <>
          <p>
            I ran a brainstorm that started from the problem, not from a ready solution. Then I designed the
            screens, tested them with clients and built the frontend.
          </p>
          <Steps>
            <Figure
              src={img('/images/policy/warnings-1.webp')}
              alt="A table of students with a column that shows one, two or three warnings"
              width={1022}
              height={549}
              caption="Admins see at a glance who has warnings."
            />
            <Figure
              src={img('/images/policy/warnings-2.webp')}
              alt="Two warnings with their reason, status and date, and a button to edit each"
              width={796}
              height={157}
              caption="They open one to see the reason and correct a mistake."
            />
            <Figure
              src={img('/images/policy/warnings-3.webp')}
              alt="A panel with a yellow flag: 2 warnings received, with the reason and date of each"
              width={748}
              height={302}
              caption="The student sees the same facts, with a flag."
            />
          </Steps>
          <h3>A flag instead of a warning sign</h3>
          <p>
            The first version showed students a warning sign every time they opened the platform. It worked in
            tests, but seeing it for weeks has a real cost to a student's wellbeing. We kept the place and the
            facts, and changed the sign to a flag.
          </p>
          <Figure
            src={img('/images/policy/icon-before.webp')}
            alt="The first version of the panel, with a red warning sign"
            width={898}
            height={256}
            caption="Before: a warning sign at the top of the dashboard."
          />
          <h3>An email instead of a message on the platform</h3>
          <p>
            People open the platform a few times a week, so a message there can come too late. Now a short
            email tells students what happened, and what to do if it looks like a mistake.
          </p>
        </>
      ),
    },
    {
      id: 'change',
      label: 'Change',
      title: <>Admins do <em>less manual tracking</em>, and <em>fewer students</em> have to ask them.</>,
      isResult: true,
      body: (
        <>
          <p>
            The time spent on manual work came down, partly confirmed in our quarterly NPS follow-up.{' '}
            <Todo>number of student requests before and after</Todo>
          </p>
          <h3>What I'd do differently</h3>
          <p>I'd agree on what success means before we ship, not after.</p>
        </>
      ),
    },
  ],
};
