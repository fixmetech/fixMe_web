import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { vi } from 'vitest';
import TechnicianRegistrations from '../../components/moderator/Registrations/TechnicianRegistrations';

// Mock API hooks
vi.mock('../../hooks/useModeratorApi', () => ({
    default: () => ({
        isLoading: false,
        data: {
            registrations: [
                {
                    id: 'TECH001',
                    name: 'Jane Smith',
                    specialization: 'Electronics',
                    experience: '5 years',
                    status: 'Pending',
                    submissionDate: '2025-10-17'
                }
            ]
        },
        error: null,
        fetchRegistrations: vi.fn(),
        approveRegistration: vi.fn(),
        rejectRegistration: vi.fn()
    })
}));

describe('TechnicianRegistrations', () => {
    it('renders the component', () => {
        render(<TechnicianRegistrations />);
        expect(document.querySelector('div')).toBeInTheDocument();
    });
});