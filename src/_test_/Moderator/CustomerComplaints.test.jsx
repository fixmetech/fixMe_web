import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { vi } from 'vitest';
import CustomerComplaints from '../../components/moderator/Complaints/CustomerComplaints';

// Mock all Lucide React icons
vi.mock('lucide-react', () => {
    return {
        Clock: () => <div>ClockIcon</div>,
        CheckCircle: () => <div>CheckIcon</div>,
        AlertTriangle: () => <div>AlertIcon</div>,
        Filter: () => <div>FilterIcon</div>,
        Search: () => <div>SearchIcon</div>,
        Plus: () => <div>PlusIcon</div>,
        Calendar: () => <div>CalendarIcon</div>,
        Star: () => <div>StarIcon</div>,
        User: () => <div>UserIcon</div>,
        Mail: () => <div>MailIcon</div>,
        Phone: () => <div>PhoneIcon</div>,
        Eye: () => <div>EyeIcon</div>
    };
});

describe('CustomerComplaints', () => {
    beforeEach(() => {
        render(<CustomerComplaints />);
    });

    it('renders customer complaints section', () => {
        expect(screen.getByText('Customer Complaints')).toBeInTheDocument();
        expect(screen.getByText('Investigate and resolve customer complaints')).toBeInTheDocument();
    });
});