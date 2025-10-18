import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import UserManagement from '../../components/admin/UserManagement';

// Mock the Lucide React icons
import { vi } from 'vitest';

vi.mock('lucide-react', () => ({
    Search: () => <div>SearchIcon</div>,
    Filter: () => <div>FilterIcon</div>,
    Plus: () => <div>PlusIcon</div>,
    Edit: () => <div>EditIcon</div>,
    Trash2: () => <div>TrashIcon</div>,
    MoreHorizontal: () => <div>MoreIcon</div>,
    UserCheck: () => <div>UserCheckIcon</div>,
    UserX: () => <div>UserXIcon</div>,
    Mail: () => <div>MailIcon</div>,
    Phone: () => <div>PhoneIcon</div>
}));

describe('UserManagement', () => {
    beforeEach(() => {
        render(<UserManagement />);
    });

    it('renders the user management title', () => {
        expect(screen.getByText('User Management')).toBeInTheDocument();
    });

    it('renders the search input', () => {
        expect(screen.getByPlaceholderText('Search users...')).toBeInTheDocument();
    });

    it('renders filter dropdowns', () => {
        const roleFilter = screen.getByText('All Roles').closest('select');
        const statusFilter = screen.getByText('All Status').closest('select');
        expect(roleFilter).toBeInTheDocument();
        expect(statusFilter).toBeInTheDocument();
    });

    it('renders Add Moderator button', () => {
        const addButton = screen.getByRole('button', { name: /add moderator/i });
        expect(addButton).toBeInTheDocument();
    });

    it('shows user table with headers', () => {
        expect(screen.getByText('User')).toBeInTheDocument();
        expect(screen.getByText('Contact')).toBeInTheDocument();
        expect(screen.getByText('Role')).toBeInTheDocument();
        expect(screen.getByText('Status')).toBeInTheDocument();
    });

    it('displays user data', () => {
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('john.doe@example.com')).toBeInTheDocument();
    });

    it('allows searching users', () => {
        const searchInput = screen.getByPlaceholderText('Search users...');
        fireEvent.change(searchInput, { target: { value: 'John' } });
        expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    it('opens add moderator modal when clicking Add Moderator button', () => {
        const addButton = screen.getByRole('button', { name: /add moderator/i });
        fireEvent.click(addButton);
        // Wait for the modal to appear and verify its title
        const modalTitle = screen.getByRole('heading', { name: /add moderator/i, level: 2 });
        expect(modalTitle).toBeInTheDocument();
    });
});