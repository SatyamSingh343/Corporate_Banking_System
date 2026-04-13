import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import Login from '../pages/Login';
import authReducer from '../store/authSlice';
import { vi, describe, it, expect } from 'vitest';

const createMockStore = (preloadedState) => {
    return configureStore({
        reducer: { auth: authReducer },
        preloadedState
    });
};

describe('Login Page', () => {
    it('renders login form components', () => {
        const store = createMockStore({ auth: { isLoggedIn: false } });
        const { container } = render(
            <Provider store={store}>
                <BrowserRouter>
                    <Login />
                </BrowserRouter>
            </Provider>
        );

        // Find by ID as a fallback for MUI complex structures in JSDOM
        const usernameInput = container.querySelector('#username');
        const passwordInput = container.querySelector('#password');

        expect(usernameInput).toBeInTheDocument();
        expect(passwordInput).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
    });

    it('shows validation errors for empty fields', async () => {
        const store = createMockStore({ auth: { isLoggedIn: false } });
        render(
            <Provider store={store}>
                <BrowserRouter>
                    <Login />
                </BrowserRouter>
            </Provider>
        );

        fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

        await waitFor(() => {
            expect(screen.getByText(/username is required/i)).toBeInTheDocument();
            expect(screen.getByText(/password is required/i)).toBeInTheDocument();
        });
    });
});
