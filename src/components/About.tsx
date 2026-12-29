import { contact } from '../content/contact';
import { education, jobs, Station } from '../content/journey';
import { SectionTitle } from './SectionTitle';

/** On hover the text rolls up and a copy rolls in, so nothing is ever hidden. */
const Roll: React.FC<{ children: string }> = ({ children }) => (
  <span className="roll">
    <span>{children}</span>
    <span className="roll-copy" aria-hidden="true">{children}</span>
  </span>
);

const Stations: React.FC<{ title: string; stations: Station[] }> = ({ title, stations }) => (
  <>
    <h4 className="label">{title}</h4>
    <ul className="journey">
      {stations.map(({ place, what, dates }) => (
        <li key={place}>
          <strong><Roll>{place}</Roll></strong>
          <Roll>{what}</Roll>
          <span className="journey-dates">{dates}</span>
        </li>
      ))}
    </ul>
  </>
);

export const About: React.FC = () => (
  <section id="about" className="about">
    <SectionTitle>About</SectionTitle>
    <p className="about-intro">
      I'm a product designer with 2+ years in startups and a strong engineering background.
    </p>
    <p className="about-text">
      Along the way, I learned how important it is to fall in love with the problem that needs to be solved,
      rather than a solution that looks pretty. I value the time it takes to understand every side of a
      problem and the audience we want to reach, because only then can we pick a better solution. There are
      always many ways to solve a problem, so it's important to explore different ones and choose the one
      that works best for the product.
    </p>

    <h3 id="journey">My journey</h3>
    <Stations title="Education" stations={education} />
    <Stations title="Work experience" stations={jobs} />
    {contact.cv && (
      <a className="text-link" href={process.env.PUBLIC_URL + contact.cv}>Download my CV</a>
    )}
  </section>
);
