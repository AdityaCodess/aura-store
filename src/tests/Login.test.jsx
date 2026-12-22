// src/tests/Login.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Login from '../pages/Login';

test('shows error on invalid email', () => {
  render(
    <BrowserRouter>
      <Login />
    </BrowserRouter>
  );

  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'bad' } });
  fireEvent.click(screen.getByRole('button', { name: /login/i }));
  expect(screen.getByText(/valid email/i)).toBeInTheDocument();
});