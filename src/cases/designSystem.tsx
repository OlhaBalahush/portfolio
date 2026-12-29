import { Figure } from '../components/Figure';
import { CaseStudy } from './types';

const img = (name: string) => process.env.PUBLIC_URL + name;

export const designSystem: CaseStudy = {
  id: 'designSystem',
  slug: 'design-system',
  title: 'Design system',
  shortTitle: 'Design system',
  description: 'After almost three years without shared rules, screens had become inconsistent. Now code review checks the rules automatically.',
  problem: 'Without shared rules, screens were inconsistent and some colours failed contrast checks.',
  role: 'I did it alone, from checking the whole platform to the rules in the code.',
  result: 'The rules became automatic checks in code review.',
  cover: {
    src: img('/images/covers/design-system.webp'),
    alt: 'Button styles laid out in the design system',
    width: 1200,
    height: 577,
  },
  summary: (
    <>
      <p>By the time a design system landed on my plate, the product had been growing without one for
      close to 3 years, colors, shades, buttons, layout patterns, even something as basic as when to
      show a confirmation step were all inconsistent depending on who built what and when. I audited the
      whole platform alone, rebuilt it from tokens up, and, the part I'm most proud of, turned the
      system into an automated check inside the codebase itself, so it didn't just sit in Figma waiting
      to be ignored.</p>
    </>
  ),
  sections: [
    {
      id: 'problem',
      label: 'Problem',
      title: 'What was going on for 3 years?',
      body: (
        <>
          <p>3 years is a long time for a product to grow
          without a shared visual language. It showed up everywhere, not just in colors, but in the shades of
          the same color, in how buttons were styled, in layout placement, in when a confirmation step
          appeared and when it didn't. None of this was anyone's fault exactly, it's what happens by default
          when decisions get made feature by feature with no one owning consistency across all of them. But it
          was visible enough, to enough people, that it had already become an acknowledged problem well before
          it landed with me.</p>
        </>
      ),
    },
    {
      id: 'why-alone',
      label: 'Why alone',
      title: 'Why did I take this on alone, and push so hard on it?',
      body: (
        <>
          <p>I ended up owning this entirely on my own, as a
          side effort I then prioritized above everything else for a full month to actually ship it and get
          it in use, rather than let it become another thing that's permanently "in progress." That
          prioritization was deliberate: a design system isn't a cleanup job, it's infrastructure. Every
          inconsistency it removed was inconsistency the whole platform would otherwise keep accumulating,
          and every rule it established was one less thing every future feature would need to re-decide from
          scratch.</p>
        </>
      ),
    },
    {
      id: 'start',
      label: 'Start',
      title: 'Where did I start, and why?',
      body: (
        <>
          <Figure src={img('/images/design-system/strategy.webp')} alt="Plan that sorts components by status and by order of work" width={1400} height={984} />
          <p>I went through the entire platform first,
          cataloguing what actually existed, every token, every component, every recurring pattern. Rather
          than starting with whatever looked messiest, I prioritized based on where the inconsistency was
          doing the most damage.</p>
          <p>Tokens came first. Some existing colors were
          failing contrast ratio checks, a real accessibility problem, not a cosmetic one. Separately, as the
          platform brought on more clients, the existing secondary color turned out not to work with
          white-labeling, it couldn't flex to different client branding the way it needed to. Fixing tokens
          wasn't the interesting part of the project, but it was the part everything else depended on.</p>
          <Figure src={img('/tokens-colors.png')} alt="Before-and-after comparison of the audited color tokens and contrast fixes" width={4147} height={4096} />
          <p>Once tokens were settled and published, I moved
          to components, applying the same process. For each item, I worked two tracks
          in parallel, updating it properly in Figma, and encoding the rule as a skill in the codebase, then
          running that skill against the live codebase to surface every place the old, inconsistent version
          was still in use.</p>
          <Figure src={img('/ds-struct.png')} alt="Structure of the design system's component library in Figma" width={3510} height={1649} />
          <p>Some of the messier inconsistencies weren't just
          "different styles", they were flat-out duplicate components doing the same job in slightly
          different ways, which I unified rather than just standardizing each in place.</p>
          <p>Look for some examples here: <a className='link' href='https://www.figma.com/proto/E4j6oS9iXeNw8rNOI0gydu/CV?page-id=2050%3A234&node-id=2109-38078&viewport=-850%2C62%2C0.07&t=OwXLQlFgrdPq21y8-9&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=2109%3A38078&show-proto-sidebar=1' target='_blank' rel='noopener noreferrer'>Components.Buttons</a>, <a className='link' href='https://www.figma.com/proto/E4j6oS9iXeNw8rNOI0gydu/CV?page-id=2050%3A234&node-id=2053-10603&viewport=-850%2C62%2C0.07&t=OwXLQlFgrdPq21y8-9&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=2053%3A10603&show-proto-sidebar=1' target='_blank' rel='noopener noreferrer'>Patterns.NavigationBar</a>, <a className='link' href='https://www.figma.com/proto/E4j6oS9iXeNw8rNOI0gydu/CV?page-id=2050%3A234&node-id=2053-13850&viewport=-850%2C62%2C0.07&t=OwXLQlFgrdPq21y8-9&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=2053%3A13850&show-proto-sidebar=1' target='_blank' rel='noopener noreferrer'>Pattern.ResizableCard</a></p>
        </>
      ),
    },
    {
      id: 'in-use',
      label: 'In use',
      title: 'How did I make the design system useful straight away?',
      body: (
        <>
          <p>This is the part I think mattered most. The
          design system didn't stay a documentation exercise. By converting it into skills embedded in code
          review, it started actively catching wrong usage, flagging it automatically the moment a developer
          touched something small, long before it would've reached a designer's eyes, if it ever would have at
          all. A design system nobody enforces is just a suggestion; this one had teeth.</p>
          <Figure src={img('/claude-skills.png')} alt="Code review flagging incorrect design system usage via an automated skill" width={1866} height={867} />
          <p>It also changed what building something new
          actually felt like. Once the core pieces existed and were enforced, most new design work stopped
          being "design from nothing" and started being closer to assembling from existing, trusted pieces,
          lego, basically, except for the genuinely new parts that had no precedent in the system yet. That's
          a very different, much faster kind of design work.</p>
        </>
      ),
    },
    {
      id: 'impact',
      label: 'Impact',
      title: 'How did it impact team work & the product?',
      body: (
        <>
          <p>Every time a new rule went into the codebase,
          developers actually used it, and pushed back or suggested improvements based on what they ran into
          in practice. That feedback loop is what kept the system from calcifying into a document nobody
          trusted, it stayed something people used and helped shape, not a spec handed down once and left to
          rot.</p>
          <p>Before this, engineers had two options when they
          weren't sure what to use: come find me and double-check, the best-case outcome, or just guess, and
          quietly add more inconsistency to the platform. Neither path scaled. Afterward, that ambiguity
          mostly disappeared, since the answer was enforced in the tooling itself rather than living in one
          designer's head.</p>
          <p>The other clear impact was on my own time: less
          of it went into redesigning or reworking existing flows and views, since most of what previously
          caused rework, inconsistent components, ambiguous patterns, had already been resolved at the
          system level.</p>
        </>
      ),
    },
    {
      id: 'lessons',
      label: 'Lessons',
      title: 'What would I do differently?',
      body: (
        <>
          <p>If I could choose, I'd build the design system
          alongside a product from day one, and grow it as needed, rather than retrofitting one onto three
          years of accumulated decisions after the fact. Building from scratch and populating on demand is a
          fundamentally different, much cheaper problem than untangling and standardizing years of
          inconsistency after it's already baked into a live product used by real clients.</p>
        </>
      ),
    },
  ],
};
