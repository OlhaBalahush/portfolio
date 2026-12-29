import { Children } from 'react';

/** Pictures that follow each other: numbered, with an arrow from one to the next. */
export const Steps: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  // Safari only calls it a list for screen readers when the role is there, because the numbers are drawn.
  // eslint-disable-next-line jsx-a11y/no-redundant-roles
  <ol className="steps" role="list">
    {Children.map(children, step => <li>{step}</li>)}
  </ol>
);
