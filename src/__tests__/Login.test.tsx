import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Login from '../components/Login';
import { AuthProvider } from '../contexts/AuthContext';

const MockedLogin: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => (
  <AuthProvider>
    <Login onSuccess={onSuccess} />
  </AuthProvider>
);

describe('Login Component', () => {
  it('renders login form in sign in mode by default', () => {
    render(<MockedLogin />);
    expect(
      screen.getByRole('heading', { name: /Sign In/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.queryByLabelText('Full Name')).not.toBeInTheDocument();
  });

  it('switches to sign up mode when toggle is clicked', () => {
    render(<MockedLogin />);
    const toggleButton = screen.getByText("Don't have an account? Sign Up");
    fireEvent.click(toggleButton);

    expect(
      screen.getByRole('heading', { name: /Create Account/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Full Name')).toBeInTheDocument();
  });

  it('validates required fields', async () => {
    render(<MockedLogin />);
    const submitButton = screen.getByRole('button', { name: 'Sign In' });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText('Email and password are required')
      ).toBeInTheDocument();
    });
  });

  it('validates password length', async () => {
    render(<MockedLogin />);
    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Password');
    const submitButton = screen.getByRole('button', { name: 'Sign In' });

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: '12345' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText('Password must be at least 6 characters')
      ).toBeInTheDocument();
    });
  });

  it('submits form with valid credentials', async () => {
    const onSuccess = jest.fn();
    render(<MockedLogin onSuccess={onSuccess} />);

    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Password');
    const submitButton = screen.getByRole('button', { name: 'Sign In' });

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalled();
    });
  });

  it('requires full name in sign up mode', async () => {
    render(<MockedLogin />);

    // Switch to sign up mode
    const toggleButton = screen.getByText("Don't have an account? Sign Up");
    fireEvent.click(toggleButton);

    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Password');
    const submitButton = screen.getByRole('button', { name: 'Sign Up' });

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText('Full name is required for sign up')
      ).toBeInTheDocument();
    });
  });

  it('disables form during submission', async () => {
    render(<MockedLogin />);

    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Password');
    const submitButton = screen.getByRole('button', { name: 'Sign In' });

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);

    // Check if button shows loading state
    await waitFor(() => {
      expect(screen.queryByText('Loading...')).toBeInTheDocument();
    });
  });
});
