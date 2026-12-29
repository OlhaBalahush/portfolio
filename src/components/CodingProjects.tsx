const projects = [
  { name: 'Forum', about: 'A web forum with posts, comments, likes and filters.', link: 'https://github.com/OlhaBalahush/go-app-sql-db' },
  { name: 'Tetris', about: 'The classic game in the browser, built with JavaScript and Go.', link: 'https://github.com/OlhaBalahush/tetris' },
  { name: 'SORK', about: 'A social network inspired by Facebook.', link: 'https://github.com/OlhaBalahush/SORK' },
  { name: 'Bomberman', about: 'A multiplayer game based on Bomberman.', link: 'https://github.com/OlhaBalahush/bomberman' },
];

export const CodingProjects: React.FC = () => (
  <div className="coding-projects">
    <h3>Things I've built</h3>
    <ul>
      {projects.map(({ name, about, link }) => (
        <li key={name}><a href={link}>{name}</a> {about}</li>
      ))}
    </ul>
  </div>
);
