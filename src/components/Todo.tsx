/** Something still missing in a text. It shows while the site runs locally, never on the live site. */
export const Todo: React.FC<{ children: string }> = ({ children }) =>
  process.env.NODE_ENV === 'production' ? null : <mark>[TODO: {children}]</mark>;
