import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import './i18n';

describe('App Component', () => {
    beforeEach(() => {
        render(<App />);
    });

    describe('Rendering', () => {
        it('renders the app title', () => {
            expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
        });

        it('renders language selector', () => {
            expect(screen.getByText('English')).toBeInTheDocument();
            expect(screen.getByText('Deutsch')).toBeInTheDocument();
            expect(screen.getByText('Français')).toBeInTheDocument();
            expect(screen.getByText('Español')).toBeInTheDocument();
        });

        it('renders task input field', () => {
            expect(screen.getByRole('textbox')).toBeInTheDocument();
        });

        it('renders add task button', () => {
            expect(screen.getByRole('button', { name: 'Add Task' })).toBeInTheDocument();
        });

        it('shows no tasks message when task list is empty', () => {
            expect(screen.getByText(/no tasks/i)).toBeInTheDocument();
        });
    });

    describe('Task Management', () => {
        it('adds a new task when add button is clicked', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: 'Add Task' });

            await user.type(input, 'Test task');
            await user.click(addButton);

            expect(screen.getByText('Test task')).toBeInTheDocument();
            expect(input).toHaveValue('');
        });

        it('adds a new task when Enter key is pressed', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');

            await user.type(input, 'Test task with Enter');
            await user.keyboard('{Enter}');

            expect(screen.getByText('Test task with Enter')).toBeInTheDocument();
            expect(input).toHaveValue('');
        });

        it('does not add task if input is empty', async () => {
            const user = userEvent.setup();
            const addButton = screen.getByRole('button', { name: 'Add Task' });

            await user.click(addButton);

            expect(screen.getByText(/no tasks/i)).toBeInTheDocument();
        });

        it('does not add task if input contains only whitespace', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: 'Add Task' });

            await user.type(input, '   ');
            await user.click(addButton);

            expect(screen.getByText(/no tasks/i)).toBeInTheDocument();
        });

        it('trims whitespace from task text', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: 'Add Task' });

            await user.type(input, '  Test task with spaces  ');
            await user.click(addButton);

            expect(screen.getByText('Test task with spaces')).toBeInTheDocument();
        });

        it('deletes a task when delete button is clicked', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: 'Add Task' });

            await user.type(input, 'Task to delete');
            await user.click(addButton);

            expect(screen.getByText('Task to delete')).toBeInTheDocument();

            const deleteButtons = screen.getAllByText(/delete/i);
            const deleteButton = deleteButtons.find((button) => button.tagName === 'BUTTON');
            await user.click(deleteButton!);

            expect(screen.queryByText('Task to delete')).not.toBeInTheDocument();
            expect(screen.getByText(/no tasks/i)).toBeInTheDocument();
        });

        it('assigns unique IDs to tasks', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: 'Add Task' });

            await user.type(input, 'First task');
            await user.click(addButton);

            await user.type(input, 'Second task');
            await user.click(addButton);

            const taskItems = screen.getAllByRole('listitem');
            expect(taskItems).toHaveLength(2);
            expect(screen.getByText('First task')).toBeInTheDocument();
            expect(screen.getByText('Second task')).toBeInTheDocument();
        });

        it('shows correct task count', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: 'Add Task' });

            await user.type(input, 'Task 1');
            await user.click(addButton);

            expect(screen.getByText(/1 task/i)).toBeInTheDocument();

            await user.type(input, 'Task 2');
            await user.click(addButton);

            expect(screen.getByText(/2 task/i)).toBeInTheDocument();
        });
    });

    describe('Language Switching', () => {
        it('highlights the active language button', async () => {
            const englishButton = screen.getByText('English');
            expect(englishButton).toHaveClass('active');

            const germanButton = screen.getByText('Deutsch');
            expect(germanButton).not.toHaveClass('active');
        });

        it('switches language when language button is clicked', async () => {
            const user = userEvent.setup();
            const germanButton = screen.getByText('Deutsch');

            await user.click(germanButton);

            await waitFor(() => {
                expect(germanButton).toHaveClass('active');
            });

            const englishButton = screen.getByText('English');
            expect(englishButton).not.toHaveClass('active');
        });

        it('switches between multiple languages', async () => {
            const user = userEvent.setup();

            const frenchButton = screen.getByText('Français');
            await user.click(frenchButton);

            await waitFor(() => {
                expect(frenchButton).toHaveClass('active');
            });

            const spanishButton = screen.getByText('Español');
            await user.click(spanishButton);

            await waitFor(() => {
                expect(spanishButton).toHaveClass('active');
                expect(frenchButton).not.toHaveClass('active');
            });
        });
    });

    describe('User Input Handling', () => {
        it('updates input value when typing', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');

            await user.type(input, 'Test input');

            expect(input).toHaveValue('Test input');
        });

        it('clears input after adding task', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = document.querySelector('.add-button') as HTMLButtonElement;

            await user.type(input, 'Task to clear input');
            await user.click(addButton);

            expect(input).toHaveValue('');
        });
    });

    describe('Accessibility', () => {
        it('has proper ARIA roles', () => {
            expect(screen.getByRole('main')).toBeInTheDocument();
            expect(screen.getByRole('banner')).toBeInTheDocument();
            expect(screen.getByRole('textbox')).toBeInTheDocument();
        });

        it('has proper heading structure', () => {
            const heading = screen.getByRole('heading', { level: 1 });
            expect(heading).toBeInTheDocument();
        });
    });
});
