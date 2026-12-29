import { render } from '@testing-library/react';
import { Todo } from './Todo';

const { env } = process;
afterEach(() => { process.env = env; });

const shown = () => render(<Todo>number of student requests before and after</Todo>).container.textContent;

test('a missing number is easy to spot while the site runs locally', () => {
  expect(shown()).toBe('[TODO: number of student requests before and after]');
});

test('a missing number never shows on the live site', () => {
  process.env = { ...env, NODE_ENV: 'production' };
  expect(shown()).toBe('');
});
