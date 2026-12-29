import { Figure } from '../components/Figure';
import { CaseStudy } from './types';

const img = (name: string) => process.env.PUBLIC_URL + name;

export const cohort: CaseStudy = {
  id: 'cohort',
  slug: 'cohort',
  title: 'Cohort overview for admins',
  shortTitle: 'Cohort overview',
  description: "Checking a cohort's health took over 50 clicks. I redesigned it and improved it after a first round of testing. It wasn't built when I left.",
  problem: 'To see how a cohort was doing, admins needed over 50 clicks.',
  role: 'I shadowed admins, designed the new overview and ran the first tests.',
  result: "Redesigned and improved after a first round of testing. It wasn't built when I left.",
  cover: {
    src: img('/images/covers/cohort.webp'),
    alt: 'The old cohort page: a long table of students with small progress dots',
    width: 1200,
    height: 693,
  },
  summary: (
    <>
      <p>NPS scores kept flagging that admins found the
      platform too complicated to navigate and find information in. Looking for an answer to what exactly
      was wrong just uncovered a gap in understanding admins' use cases, which turned out to be crucial
      to support the flows properly. I ran shadowing sessions to find out, which surfaced much clearer
      problems, one of them: admins couldn't tell how a cohort was actually doing without guessing their
      way through the curriculum structure. I prioritized this as the biggest pain point noticed across
      all clients, ran a first round of usability testing on a redesigned cohort overview, and the
      project is continuing toward MVP development.</p>
    </>
  ),
  sections: [
    {
      id: 'problem',
      label: 'Problem',
      title: 'Where did the problem come from?',
      body: (
        <>
          <p>The starting signal was NPS. Admins kept saying
          the platform felt complex and hard to navigate, a repeatable pattern, but a vague one. It didn't
          tell us what part was confusing, or in which situations.</p>
          <p>Rather than guess at what "complicated" meant, I
          went and shadowed clients directly. Shadowing is the most reliable way to see how someone actually
          uses a product, not how they describe using it. It also answered something we genuinely didn't have
          an answer to:</p>
          <h3>What were admins actually trying to do on this platform, and why?</h3>
          <p>A few days of shadowing turned up a lot, across a
          lot of different topics. But one problem stood out clearly:</p>
          <blockquote><strong>When</strong> an admin needs to
          know at a glance whether a cohort is on track or needs intervention, <strong>but</strong> they have
          to guess their way through a curriculum structure that doesn't explain how curriculum items among
          participants are connected, they struggle to check in on learners without navigating blind first,{' '}
          <strong>which leads to</strong> manually cross-checking completion outside the product.
          </blockquote>
          <p>One moment from shadowing made this concrete: an
          admin spotted a learner still on a topic with a deadline two weeks out, from their experience,
          that's clearly not enough time left to finish and review it, and wanted to step in right there.
          That told us the real unit of information admins needed wasn't "a learner's progress" on its own, it
          was the relationship between a study item, how many people were on it, and its deadline. The same
          data had to answer the reverse case too: if most of the cohort is taking 10 days on something
          scheduled for 5, that's a sign the deadline is wrong, not the students.</p>
          <p>The cohort health picture also had to include
          people who'd normally get filtered out of a progress view entirely, anyone who'd dropped off or
          was on leave, because knowing who to support, and how, depends on seeing the whole cohort, not just
          the people actively moving through it.</p>
        </>
      ),
    },
    {
      id: 'priorities',
      label: 'Priorities',
      title: 'But with all these insights, what did I do next?',
      body: (
        <>
          <p>Once I had this and the other issues from
          shadowing mapped out, I sorted everything into two buckets: quick wins (for example, just
          program-configuration restrictions, easy fixes) and bigger experiments, like this one. I
          prioritized the cohort overview problem out of all of them, because it was both the most-used part
          of the product and the biggest pain point admins had.</p>
          <p>To make that concrete: to answer something as
          simple as "how is this learner doing," admins were clicking 10+ times, bouncing back and forth
          across the screen while holding all the context in their head. At the same time it was hard to say
          how the cohort was actually doing, the overview was just showing surface progress, so to get a
          better picture of health, admins had to dig in and face many navigation steps.</p>
          <p>How is the cohort actually doing?</p>
          <Figure src={img('/cohort-current.png')} alt="Current admin flow for checking cohort progress, requiring many navigation steps" width={1520} height={2197} />
          <p>To conclude in total I made at least 13 clicks. And this module was the easy case, since the deadline had already passed, so I didn't need to dig into individual topics like the admin do. For them, managing cohort health takes over 50 clicks. This one use case makes the scale of the navigation and architecture problem obvious.</p>
        </>
      ),
    },
    {
      id: 'design',
      label: 'Design',
      title: 'Design depths',
      body: (
        <>
          <p>I deliberately started from a blank view, not the
          current design, just the admin's actual need, so I wasn't anchored to what already existed.</p>
          <p>The biggest open decision was what the overview
          should be built around: curriculum structure, or participants. I looked at how clients' other
          platforms (the "3rd platform" tools they referenced) handled this, which was useful for seeing how
          they prioritized information. Most leaned toward a high-level curriculum view first, with modules
          shown as columns.</p>
          <p>A second decision was harder to resolve cleanly:
          schools use two different deadline systems, some granular, some general, and that changes what
          level of detail the participant view actually needs. I worked through this by going back to the
          original use case, tracking learners over time, and realized the right level of detail depends on
          which topic a participant is currently on. So instead of forcing one fixed format, that had to stay
          flexible.</p>
          <Figure src={img('/design-cohort-1.png')} alt="First blank-slate version of the redesigned cohort overview" width={1450} height={832} />
          <Figure src={img('/design-cohort-1.1.png')} alt="First version of the redesigned cohort overview, alternate view" width={1450} height={832} />
        </>
      ),
    },
    {
      id: 'testing',
      label: 'Testing',
      title: 'What did the first round of testing tell us?',
      body: (
        <>
          <p>Since the project's still active, only one round
          of usability testing has happened so far, moderated sessions where I asked admins to walk through
          the exact use cases they'd described earlier: checking cohort health, spotting who's falling
          behind, deciding if a deadline needed to change, plus open time to explore on their own.</p>
          <p>That round surfaced two clear issues: the student
          list included information that was confusing or just unnecessary, and the curriculum settings were
          hard to make sense of as they stood. Click count also came out of this as a success metric worth
          tracking going forward, a direct, measurable stand-in for the original "10+ clicks" complaint.</p>
          <p>Based on that, I iterated into an improved
          version.</p>
          <Figure src={img('/design-cohort-2.png')} alt="Improved cohort overview design after the first round of usability testing" width={1450} height={832} />
          <Figure src={img('/design-cohort-2.1.png')} alt="Improved cohort overview design, alternate view" width={1450} height={832} />
          <Figure src={img('/design-cohort-2.2.png')} alt="Improved cohort overview design, additional view" width={1450} height={832} />
        </>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      title: 'Where this stands now',
      body: (
        <>
          <p>The project hasn't reached development yet. Most
          of the collaboration so far has been in research and validation, working closely with clients
          through usability testing. Given what this project actually needs (a real information-architecture
          rework, not a surface tweak), research and design were always going to be the longest phases, and
          that's held true so far.</p>
          <p>Next steps: keep validating, and move the current
          direction into an MVP.</p>
        </>
      ),
    },
    {
      id: 'lessons',
      label: 'Lessons',
      title: 'What would I do differently?',
      body: (
        <>
          <p>I'd validate earlier. I spent more time than I
          needed polishing the design before the first round of testing, testing sooner would have surfaced
          the same issues faster, with less invested in a direction before I knew whether it was right.</p>
        </>
      ),
    },
  ],
};
