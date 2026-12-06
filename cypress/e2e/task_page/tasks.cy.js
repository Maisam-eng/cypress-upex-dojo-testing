
import LoginHelper from '../../support/actions/LoginHelper';
import TaskHelper from '../../support/actions/TaskHelper';
import TaskAssertions from '../../support/assertions/TaskAssertions';

const loginHelper = new LoginHelper();
const taskHelper = new TaskHelper();
const taskAssertions = new TaskAssertions();

describe('Create Task', () => {

  beforeEach(() => {
    loginHelper.login('testuser@upex.dev', 'Test123!');

    cy.url().should('include', '/dashboard');
    cy.get('[data-testid="new-task-button"]').should('be.visible');
  });


  it('CREATE-01 - Create task with valid title', () => {
    const title = `Test Task ${Date.now()}`;

    taskHelper.openCreateTaskModal();
    taskHelper.enterTaskTitle(title);
    taskHelper.clickCreateTask();

    taskAssertions.verifyTaskCreated(title);
    taskAssertions.verifyTaskModalClosed();
  });

  it('CREATE-02 - Create task with title and description', () => {
    const title = `Task With Description ${Date.now()}`;
    const description = 'This is a test task description';

    taskHelper.openCreateTaskModal();
    taskHelper.enterTaskTitle(title);
    taskHelper.enterTaskDescription(description);
    taskHelper.clickCreateTask();

    taskAssertions.verifyTaskCreated(title);
    taskAssertions.verifyTaskModalClosed();
  });

  it('CREATE-03 - Create task with high priority', () => {
    const title = `High Priority Task ${Date.now()}`;

    taskHelper.openCreateTaskModal();
    taskHelper.enterTaskTitle(title);
    taskHelper.selectPriority('High');
    taskHelper.clickCreateTask();

    taskAssertions.verifyTaskCreated(title);
    taskAssertions.verifyTaskModalClosed();
  });

  it('CREATE-04 - Verify create button is disabled when title is empty', () => {
    taskHelper.openCreateTaskModal();

    taskAssertions.verifyCreateButtonDisabled();
  });

  it('CREATE-05 - Cancel task creation', () => {
    taskHelper.openCreateTaskModal();
    taskHelper.cancelTaskCreation();

    taskAssertions.verifyTaskModalClosed();
  });

}
);

describe('Edit Task', () => {

  beforeEach(() => {
    loginHelper.login('testuser@upex.dev', 'Test123!');

    cy.url().should('include', '/dashboard');
    cy.get('[data-testid="new-task-button"]').should('be.visible');
  });

  it('EDIT-01 - Edit an existing task title', () => {
    const oldTitle = `Original Task ${Date.now()}`;
    const newTitle = `Updated Task ${Date.now()}`;

    // Create a task first
    taskHelper.createTask(oldTitle, '', '');

    // Edit the task
    taskHelper.openEditTaskModal(oldTitle);
    taskAssertions.verifyEditModalVisible();

    taskHelper.enterTaskTitle(newTitle);
    taskHelper.saveTaskChanges();

    // Verify the update
    taskAssertions.verifyTaskUpdated(newTitle);
    taskAssertions.verifyOldTaskTitleRemoved(oldTitle);
    taskAssertions.verifyTaskModalClosed();
  });

  it('EDIT-02 - Edit an existing task description', () => {
    const title = `Description Task ${Date.now()}`;
    const originalDescription = 'Original description';
    const updatedDescription = 'Updated task description';

    // Create a task first
    taskHelper.createTask(title, originalDescription, '');

    // Edit the task description
    taskHelper.openEditTaskModal(title);
    taskAssertions.verifyEditModalVisible();

    taskHelper.enterTaskDescription(updatedDescription);
    taskHelper.saveTaskChanges();

    taskAssertions.verifyTaskModalClosed();

    // Reopen the task to verify the saved description
    taskHelper.openEditTaskModal(title);
    taskAssertions.verifyTaskDescription(updatedDescription);
  });

});

describe('Delete Task', () => {

  beforeEach(() => {
    loginHelper.login('testuser@upex.dev', 'Test123!');

    cy.url().should('include', '/dashboard');
    cy.get('[data-testid="new-task-button"]').should('be.visible');
  });

  it('DELETE-01 - Delete an existing task', () => {
    const title = `Task To Delete ${Date.now()}`;

    // Create a task first
    taskHelper.createTask(title, '', '');

    // Accept the browser confirmation
    cy.on('window:confirm', (message) => {
      expect(message).to.equal(
        'Are you sure you want to delete this task?'
      );

      return true;
    });

    // Delete the task
    taskHelper.deleteTask(title);

    // Verify task is deleted
    taskAssertions.verifyTaskDeleted(title);
  });

});

