import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import CreditRequestList from './CreditRequestList';
import authReducer from '../store/authSlice';
import creditService from '../services/credit.service';
import { vi, describe, it, expect, beforeEach } from 'vitest';

vi.mock('../services/credit.service');

const createMockStore = (roles = [], userId = 'u1') => {
    return configureStore({
        reducer: { auth: authReducer },
        preloadedState: {
            auth: { user: { id: userId, roles } }
        }
    });
};

describe('CreditRequestList', () => {
    const mockRequests = [
        { id: 'r1', clientName: 'Client A', amount: 1000, tenure: 12, purpose: 'Test', status: 'PENDING', assignedAnalystId: null },
        { id: 'r2', clientName: 'Client B', amount: 2000, tenure: 24, purpose: 'Work', status: 'APPROVED', assignedAnalystId: 'u1' }
    ];

    beforeEach(() => {
        vi.clearAllMocks();
        creditService.getRequests.mockResolvedValue({ data: mockRequests });
    });

    it('renders requests and shows "Assign" for Admin', async () => {
        const store = createMockStore(['ROLE_ADMIN']);
        render(
            <Provider store={store}>
                <BrowserRouter>
                    <CreditRequestList />
                </BrowserRouter>
            </Provider>
        );

        await waitFor(() => {
            expect(screen.getByText('Client A')).toBeInTheDocument();
            expect(screen.getByText('Client B')).toBeInTheDocument();
        });

        const assignButtons = screen.getAllByRole('button', { name: /assign/i });
        expect(assignButtons.length).toBeGreaterThan(0);
    });

    it('shows "Review" for assigned Analyst', async () => {
        const store = createMockStore(['ROLE_ANALYST'], 'u1');
        render(
            <Provider store={store}>
                <BrowserRouter>
                    <CreditRequestList />
                </BrowserRouter>
            </Provider>
        );

        await waitFor(() => {
            expect(screen.getByRole('button', { name: /review/i })).toBeInTheDocument();
        });
    });

    it('does not show "Assign" or "Review" for RM with no permissions', async () => {
        const store = createMockStore(['ROLE_RELATIONSHIP_MANAGER'], 'rm1');
        render(
            <Provider store={store}>
                <BrowserRouter>
                    <CreditRequestList />
                </BrowserRouter>
            </Provider>
        );

        await waitFor(() => {
            expect(screen.getByText('Client A')).toBeInTheDocument();
        });

        expect(screen.queryByRole('button', { name: /assign/i })).not.toBeInTheDocument();
        expect(screen.queryByRole('button', { name: /review/i })).not.toBeInTheDocument();
    });
});
