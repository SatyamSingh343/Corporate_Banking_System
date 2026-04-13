import { render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import ClientList from '../pages/ClientList';
import authReducer from '../store/authSlice';
import clientService from '../services/client.service';
import { vi, describe, it, expect, beforeEach } from 'vitest';

// Mock client service
vi.mock('../services/client.service');

const createMockStore = (roles = []) => {
    return configureStore({
        reducer: { auth: authReducer },
        preloadedState: {
            auth: { user: { roles } }
        }
    });
};

describe('ClientList', () => {
    const mockClients = [
        { id: '1', name: 'Acme Corp', industry: 'Tech', annualTurnover: 1000000, primaryContactName: 'John Doe', primaryContactEmail: 'john@acme.com' },
        { id: '2', name: 'Global Inc', industry: 'Finance', annualTurnover: 5000000, primaryContactName: 'Jane Smith', primaryContactEmail: 'jane@global.com' }
    ];

    beforeEach(() => {
        clientService.getClients.mockResolvedValue({ data: mockClients });
    });

    it('renders client list', async () => {
        const store = createMockStore(['ROLE_RELATIONSHIP_MANAGER']);
        render(
            <Provider store={store}>
                <BrowserRouter>
                    <ClientList />
                </BrowserRouter>
            </Provider>
        );

        await waitFor(() => {
            expect(screen.getByText('Acme Corp')).toBeInTheDocument();
            expect(screen.getByText('Global Inc')).toBeInTheDocument();
        });
    });

    it('shows "Onboard Client" button for RM', async () => {
        const store = createMockStore(['ROLE_RELATIONSHIP_MANAGER']);
        render(
            <Provider store={store}>
                <BrowserRouter>
                    <ClientList />
                </BrowserRouter>
            </Provider>
        );
        expect(screen.getByRole('link', { name: /onboard client/i })).toBeInTheDocument();
    });

    it('does not show "Onboard Client" button for non-RM', () => {
        const store = createMockStore(['ROLE_ANALYST']);
        render(
            <Provider store={store}>
                <BrowserRouter>
                    <ClientList />
                </BrowserRouter>
            </Provider>
        );
        expect(screen.queryByRole('link', { name: /onboard client/i })).not.toBeInTheDocument();
    });
});
