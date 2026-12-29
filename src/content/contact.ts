interface Contact {
  /** Shown only when filled in. */
  email: string | null;
  /** File name in public/, for example '/olha-balahush-cv.pdf'. Shown only when filled in. */
  cv: string | null;
  linkedIn: string;
  gitHub: string;
  behance: string;
}

export const contact: Contact = {
  email: null,
  cv: null,
  linkedIn: 'https://www.linkedin.com/in/olha-balahush-821811227/',
  gitHub: 'https://github.com/OlhaBalahush',
  behance: 'https://www.behance.net/olha-balahush',
};
