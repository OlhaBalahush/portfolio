import { Figure } from '../components/Figure';
import { CaseStudy } from './types';

const img = (name: string) => process.env.PUBLIC_URL + name;

export const policy: CaseStudy = {
  id: 'policy',
  slug: 'policy',
  title: 'School policy management',
  gap: "Students didn't know where they stood, and admins tracked it by hand.",
  result: 'Admins do less manual tracking, and fewer students have to ask them.',
  cover: {
    src: img('/images/covers/policy.webp'),
    alt: 'Student dashboard with a panel saying two warnings were received and why',
    width: 1200,
    height: 542,
  },
  sections: [
    {
      id: 'summary',
      label: 'Summary',
      body: (
        <>
          <p>A roadmap item that read like a simple feature
          request ended up costing three months of work once it shipped and failed with both students and
          admins. Going back to an older, recurring complaint, I skipped building from the request as written
          and instead mapped out real client quotes to find what was actually going on. From there, I ran
          research, a brainstorming session, and with the team we shipped an MVP that cut down the manual
          work admins were doing.</p>
        </>
      ),
    },
    {
      id: 'problem',
      label: 'Problem',
      body: (
        <>
          <h3>What problem did we face?</h3>
          <p>During my 2 years work at the startup, we once
          got a new client and it was agreed with them on a signed roadmap. The last point, which was not
          discussed ahead much, was clearly the previous solution they'd used for years with a different
          product. Since we had a contractual deadline, the team decided to go with the provided solution:
          personal deadlines for each student that would automatically postpone every time one was missed,
          paired with a pacing system meant to flag cohort health based on that. After quick design and a
          couple of rounds of usability testing with clients, it went into hard development for almost 3
          months, and once it got published, it faced issues straight away from both clients and platform
          users, students complained it was misaligned with communication from the school, and admins said
          it wasn't actually identifying the health of the batch or fulfilling their needs.</p>
          <Figure src={img('/pacing.png')} alt="Pacing system screen showing student deadlines extending day by day" width={1920} height={1543} />
          <p>At this screen you can see how the pacing system
          was implemented, highlighting students whose deadline was extending, day by day, letting them hang
          out on tasks as long as possible.</p>
          <Figure src={img('/pacing-student.png')} alt="Student view of the pacing system showing time left and deadline extensions" width={1910} height={685} />
          <p>At the students' view, they could see how much
          time was left on the current assignment and encouraging points that could be received by completing
          on time, otherwise the user could still do it and all forward deadlines would extend. Following
          tasks had days instead. That was fully against communication from school staff, as the school had
          deadlines instead of days, but that's something that came out later.</p>
          <p>What happened next? At that point, we decided to
          prioritize another problem we'd already been hearing about for quite some time, one that, looking
          back, was really the same territory we'd just gotten wrong: individual deadline flexibility, and
          actually knowing how a cohort was doing. So we came back to the old problem, which sounded
          like:</p>
          <blockquote>The current system only allows global
          extensions for all students in a module, making it impossible to grant extensions on an individual
          basis. This leads to unfairness, as students who don't need extra time also get an unnecessary
          extension, which may reduce motivation and cause inconsistencies in the learning process.
          </blockquote>
          <p>Reading it, I was so confused, how can we even
          work with a statement that clearly states we should make it possible to grant extensions on an
          individual basis, right?</p>
          <h4>But what's the actual problem?</h4>
          <p>That's when I took the time to gather all the
          quotes I had on this topic from our clients, and mapped out the following statement:</p>
          <blockquote>As an admin, I need every student to
          know exactly where they stand, how many strikes they have, whether their extension is still valid,
          when they move to a paid plan, or other policy restrictions. But that information only exists in a
          tracking system I maintain myself, outside the product. So I end up being the one students call when
          they're confused.
          </blockquote>
          <p>This taught me the real value of a strong
          problem statement: rather than jumping straight to a solution, it opens up a much wider space of
          possible solutions. That breadth is what leads to a better outcome, not just any solution, but the
          best one.</p>
        </>
      ),
    },
    {
      id: 'process',
      label: 'Process',
      body: (
        <>
          <h3>What did solving it actually involve?</h3>
          <p>From there, I led the project end to end, as was
          agreed upon with the team. I started by auditing the existing research and all the client quotes we
          had, which is basically how I built the real problem statement in the first place. From there I ran
          targeted follow-up conversations to close whatever research gaps were still open. Once I had that,
          I planned and ran a brainstorming session using the Opportunity Solution Tree framework, mainly to
          force us to structure solution options against the reframed problem, instead of jumping straight
          into UI like we normally would've. I designed the solutions that came out of that, ran usability
          testing directly with clients, and made fast UI iterations based on whatever came back once it was
          live. After launch, I ran a follow-up round of qualitative research to figure out what the next
          iteration should actually focus on.</p>
          <p>Engineering and the PM were involved throughout,
          and those collaboration points helped untangle the gray zones the most. So this wasn't solved in
          isolation, but the research direction, the problem framing, the design decisions, and the frontend
          implementation were mine to drive.</p>
          <Figure src={img('/extensions-brainstorming.png')} alt="Opportunity Solution Tree brainstorming session mapping the extensions and warnings problem" width={6154} height={3311} />
        </>
      ),
    },
    {
      id: 'decisions',
      label: 'Decisions',
      body: (
        <>
          <h3>What decisions did we make along the way?</h3>
          <p>Two moments in the design process stand out,
          because we didn't get them right the first time.</p>
          <h4>The warning icon</h4>
          <p>Students who'd broken a school rule needed to
          see that clearly, it directly affected what they had to decide next. The first version put a
          prominent warning icon at the top of the dashboard, next to their other study information. It
          tested fine functionally. But sitting with it longer, something felt off: seeing a hard warning
          symbol every time you open the platform, possibly for weeks, has a real cost to a student's
          wellbeing. The information still needed to live on the dashboard, we couldn't bury it, but the
          visual weight was the actual problem, not the placement. We kept the location, swapped the icon for
          a flag, and kept the word "warning" only where school policy specifically required that language.
          Same information, same visibility, meaningfully less weight to carry around every day.</p>
          <Figure src={img('/warnings.png')} alt="Redesigned warning indicator shown as a flag instead of a warning icon" width={1915} height={1980} />
          <h4>The notification channel</h4>
          <p>We wanted students notified promptly when a
          policy event affected them. The default assumption was a platform notification, until we noticed
          that assumption only works if the student is actively on the platform, which, for a web app people
          check a few times a week, isn't realistic. We switched to email instead: short, informative, stating
          what happened and what to do if it looked like a mistake. It shipped as an MVP. Measuring open and
          response rates, and iterating from there, was the obvious next step, one that landed just after my
          time on the project ended.</p>
          <Figure src={img('/notifications.png')} alt="Email notification sent to a student about a policy event" width={1021} height={646} />
        </>
      ),
    },
    {
      id: 'team-impact',
      label: 'Team impact',
      body: (
        <>
          <h3>How did this change the team?</h3>
          <p>Convincing the team to spend more time on
          research, brainstorming, and clearly defining experiments and their measurement was definitely
          worth it, especially in the AI era, when with good prompts and SRDs, everything can get written 10
          times faster. What mattered most to me was that with clear, simple experiments, we learned fast and
          iterated fast too. And to remind you, we were coming straight out of pure feature development, the
          one that took around 3 months of work and went directly into the trash. That was an amazing
          learning point for our process, even if we learned it the hard way.</p>
        </>
      ),
    },
    {
      id: 'outcome',
      label: 'Outcome',
      body: (
        <>
          <h3>What was the outcome?</h3>
          <p>Clear warnings view for admins. System that supports cohort health, so admins can see flags on students who needs support or cannot be at school, cause of violations already. Actional in details view for each students for better picture of violations, and flexible management in case of any mistake</p>
          <Figure src={img('/flags-outcome.png')} alt="Admin view of student warning flags and violation details" width={1916} height={1915} />
          <p>Automatic extensions, that reduces admins manual work on providing and managing them manuall. Now along with extensions automated warnings send along so admin don't have to manage it, but they see overview at the same time. System that supports cohort health, so admins can see flags on students who needs support or cannot be at school, cause of violations already.</p>
          <Figure src={img('/extensions-output.png')} alt="Admin view of automatic extension management with accompanying warnings" width={1918} height={3039} />
          <ul>
          <li>Time spent on manual maintenance came down, partially confirmed through quarterly NPS follow-up</li>
          <li>Admins reduced the manual tracking system they'd been maintaining outside the product</li>
          <li>Fewer students were confused about where they stood, measured by the number of requests
          received by admins, since the information now lived in one place instead of being relayed by
          hand</li>
          </ul>
        </>
      ),
    },
    {
      id: 'looking-back',
      label: 'Looking back',
      body: (
        <>
          <h3>What would I do differently?</h3>
          <p>Two things stick with me looking back:</p>
          <ol>
          <li>I'd approach any upcoming roadmap item critically right away, even when the deadline is tight,
          it's always cheaper to start from the problem, even when the solution seems obvious or the tight
          deadline makes it feel like overkill to question it. There are always multiple solutions to a
          problem, and you only find the best one by seriously considering the others.</li>
          <li>I'd also define success metrics and an iteration plan before shipping, not after. We measured
          qualitatively and through NPS, but we never nailed down in advance what "done" or "working"
          actually meant, that was left undefined for the team, and still unresolved when I left the
          project.</li>
          </ol>
        </>
      ),
    },
  ],
};
