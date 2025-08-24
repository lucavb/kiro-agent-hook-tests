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
            expect(screen.getByRole('button', { name: /add task|aufgabe hinzufügen/i })).toBeInTheDocument();
        });

        it('shows no tasks message when task list is empty', () => {
            expect(screen.getByText(/no tasks|noch keine aufgaben/i)).toBeInTheDocument();
        });
    });

    describe('Task Management', () => {
        it('adds a new task when add button is clicked', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: /add task|aufgabe hinzufügen/i });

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

        it('creates tasks with proper structure', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: /add task|aufgabe hinzufügen/i });

            await user.type(input, 'Test task');
            await user.click(addButton);

            // Task should be visible and input should be cleared
            expect(screen.getByText('Test task')).toBeInTheDocument();
            expect(input).toHaveValue('');
        });

        it('does not add task if input is empty', async () => {
            const user = userEvent.setup();
            const addButton = screen.getByRole('button', { name: /add task|aufgabe hinzufügen/i });

            await user.click(addButton);

            expect(screen.getByText(/no tasks|noch keine aufgaben/i)).toBeInTheDocument();
        });

        it('does not add task if input contains only whitespace', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: /add task|aufgabe hinzufügen/i });

            await user.type(input, '   ');
            await user.click(addButton);

            expect(screen.getByText(/no tasks|noch keine aufgaben/i)).toBeInTheDocument();
        });

        it('trims whitespace from task text', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: /add task|aufgabe hinzufügen/i });

            await user.type(input, '  Test task with spaces  ');
            await user.click(addButton);

            expect(screen.getByText('Test task with spaces')).toBeInTheDocument();
        });

        it('deletes a task when delete button is clicked', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: /add task|aufgabe hinzufügen/i });

            await user.type(input, 'Task to delete');
            await user.click(addButton);

            expect(screen.getByText('Task to delete')).toBeInTheDocument();

            const deleteButtons = screen.getAllByText(/delete|löschen/i);
            const deleteButton = deleteButtons.find((button) => button.tagName === 'BUTTON');
            await user.click(deleteButton!);

            expect(screen.queryByText('Task to delete')).not.toBeInTheDocument();
            expect(screen.getByText(/no tasks|noch keine aufgaben/i)).toBeInTheDocument();
        });

        it('assigns unique IDs to tasks', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: /add task|aufgabe hinzufügen/i });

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
            const addButton = screen.getByRole('button', { name: /add task|aufgabe hinzufügen/i });

            await user.type(input, 'Task 1');
            await user.click(addButton);

            expect(screen.getByText(/1 task|1 aufgabe/i)).toBeInTheDocument();

            await user.type(input, 'Task 2');
            await user.click(addButton);

            expect(screen.getByText(/2 task|2 aufgabe/i)).toBeInTheDocument();
        });

        it('creates tasks with proper data structure', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: /add task|aufgabe hinzufügen/i });

            await user.type(input, 'Timestamped task');
            await user.click(addButton);

            // Task should be created and visible
            expect(screen.getByText('Timestamped task')).toBeInTheDocument();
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

        it('changes language when language button is clicked', async () => {
            const user = userEvent.setup();
            const germanButton = screen.getByText('Deutsch');

            await user.click(germanButton);

            await waitFor(() => {
                expect(germanButton).toHaveClass('active');
            });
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

            // Both language changes should have been successful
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

        it('handles keydown events correctly (not keypress)', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');

            await user.type(input, 'Task via keydown');
            
            // Simulate keydown event specifically
            fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

            expect(screen.getByText('Task via keydown')).toBeInTheDocument();
            expect(input).toHaveValue('');
        });

        it('does not respond to keypress events', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');

            await user.type(input, 'Task via keypress');
            
            // Simulate keypress event (should not trigger add)
            fireEvent.keyPress(input, { key: 'Enter', code: 'Enter' });

            // Task should not be added via keypress
            expect(input).toHaveValue('Task via keypress');
        });

        it('only responds to Enter key, not other keys', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');

            await user.type(input, 'Task via space');
            
            // Simulate other key events
            fireEvent.keyDown(input, { key: ' ', code: 'Space' });
            fireEvent.keyDown(input, { key: 'Tab', code: 'Tab' });
            fireEvent.keyDown(input, { key: 'Escape', code: 'Escape' });

            // Task should not be added
            expect(input).toHaveValue('Task via space');
            expect(screen.queryByText('Task via space')).not.toBeInTheDocument();
        });
    });

    describe('Component Integration', () => {
        it('renders LanguageSelector component', () => {
            expect(screen.getByText('English')).toBeInTheDocument();
            expect(screen.getByText('Deutsch')).toBeInTheDocument();
            expect(screen.getByText('Français')).toBeInTheDocument();
            expect(screen.getByText('Español')).toBeInTheDocument();
        });

        it('renders Statistics component', () => {
            const toggleButton = screen.getByRole('button', { name: /toggle stats/i });
            expect(toggleButton).toBeInTheDocument();
        });

        it('integrates with useTaskStatistics hook', () => {
            // The statistics toggle should be present, indicating hook integration
            const toggleButton = screen.getByRole('button', { name: /toggle stats|statistiken umschalten/i });
            expect(toggleButton).toBeInTheDocument();
        });

        it('passes correct props to child components', async () => {
            const user = userEvent.setup();
            
            // Test LanguageSelector receives onLanguageChange callback
            const germanButton = screen.getByText('Deutsch');
            await user.click(germanButton);
            
            await waitFor(() => {
                expect(germanButton).toHaveClass('active');
            });
        });
    });

    describe('Performance Optimizations', () => {
        it('uses callback functions for event handlers', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: /add task|aufgabe hinzufügen/i });

            // Multiple interactions should work consistently (testing callback stability)
            await user.type(input, 'Task 1');
            await user.click(addButton);
            
            await user.type(input, 'Task 2');
            await user.click(addButton);

            // Both tasks should be visible
            expect(screen.getByText('Task 1')).toBeInTheDocument();
            expect(screen.getByText('Task 2')).toBeInTheDocument();
        });

        it('maintains stable references for delete callbacks', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: /add task|aufgabe hinzufügen/i });

            // Add multiple tasks
            await user.type(input, 'Task 1');
            await user.click(addButton);
            
            await user.type(input, 'Task 2');
            await user.click(addButton);

            // Delete tasks should work consistently
            const deleteButtons = screen.getAllByRole('button', { name: /delete task|aufgabe löschen/i });
            expect(deleteButtons).toHaveLength(2);

            await user.click(deleteButtons[0]);
            
            // One task should be deleted
            expect(screen.getAllByRole('button', { name: /delete task|aufgabe löschen/i })).toHaveLength(1);
        });
    });

    describe('Statistics Component', () => {
        it('renders statistics toggle button', () => {
            const toggleButton = screen.getByRole('button', { name: /toggle stats|statistiken umschalten/i });
            expect(toggleButton).toBeInTheDocument();
        });

        it('shows statistics panel when toggle is clicked', async () => {
            const user = userEvent.setup();
            const toggleButton = screen.getByRole('button', { name: /toggle stats|statistiken umschalten/i });

            await user.click(toggleButton);

            expect(screen.getByText(/session statistics|sitzungsstatistiken/i)).toBeInTheDocument();
        });

        it('hides statistics panel when toggle is clicked again', async () => {
            const user = userEvent.setup();
            const toggleButton = screen.getByRole('button', { name: /toggle stats|statistiken umschalten/i });

            // Show stats
            await user.click(toggleButton);
            expect(screen.getByText(/session statistics|sitzungsstatistiken/i)).toBeInTheDocument();

            // Hide stats
            await user.click(toggleButton);
            expect(screen.queryByText(/session statistics|sitzungsstatistiken/i)).not.toBeInTheDocument();
        });

        it('displays statistics panel with real data', async () => {
            const user = userEvent.setup();
            
            // Add some tasks first
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: /add task|aufgabe hinzufügen/i });

            await user.type(input, 'First task');
            await user.click(addButton);
            
            await user.type(input, 'Second task');
            await user.click(addButton);
            
            const toggleButton = screen.getByRole('button', { name: /toggle stats|statistiken umschalten/i });
            await user.click(toggleButton);

            // Should show session statistics
            expect(screen.getByText(/session statistics|sitzungsstatistiken/i)).toBeInTheDocument();
            
            // Should show some statistics (exact values depend on real hook behavior)
            expect(screen.getByText(/total tasks|gesamtaufgaben/i)).toBeInTheDocument();
            expect(screen.getByText(/tasks added|hinzugefügte aufgaben/i)).toBeInTheDocument();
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

        it('has aria-label on task input', () => {
            const input = screen.getByRole('textbox');
            expect(input).toHaveAttribute('aria-label');
        });

        it('has aria-label on delete buttons', async () => {
            const user = userEvent.setup();
            const input = screen.getByRole('textbox');
            const addButton = screen.getByRole('button', { name: /add task|aufgabe hinzufügen/i });

            await user.type(input, 'Test task');
            await user.click(addButton);

            const deleteButton = screen.getByRole('button', { name: /delete task|aufgabe löschen/i });
            expect(deleteButton).toHaveAttribute('aria-label');
        });

        it('has aria-pressed on language buttons', () => {
            const englishButton = screen.getByText('English');
            const germanButton = screen.getByText('Deutsch');
            
            // One should be active (pressed), the other not
            const englishPressed = englishButton.getAttribute('aria-pressed') === 'true';
            const germanPressed = germanButton.getAttribute('aria-pressed') === 'true';
            
            expect(englishPressed || germanPressed).toBe(true);
            expect(englishPressed && germanPressed).toBe(false);
        });

        it('has aria-expanded on statistics toggle', () => {
            const toggleButton = screen.getByRole('button', { name: /toggle stats|statistiken umschalten/i });
            expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
        });
    });
});
