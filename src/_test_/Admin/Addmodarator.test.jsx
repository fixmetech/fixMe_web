import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { vi } from 'vitest';
import AddModeratorModal from '../../components/admin/Addmodarator';

describe('AddModeratorModal', () => {
    const mockFormData = {
        name: '',
        email: '',
        phone: '',
        joinDate: ''
    };

    const mockProps = {
        visible: true,
        onClose: vi.fn(),
        onSubmit: vi.fn(),
        formData: mockFormData,
        setFormData: vi.fn()
    };

    it('renders add moderator form when visible is true', () => {
        render(<AddModeratorModal {...mockProps} />);
        expect(screen.getByText('Add Moderator')).toBeInTheDocument();
    });

    it('does not render when visible is false', () => {
        render(<AddModeratorModal {...mockProps} visible={false} />);
        expect(screen.queryByText('Add Moderator')).not.toBeInTheDocument();
    });

    it('renders all form fields', () => {
        render(<AddModeratorModal {...mockProps} />);
        expect(screen.getByPlaceholderText('Name')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('Phone Number')).toBeInTheDocument();
    });

    it('calls onClose when Cancel button is clicked', () => {
        render(<AddModeratorModal {...mockProps} />);
        fireEvent.click(screen.getByText('Cancel'));
        expect(mockProps.onClose).toHaveBeenCalled();
    });
});