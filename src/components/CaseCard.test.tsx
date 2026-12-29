import { fireEvent, render, screen } from '@testing-library/react';
import { allCases } from '../cases';
import { CaseCard } from './CaseCard';

const [policy] = allCases;
const onOpen = jest.fn();

beforeEach(() => {
  onOpen.mockClear();
  render(<CaseCard study={policy} onOpen={onOpen} />);
});

test('it reads from top to bottom: title, one description, then the link', () => {
  const text = document.querySelector('.card-text') as HTMLElement;
  expect(Array.from(text.children).map(el => el.textContent))
    .toEqual([policy.title, policy.description, 'Read the case →']);
});

test('only "Read the case" opens the project, not the picture or the text', () => {
  fireEvent.click(screen.getByRole('img'));
  fireEvent.click(screen.getByText(policy.title));
  fireEvent.click(screen.getByText(policy.description));
  expect(onOpen).not.toHaveBeenCalled();
  expect(screen.getAllByRole('link')).toHaveLength(1);
  fireEvent.click(screen.getByRole('link', { name: 'Read the case: School policy management' }));
  expect(onOpen).toHaveBeenCalledWith(policy);
});
