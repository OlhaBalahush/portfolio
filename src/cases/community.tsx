import { Figure } from '../components/Figure';
import { CaseStudy } from './types';

const img = (name: string) => process.env.PUBLIC_URL + name;

export const community: CaseStudy = {
  id: 'community',
  slug: 'community',
  title: 'Student community',
  shortTitle: 'Student community',
  description: 'Students felt alone in their learning. When I tested a way to find study partners, 40% of users engaged within a week.',
  problem: 'Students felt alone in their learning.',
  role: 'I did the interviews, led the brainstorm, and designed and tested the prototypes.',
  result: '40% of users engaged within a week.',
  cover: {
    src: img('/images/covers/community.webp'),
    alt: 'A list of other students working on the same task',
    width: 988,
    height: 534,
  },
  summary: (
    <>
      <p>The goal of this research was to understand what causes a lack of motivation in students, as
      inactivity
      was a major issue observed on the platform.
      Through secondary research, I analyzed existing studies and research papers related to student
      engagement, motivation, and online learning behavior. This helped me identify key themes and gaps
      that
      required further exploration through user interviews</p>
    </>
  ),
  sections: [
    {
      id: 'interviews',
      label: 'Interviews',
      title: 'User Interviews',
      body: (
        <>
          <Figure src={img('/UR-summary.png')} alt="Summary of findings from student user interviews" width={17736} height={4656} />
          <div>
          <h3>Objective</h3>
          <div>
          <p>The user interviews were designed to:</p>
          <ul>
          <li>Gain insights into students' study experiences</li>
          <li>Understand what motivates students</li>
          <li>Identify the obstacles students face while studying</li>
          <li>Uncover key pain points</li>
          <li>Validate assumptions about user personas</li>
          </ul>
          </div>
          </div>
          <div>
          <h3>Methodology</h3>
          <p>A semi-structured interview format was chosen, allowing flexibility to explore deeper insights into
          students’ pain points and motivations</p>
          </div>
          <div>
          <h3>Key Findings</h3>
          <p>After conducting user interviews, the most prominent pain point emerged:
          <br></br>
          Lack of community feeling among students—Many students felt isolated in their learning journey,
          which
          negatively impacted motivation and engagement</p>
          </div>
        </>
      ),
    },
    {
      id: 'ideas',
      label: 'Ideas',
      title: 'Ideation & Solution Design',
      body: (
        <>
          <Figure src={img('/brainstorming.png')} alt="Brainstorming session notes for the community feature ideation" width={1542} height={597} />
          <h3>Brainstorming</h3>
          <p>To generate solutions, I facilitated a
          brainstorming session with team members, including product
          managers, engineers, and designers. Key areas of focus included:</p>
          <ul>
          <li>Collaboration & study groups</li>
          <li>Mentorship opportunities</li>
          <li>Job preparation support</li>
          <li>Progress tracking & engagement features</li>
          </ul>
          <p>Top ideas generated included:</p>
          <ul>
          <li>Teammate search feature – Helps students find study partners</li>
          <li>Project showcase system – Allows students to share and discuss their work</li>
          <li>Alumni & partner mentorship system – Connects students with industry professionals</li>
          <li>Community-driven events – Organizing hackathons, study groups, and networking events</li>
          </ul>
        </>
      ),
    },
    {
      id: 'testing',
      label: 'Testing',
      title: 'Prototyping & Testing',
      body: (
        <>
          <p>Before developing a full-fledged solution, I
          created low-fidelity wireframes to map out the key
          user
          flows and interactions. After iterating based on internal feedback, I refined them into
          high-fidelity
          prototypes for usability testing</p>
          <Figure src={img('/testing.png')} alt="High-fidelity prototype used for usability testing" width={10864} height={1181} />
          <div>
          <h3>Usability Testing</h3>
          <p>A moderated usability test with real users was conducted to validate design choices. Key takeaways
          included:</p>
          <ul>
          <li>A clearer user onboarding process for the new feature</li>
          <li>More intuitive navigation for finding study partners</li>
          <li>Better integration of the community aspect within the platform</li>
          </ul>
          </div>
        </>
      ),
    },
    {
      id: 'launch',
      label: 'Launch',
      title: 'MVP Launch – Fake Door Experiment',
      body: (
        <>
          <Figure src={img('/fake-door.png')} alt="Fake door test screen for the teammate search feature" width={2268} height={877} />
          <p>To test user interest in the teammate search
          feature, we implemented a Fake Door Test:</p>
          <ul>
          <li>A simple student list was added to specific tasks</li>
          <li>A trackable button allowed users to explore potential study partners</li>
          </ul>
          <h3>Results & Key Takeaways</h3>
          <p>40% of users engaged with the feature within a
          week. The strong engagement validated the need for a
          fully developed teammate search feature. Based on these insights, we proceeded with full
          development</p>
        </>
      ),
    },
    {
      id: 'impact',
      label: 'Impact',
      title: 'Conclusion & Impact',
      body: (
        <>
          <p>By integrating community features into the studying
          platform, we addressed a critical engagement
          issue,
          helping students feel more connected in their learning journey.</p>
          <p>Key Outcomes:</p>
          <ul>
          <li>Higher student activity post-launch</li>
          <li>Increased peer collaboration and study group formation</li>
          <li>Positive user feedback on mentorship and networking opportunities</li>
          </ul>
          <p>Next Steps & Future Improvements:</p>
          <ul>
          <li>Refine the teammate search feature with filters and AI-driven suggestions</li>
          <li>Expand the mentorship program with structured events and industry partnerships</li>
          <li>Enhance gamification & progress tracking elements to boost long-term engagement</li>
          </ul>
        </>
      ),
    },
  ],
};
