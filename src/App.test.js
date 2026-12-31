import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

jest.mock('./components/PlayingNow', () => () => null);

test('renders the movie list page', () => {
  const { getByText } = render(<App />);
  expect(getByText('Playing Now')).toBeInTheDocument();
  expect(getByText('Genre')).toBeInTheDocument();
});
