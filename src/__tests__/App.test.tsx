import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../App';

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock as any;

describe('App Component', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockClear();
    localStorageMock.setItem.mockClear();
    localStorageMock.removeItem.mockClear();
    localStorageMock.getItem.mockReturnValue(null);
  });

  it('renders login screen when user is not authenticated', async () => {
    render(<App />);

    // Wait for loading to complete and check for login form
    await screen.findByRole('heading', { name: /Sign In/i });
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
  });

  it('contains Prayer Time Tracker title', async () => {
    render(<App />);
    await screen.findByRole('heading', { name: /Prayer Time Tracker/i });
    expect(
      screen.getByRole('heading', { name: /Prayer Time Tracker/i })
    ).toBeInTheDocument();
  });
});
