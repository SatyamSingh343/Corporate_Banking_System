import { render, screen } from '@testing-library/react';
import WelcomeBanner from './WelcomeBanner';
import { describe, it, expect } from 'vitest';

describe('WelcomeBanner', () => {
    it('renders the welcome message with username', () => {
        const user = { username: 'testuser', roles: [] };
        render(<WelcomeBanner user={user} />);
        expect(screen.getByText('Welcome, testuser')).toBeInTheDocument();
    });

    it('displays the correct role based on user roles', () => {
        const user = { username: 'admin', roles: ['ROLE_ADMIN'] };
        render(<WelcomeBanner user={user} />);
        expect(screen.getByText('System Administrator')).toBeInTheDocument();
    });

    it('defaults to User role if no specific role is found', () => {
        const user = { username: 'guest', roles: [] };
        render(<WelcomeBanner user={user} />);
        expect(screen.getByText('User')).toBeInTheDocument();
    });
});
