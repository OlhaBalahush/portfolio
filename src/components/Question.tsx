import { Typed } from './Typed';

/** The invitation to write, at the end of the main page and of the last project. */
export const Question: React.FC = () => (
  <>
    <Typed
      as="h2"
      lines={[[{ em: 'What is your struggle?' }], ["I want to hear more. Let's uncover it."]]}
    />
    <p>
      I'm looking for new challenges. If you or someone you know is struggling with the design behind a
      product, don't hesitate to reach out.
    </p>
  </>
);
